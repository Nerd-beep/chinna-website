import { NextResponse } from "next/server";
import { z } from "zod";
import { cms } from "@/lib/cms";
import { createVisitorMessage } from "@/lib/messages";
import { getContactEmail } from "@/lib/env";
import { sendMail } from "@/lib/email";
import { rateLimit } from "@/lib/rate-limit";

const schema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  company: z.string().max(160).optional().default(""),
  subject: z.string().min(2).max(200),
  message: z.string().min(10).max(8000),
  website: z.string().optional(),
});

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const limited = rateLimit(`contact:${ip}`, 5, 60_000);
  if (!limited.ok) {
    return NextResponse.json({ error: "Please wait a moment before sending again." }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  }
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const settings = await cms.getSettings();
  const to = getContactEmail(settings.contactEmail);
  await createVisitorMessage({
    name: parsed.data.name,
    email: parsed.data.email,
    company: parsed.data.company,
    subject: parsed.data.subject,
    message: parsed.data.message,
  });

  const html = `<p><strong>${parsed.data.name}</strong> (${parsed.data.email})</p>
    <p>${parsed.data.company}</p>
    <p>${parsed.data.subject}</p>
    <p>${parsed.data.message.replace(/\n/g, "<br/>")}</p>`;

  if (to) {
    await sendMail({
      to,
      subject: `New message: ${parsed.data.subject}`,
      html,
      replyTo: parsed.data.email,
    });
  }
  await sendMail({
    to: parsed.data.email,
    subject: "Thanks for writing — Chinna Gudapati",
    html: `<p>Hi ${parsed.data.name},</p><p>Thanks for getting in touch. I received your message and will reply as soon as I can.</p><p>— Chinna</p>`,
  });

  return NextResponse.json({ ok: true });
}
