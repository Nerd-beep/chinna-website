export function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

function normalizeOrigin(value: string) {
  let raw = value.trim().replace(/^['"]|['"]$/g, "");
  if (!raw) return null;

  if (!/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(raw)) {
    const local = raw.startsWith("localhost") || raw.startsWith("127.0.0.1");
    raw = `${local ? "http" : "https"}://${raw}`;
  }

  try {
    const url = new URL(raw);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url.origin;
  } catch {
    return null;
  }
}

export function siteUrl() {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
  ];

  for (const candidate of candidates) {
    if (!candidate) continue;
    const origin = normalizeOrigin(candidate);
    if (origin) return origin;
  }

  throw new Error(
    "Set NEXT_PUBLIC_SITE_URL to a full origin, e.g. https://example.com"
  );
}

export function getContactEmail(fallback?: string) {
  return process.env.CONTACT_EMAIL || fallback || "";
}
