import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { cms } from "@/lib/cms";
import { createId, nowIso, slugify } from "@/lib/id";
import type { Thought } from "@/lib/types";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  return NextResponse.json(await cms.listThoughts());
}

export async function POST(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;
  const body = await req.json();
  const now = nowIso();
  const thought: Thought = {
    id: body.id || createId("thought"),
    title: body.title || "Untitled",
    slug: body.slug || slugify(body.title || "untitled"),
    content: body.content || "",
    excerpt: body.excerpt || "",
    coverImage: body.coverImage || null,
    categoryId: body.categoryId || "",
    tags: Array.isArray(body.tags) ? body.tags : String(body.tags || "").split(",").map((t: string) => t.trim()).filter(Boolean),
    publishedAt: body.status === "published" ? body.publishedAt || now : body.publishedAt || null,
    seoTitle: body.seoTitle || body.title || "",
    seoDescription: body.seoDescription || body.excerpt || "",
    status: body.status === "published" ? "published" : "draft",
    createdAt: body.createdAt || now,
    updatedAt: now,
  };
  await cms.saveThought(thought);
  return NextResponse.json(thought);
}

export async function DELETE(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;
  const { id } = await req.json();
  await cms.deleteThought(id);
  return NextResponse.json({ ok: true });
}
