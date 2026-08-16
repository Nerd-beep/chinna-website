import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { cms } from "@/lib/cms";
import { createId, nowIso } from "@/lib/id";
import type { SpeakingEvent } from "@/lib/types";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  return NextResponse.json(await cms.listSpeaking());
}

export async function POST(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;
  const body = await req.json();
  const event: SpeakingEvent = {
    id: body.id || createId("spk"),
    eventName: body.eventName,
    date: body.date || null,
    location: body.location || "",
    topic: body.topic || "",
    imageUrl: body.imageUrl || null,
    videoUrl: body.videoUrl || null,
    recordingLink: body.recordingLink || null,
    presentationLink: body.presentationLink || null,
    createdAt: body.createdAt || nowIso(),
  };
  await cms.saveSpeaking(event);
  return NextResponse.json(event);
}

export async function DELETE(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;
  await cms.deleteSpeaking((await req.json()).id);
  return NextResponse.json({ ok: true });
}
