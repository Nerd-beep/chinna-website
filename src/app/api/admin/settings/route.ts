import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { cms } from "@/lib/cms";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  return NextResponse.json(await cms.getSettings());
}

export async function POST(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;
  const patch = await req.json();
  return NextResponse.json(await cms.updateSettings(patch));
}
