import { prisma } from "@/lib/prisma";
import { isResendConfigured, sendMail } from "@/lib/email";
import { listActiveSubscriberEmails } from "@/lib/subscribers";
import { markNewsletterSent } from "@/lib/newsletters";
import { siteUrl } from "@/lib/env";
import type { Newsletter } from "@/lib/types";

function toHtml(item: Newsletter) {
  const escaped = item.content
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\n/g, "<br/>");
  const preview = item.previewText
    ? `<p style="color:#667085;font-size:14px">${item.previewText}</p>`
    : "";
  return `
    <div style="font-family:sans-serif;color:#172033;line-height:1.6;max-width:640px">
      ${preview}
      <div>${escaped}</div>
      <p style="margin-top:32px;font-size:12px;color:#667085">
        — Chinna Gudapati<br/>
        <a href="${siteUrl()}/api/newsletter/unsubscribe?email={{email}}">Unsubscribe</a>
      </p>
    </div>
  `;
}

export async function sendNewsletterToSubscribers(item: Newsletter) {
  if (!item.content.trim()) {
    throw new Error("Add newsletter content before sending.");
  }
  if (!isResendConfigured()) {
    throw new Error("Set RESEND_API_KEY and RESEND_FROM to send email.");
  }

  const emails = await listActiveSubscriberEmails();
  if (emails.length === 0) {
    throw new Error("There are no active subscribers to send to.");
  }

  const template = toHtml(item);
  let deliveredCount = 0;
  let failedCount = 0;

  for (const email of emails) {
    const html = template.split("{{email}}").join(encodeURIComponent(email));
    try {
      const result = await sendMail({
        to: email,
        subject: item.subject,
        html,
      });
      if (!result.delivered) {
        failedCount += 1;
        await prisma.newsletterDelivery.create({
          data: { newsletterId: item.id, email, status: "failed", error: "Resend did not accept the message" },
        });
        continue;
      }
      deliveredCount += 1;
      await prisma.newsletterDelivery.create({
        data: { newsletterId: item.id, email, status: "sent" },
      });
    } catch (err) {
      failedCount += 1;
      await prisma.newsletterDelivery.create({
        data: {
          newsletterId: item.id,
          email,
          status: "failed",
          error: err instanceof Error ? err.message : "Send failed",
        },
      });
    }
  }

  const stats = {
    recipientCount: emails.length,
    deliveredCount,
    failedCount,
  };
  const updated = await markNewsletterSent(item.id, stats);
  return { ...stats, newsletter: updated };
}
