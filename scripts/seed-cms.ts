import { readFileSync } from "fs";
import { PrismaClient } from "@prisma/client";
import { seedStore } from "../src/lib/cms/seed";

for (const line of readFileSync(".env", "utf8").split("\n")) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
  const eq = trimmed.indexOf("=");
  const key = trimmed.slice(0, eq);
  const value = trimmed.slice(eq + 1);
  if (!process.env[key]) process.env[key] = value;
}

const prisma = new PrismaClient();

async function main() {
  const settingsJson = JSON.stringify(seedStore.settings);
  await prisma.$executeRawUnsafe(
    `update public.site_settings
     set data = $1::jsonb
     where id = 1 and (data = '{}'::jsonb or data is null)`,
    settingsJson
  );

  await prisma.$executeRawUnsafe(
    `update public.site_settings
     set data = jsonb_set(data, '{linkedinUrl}', to_jsonb($1::text))
     where id = 1 and coalesce(data->>'linkedinUrl', '') = ''`,
    seedStore.settings.linkedinUrl
  );

  for (const category of seedStore.categories) {
    await prisma.$executeRawUnsafe(
      `insert into public.categories (id, name, slug, color)
       values ($1, $2, $3, $4)
       on conflict (id) do nothing`,
      category.id,
      category.name,
      category.slug,
      category.color
    );
  }

  for (const venture of seedStore.ventures) {
    await prisma.$executeRawUnsafe(
      `insert into public.ventures (
         id, name, slug, role, description, category, website_url, start_year,
         status, logo_url, hero_image, gallery, featured, sort_order, created_at, updated_at
       ) values (
         $1, $2, $3, $4, $5, $6, $7, $8,
         $9, $10, $11, $12::jsonb, $13, $14, $15::timestamptz, $16::timestamptz
       )
       on conflict (id) do nothing`,
      venture.id,
      venture.name,
      venture.slug,
      venture.role,
      venture.description,
      venture.category,
      venture.websiteUrl,
      venture.startYear,
      venture.status,
      venture.logoUrl,
      venture.heroImage,
      JSON.stringify(venture.gallery),
      venture.featured,
      venture.sortOrder,
      venture.createdAt,
      venture.updatedAt
    );
  }

  for (const thought of seedStore.thoughts) {
    await prisma.$executeRawUnsafe(
      `insert into public.thoughts (
         id, title, slug, content, excerpt, cover_image, category_id, tags,
         published_at, seo_title, seo_description, status, created_at, updated_at
       ) values (
         $1, $2, $3, $4, $5, $6, $7, $8::text[],
         $9::timestamptz, $10, $11, $12, $13::timestamptz, $14::timestamptz
       )
       on conflict (id) do nothing`,
      thought.id,
      thought.title,
      thought.slug,
      thought.content,
      thought.excerpt,
      thought.coverImage,
      thought.categoryId,
      thought.tags,
      thought.publishedAt,
      thought.seoTitle,
      thought.seoDescription,
      thought.status,
      thought.createdAt,
      thought.updatedAt
    );
  }

  for (const event of seedStore.timeline) {
    await prisma.$executeRawUnsafe(
      `insert into public.timeline_events (id, year, title, description, venture_id, sort_order)
       values ($1, $2, $3, $4, $5, $6)
       on conflict (id) do nothing`,
      event.id,
      event.year,
      event.title,
      event.description,
      event.ventureId,
      event.sortOrder
    );
  }

  for (const asset of seedStore.media) {
    await prisma.$executeRawUnsafe(
      `insert into public.media (id, filename, url, alt_text, mime_type, size, usage, created_at)
       values ($1, $2, $3, $4, $5, $6, $7, $8::timestamptz)
       on conflict (id) do nothing`,
      asset.id,
      asset.filename,
      asset.url,
      asset.altText,
      asset.mimeType,
      asset.size,
      asset.usage,
      asset.createdAt
    );
  }

  for (const item of seedStore.activity) {
    await prisma.$executeRawUnsafe(
      `insert into public.activity (id, label, created_at)
       values ($1, $2, $3::timestamptz)
       on conflict (id) do nothing`,
      item.id,
      item.label,
      item.createdAt
    );
  }

  const settings = await prisma.$queryRawUnsafe<{ data: unknown }[]>(
    `select data from public.site_settings where id = 1`
  );
  const counts = await prisma.$queryRawUnsafe<{ table: string; n: bigint }[]>(
    `select 'categories' as table, count(*)::bigint as n from public.categories
     union all select 'ventures', count(*) from public.ventures
     union all select 'thoughts', count(*) from public.thoughts
     union all select 'timeline', count(*) from public.timeline_events`
  );
  const data = settings[0]?.data as { socialLinks?: unknown; portraitUrl?: string } | undefined;
  console.log("settings.socialLinks", Array.isArray(data?.socialLinks));
  console.log("settings.portraitUrl", Boolean(data?.portraitUrl));
  for (const row of counts) console.log(row.table, Number(row.n));
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
