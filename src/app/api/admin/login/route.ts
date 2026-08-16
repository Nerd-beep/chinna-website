import { NextResponse } from "next/server";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseRouteClient } from "@/lib/supabase/server";
import { createLocalSession, verifyLocalCredentials } from "@/lib/session";
import { rateLimit } from "@/lib/rate-limit";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`login:${ip}`, 8, 15 * 60_000).ok) {
    return NextResponse.json({ error: "Too many attempts." }, { status: 429 });
  }
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 400 });
  }

  if (verifyLocalCredentials(parsed.data.email, parsed.data.password)) {
    await createLocalSession(parsed.data.email);
    return NextResponse.json({ ok: true });
  }

  if (isSupabaseConfigured()) {
    const res = NextResponse.json({ ok: true });
    const supabase = createSupabaseRouteClient(req, res);
    const { error } = await supabase.auth.signInWithPassword(parsed.data);
    if (!error) return res;
    console.error("[admin/login] Supabase auth:", error.message);
  }

  return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
}
