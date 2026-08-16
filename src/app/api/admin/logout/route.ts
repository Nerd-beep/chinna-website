import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseServer } from "@/lib/supabase/server";
import { clearLocalSession } from "@/lib/session";

export async function POST() {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServer();
    await supabase.auth.signOut();
  }
  await clearLocalSession();
  return NextResponse.json({ ok: true });
}
