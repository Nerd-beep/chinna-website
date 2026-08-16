import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { cms } from "@/lib/cms";
import { createId } from "@/lib/id";
import type { TimelineEvent } from "@/lib/types";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  return NextResponse.json(await cms.listTimeline());
}

export async function POST(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;
  const body = await req.json();
  const event: TimelineEvent = {
    id: body.id || createId("tl"),
    year: body.year,
    title: body.title,
    description: body.description || "",
    ventureId: body.ventureId || null,
    sortOrder: Number(body.sortOrder || 99),
  };
  await cms.saveTimeline(event);
  return NextResponse.json(event);
}

export async function DELETE(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;
  await cms.deleteTimeline((await req.json()).id);
  return NextResponse.json({ ok: true });
}
