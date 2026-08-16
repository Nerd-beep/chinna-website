import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { requireAdmin } from "@/lib/admin-guard";
import { cms } from "@/lib/cms";
import { createId, nowIso } from "@/lib/id";
import { createSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/env";

const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "video/mp4"]);
const MAX = 8 * 1024 * 1024;

export async function POST(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;

  const form = await req.formData();
  const file = form.get("file");
  const altText = String(form.get("altText") || "");
  const usage = String(form.get("usage") || "");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file" }, { status: 400 });
  }
  if (!ALLOWED.has(file.type)) {
    return NextResponse.json({ error: "Unsupported file type." }, { status: 400 });
  }
  if (file.size > MAX) {
    return NextResponse.json({ error: "File is too large (8MB max)." }, { status: 400 });
  }

  const ext = file.name.split(".").pop()?.toLowerCase() || "bin";
  const safeExt = ["jpg", "jpeg", "png", "webp", "gif", "mp4"].includes(ext) ? ext : "bin";
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${safeExt}`;
  const bytes = Buffer.from(await file.arrayBuffer());

  let url = `/uploads/${filename}`;
  if (isSupabaseConfigured() && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const admin = createSupabaseAdmin();
    if (admin) {
      const { error: upErr } = await admin.storage.from("media").upload(filename, bytes, {
        contentType: file.type,
        upsert: false,
      });
      if (!upErr) {
        const { data } = admin.storage.from("media").getPublicUrl(filename);
        url = data.publicUrl;
      }
    }
  } else {
    const dir = path.join(process.cwd(), "public", "uploads");
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, filename), bytes);
  }

  const asset = await cms.addMedia({
    id: createId("media"),
    filename: file.name,
    url,
    altText,
    mimeType: file.type,
    size: file.size,
    usage,
    createdAt: nowIso(),
  });
  return NextResponse.json(asset);
}
