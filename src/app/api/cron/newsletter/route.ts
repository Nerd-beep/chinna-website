import { NextResponse } from "next/server";
import { listDueScheduledNewsletters } from "@/lib/newsletters";
import { sendNewsletterToSubscribers } from "@/lib/newsletter-send";

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const due = await listDueScheduledNewsletters();
  const sent = [];
  for (const item of due) {
    sent.push(await sendNewsletterToSubscribers(item));
  }
  return NextResponse.json({ processed: sent.length });
}
