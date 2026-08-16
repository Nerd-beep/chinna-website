import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin-guard";
import { sendMail } from "@/lib/email";
import { getContactEmail } from "@/lib/env";
import { cms } from "@/lib/cms";
import { sendNewsletterToSubscribers } from "@/lib/newsletter-send";
import {
  deleteNewsletter,
  getNewsletter,
  listDueScheduledNewsletters,
  listNewsletters,
  saveNewsletter,
} from "@/lib/newsletters";
import { countActiveSubscribers } from "@/lib/subscribers";
import type { NewsletterStatus } from "@/lib/types";

const saveSchema = z.object({
  id: z.string().uuid().optional(),
  subject: z.string().min(1).max(200),
  previewText: z.string().max(300).optional().default(""),
  content: z.string().max(50000).optional().default(""),
  status: z.enum(["draft", "scheduled", "sent"]).optional(),
  scheduledAt: z.string().nullable().optional(),
  send: z.boolean().optional(),
});

async function dispatch(id: string) {
  const item = await getNewsletter(id);
  if (!item) throw new Error("Newsletter not found");
  return sendNewsletterToSubscribers(item);
}

function sendError(err: unknown) {
  const message = err instanceof Error ? err.message : "Could not send newsletter.";
  return NextResponse.json({ error: message }, { status: 400 });
}

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  const due = await listDueScheduledNewsletters();
  for (const item of due) {
    try {
      await sendNewsletterToSubscribers(item);
    } catch {
      /* leave scheduled if SMTP or subscribers are not ready */
    }
  }
  const [items, subscriberCount] = await Promise.all([listNewsletters(), countActiveSubscribers()]);
  return NextResponse.json({ items, subscriberCount });
}

export async function POST(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;
  const parsed = saveSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Please add a subject and try again." }, { status: 400 });
  }

  const sendNow = parsed.data.send === true;
  const scheduledAt = parsed.data.scheduledAt || null;
  const scheduleReady = Boolean(scheduledAt && new Date(scheduledAt).getTime() <= Date.now());
  let status: NewsletterStatus = parsed.data.status || "draft";
  if (sendNow) status = "sent";
  else if (scheduledAt && !scheduleReady) status = "scheduled";

  const saved = await saveNewsletter({
    id: parsed.data.id,
    subject: parsed.data.subject,
    previewText: parsed.data.previewText,
    content: parsed.data.content,
    status: sendNow || scheduleReady ? "draft" : status,
    scheduledAt,
  });

  if (sendNow || scheduleReady) {
    try {
      const result = await dispatch(saved.id);
      return NextResponse.json(result);
    } catch (err) {
      return sendError(err);
    }
  }

  return NextResponse.json(saved);
}

export async function PUT(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;
  const body = await req.json().catch(() => null);
  const id = body?.id as string | undefined;
  const action = body?.action as "test" | "send" | undefined;
  if (!id || !action) {
    return NextResponse.json({ error: "Missing newsletter." }, { status: 400 });
  }

  const item = await getNewsletter(id);
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (action === "test") {
    const settings = await cms.getSettings();
    const to = body.to || getContactEmail(settings.contactEmail);
    if (!to) return NextResponse.json({ error: "Add a test email or CONTACT_EMAIL." }, { status: 400 });
    const html = item.content.replace(/\n/g, "<br/>");
    await sendMail({ to, subject: `[Test] ${item.subject}`, html });
    return NextResponse.json({ ok: true });
  }

  const result = await sendNewsletterToSubscribers(item).catch((err) => err);
  if (result instanceof Error) return sendError(result);
  return NextResponse.json(result);
}

export async function DELETE(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;
  const { id } = await req.json().catch(() => ({ id: "" }));
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await deleteNewsletter(id);
  return NextResponse.json({ ok: true });
}
