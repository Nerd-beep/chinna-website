import { NextResponse } from "next/server";
import { z } from "zod";
import { addSubscriber } from "@/lib/subscribers";
import { rateLimit } from "@/lib/rate-limit";

const schema = z.object({
  email: z.string().email(),
  website: z.string().optional(),
});

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`sub:${ip}`, 8, 60_000).ok) {
    return NextResponse.json({ error: "Too many attempts." }, { status: 429 });
  }
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
  if (parsed.data.website) return NextResponse.json({ ok: true });
  await addSubscriber(parsed.data.email.toLowerCase());
  return NextResponse.json({ ok: true });
}
