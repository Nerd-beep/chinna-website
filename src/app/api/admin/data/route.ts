import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { cms } from "@/lib/cms";
import { listSubscribers } from "@/lib/subscribers";
import { listVisitorMessages, markVisitorMessageRead } from "@/lib/messages";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  const [subscribers, messages, media] = await Promise.all([
    listSubscribers(),
    listVisitorMessages(),
    cms.listMedia(),
  ]);
  return NextResponse.json({ subscribers, messages, media });
}

export async function POST(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;
  const body = await req.json();
  if (body.action === "read-message") await markVisitorMessageRead(body.id);
  if (body.action === "update-media") await cms.updateMedia(body.id, body.patch);
  if (body.action === "delete-media") await cms.deleteMedia(body.id);
  return NextResponse.json({ ok: true });
}

export async function PUT() {
  const { error } = await requireAdmin();
  if (error) return error;
  const subscribers = (await listSubscribers()).filter((s) => s.status === "active");
  const csv = ["email,status,createdAt", ...subscribers.map((s) => `${s.email},${s.status},${s.createdAt}`)].join("\n");
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": "attachment; filename=subscribers.csv",
    },
  });
}
