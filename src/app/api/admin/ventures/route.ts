import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { cms } from "@/lib/cms";
import { createId, nowIso, slugify } from "@/lib/id";
import type { Venture } from "@/lib/types";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  return NextResponse.json(await cms.listVentures());
}

export async function POST(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;
  const body = await req.json();
  const now = nowIso();
  const venture: Venture = {
    id: body.id || createId("venture"),
    name: body.name,
    slug: body.slug || slugify(body.name),
    role: body.role || "",
    description: body.description || "",
    category: body.category || "",
    websiteUrl: body.websiteUrl || "",
    startYear: body.startYear ? Number(body.startYear) : null,
    status: body.status || "active",
    logoUrl: body.logoUrl || null,
    heroImage: body.heroImage || null,
    gallery: body.gallery || [],
    featured: Boolean(body.featured),
    sortOrder: Number(body.sortOrder || 99),
    createdAt: body.createdAt || now,
    updatedAt: now,
  };
  await cms.saveVenture(venture);
  return NextResponse.json(venture);
}

export async function DELETE(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;
  const { id } = await req.json();
  await cms.deleteVenture(id);
  return NextResponse.json({ ok: true });
}

export async function PUT(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;
  const { ids } = await req.json();
  await cms.reorderVentures(ids);
  return NextResponse.json({ ok: true });
}
