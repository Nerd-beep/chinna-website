export function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export function siteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) {
    throw new Error("Set NEXT_PUBLIC_SITE_URL to the public site origin.");
  }
  return raw.replace(/\/$/, "");
}

export function getContactEmail(fallback?: string) {
  return process.env.CONTACT_EMAIL || fallback || "";
}
