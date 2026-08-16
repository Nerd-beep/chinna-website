import { localCms } from "@/lib/cms/local";
import { seedStore } from "@/lib/cms/seed";
import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseAdmin } from "@/lib/supabase/admin";
import type {
  ContactMessage,
  MediaAsset,
  Newsletter,
  SiteSettings,
  SpeakingEvent,
  Thought,
  TimelineEvent,
  Venture,
} from "@/lib/types";

function admin() {
  const client = createSupabaseAdmin();
  if (!client) throw new Error("Supabase service role is not configured");
  return client;
}

async function fromSupabase<T>(table: string, query: (c: ReturnType<typeof admin>) => PromiseLike<{ data: T | null; error: { message: string } | null }>) {
  const { data, error } = await query(admin());
  if (error) throw new Error(error.message);
  return data;
}

function normalizeSettings(data: Partial<SiteSettings> | null | undefined): SiteSettings {
  return {
    ...seedStore.settings,
    ...data,
    socialLinks: Array.isArray(data?.socialLinks) ? data.socialLinks : seedStore.settings.socialLinks,
    speakingTopics: Array.isArray(data?.speakingTopics) ? data.speakingTopics : seedStore.settings.speakingTopics,
  };
}

const supabaseCms = {
  async getSettings() {
    const data = await fromSupabase<SiteSettings>("site_settings", (c) =>
      c.from("site_settings").select("data").eq("id", 1).maybeSingle().then((r) => ({
        data: (r.data?.data as SiteSettings) ?? null,
        error: r.error,
      }))
    );
    return normalizeSettings(data);
  },
  async updateSettings(patch: Partial<SiteSettings>) {
    const current = await this.getSettings();
    const next = { ...current, ...patch };
    const { error } = await admin().from("site_settings").upsert({ id: 1, data: next });
    if (error) throw error;
    return next;
  },
  async listThoughts() {
    const { data, error } = await admin().from("thoughts").select("*").order("published_at", { ascending: false });
    if (error) throw error;
    return (data || []).map(mapThought);
  },
  async getThought(slug: string) {
    const { data } = await admin().from("thoughts").select("*").eq("slug", slug).maybeSingle();
    return data ? mapThought(data) : null;
  },
  async getThoughtById(id: string) {
    const { data } = await admin().from("thoughts").select("*").eq("id", id).maybeSingle();
    return data ? mapThought(data) : null;
  },
  async saveThought(thought: Thought) {
    const { error } = await admin().from("thoughts").upsert(unmapThought(thought));
    if (error) throw error;
    return thought;
  },
  async deleteThought(id: string) {
    const { error } = await admin().from("thoughts").delete().eq("id", id);
    if (error) throw error;
  },
  async listVentures() {
    const { data, error } = await admin().from("ventures").select("*").order("sort_order");
    if (error) throw error;
    return (data || []).map(mapVenture);
  },
  async getVenture(slug: string) {
    const { data } = await admin().from("ventures").select("*").eq("slug", slug).maybeSingle();
    return data ? mapVenture(data) : null;
  },
  async saveVenture(venture: Venture) {
    const { error } = await admin().from("ventures").upsert(unmapVenture(venture));
    if (error) throw error;
    return venture;
  },
  async deleteVenture(id: string) {
    const { error } = await admin().from("ventures").delete().eq("id", id);
    if (error) throw error;
  },
  async reorderVentures(ids: string[]) {
    const client = admin();
    await Promise.all(ids.map((id, i) => client.from("ventures").update({ sort_order: i + 1 }).eq("id", id)));
  },
  async listTimeline() {
    const { data, error } = await admin().from("timeline_events").select("*").order("sort_order");
    if (error) throw error;
    return (data || []).map(mapTimeline);
  },
  async saveTimeline(event: TimelineEvent) {
    const { error } = await admin().from("timeline_events").upsert(unmapTimeline(event));
    if (error) throw error;
    return event;
  },
  async deleteTimeline(id: string) {
    const { error } = await admin().from("timeline_events").delete().eq("id", id);
    if (error) throw error;
  },
  async listNewsletters() {
    const { data, error } = await admin().from("newsletters").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return (data || []).map(mapNewsletter);
  },
  async saveNewsletter(item: Newsletter) {
    const { error } = await admin().from("newsletters").upsert(unmapNewsletter(item));
    if (error) throw error;
    return item;
  },
  async listSubscribers() {
    const { data, error } = await admin().from("subscribers").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return (data || []).map(mapSubscriber);
  },
  async addSubscriber(email: string) {
    const { data, error } = await admin()
      .from("subscribers")
      .upsert(
        { email, status: "active", unsubscribed_at: null },
        { onConflict: "email" }
      )
      .select()
      .single();
    if (error) throw error;
    return mapSubscriber(data);
  },
  async addMessage(input: Omit<ContactMessage, "id" | "read" | "createdAt">) {
    const { data, error } = await admin()
      .from("contact_messages")
      .insert({ ...input, company: input.company, read: false })
      .select()
      .single();
    if (error) throw error;
    return mapMessage(data);
  },
  async listMessages() {
    const { data, error } = await admin().from("contact_messages").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return (data || []).map(mapMessage);
  },
  async markMessageRead(id: string) {
    const { error } = await admin().from("contact_messages").update({ read: true }).eq("id", id);
    if (error) throw error;
  },
  async listSpeaking() {
    const { data, error } = await admin().from("speaking_events").select("*").order("date", { ascending: false });
    if (error) throw error;
    return (data || []).map(mapSpeaking);
  },
  async saveSpeaking(event: SpeakingEvent) {
    const { error } = await admin().from("speaking_events").upsert(unmapSpeaking(event));
    if (error) throw error;
    return event;
  },
  async deleteSpeaking(id: string) {
    const { error } = await admin().from("speaking_events").delete().eq("id", id);
    if (error) throw error;
  },
  async listMedia() {
    const { data, error } = await admin().from("media").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return (data || []).map(mapMedia);
  },
  async addMedia(asset: MediaAsset) {
    const { error } = await admin().from("media").insert(unmapMedia(asset));
    if (error) throw error;
    return asset;
  },
  async updateMedia(id: string, patch: Partial<MediaAsset>) {
    const { error } = await admin()
      .from("media")
      .update({ alt_text: patch.altText, usage: patch.usage })
      .eq("id", id);
    if (error) throw error;
  },
  async deleteMedia(id: string) {
    const { error } = await admin().from("media").delete().eq("id", id);
    if (error) throw error;
  },
  async listCategories() {
    const { data, error } = await admin().from("categories").select("*").order("name");
    if (error) throw error;
    return (data || []).map((row: { id: string; name: string; slug: string; color: string }) => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      color: row.color as "blue" | "pink" | "orange" | "purple" | "green" | "yellow",
    }));
  },
  async listActivity() {
    const { data, error } = await admin().from("activity").select("*").order("created_at", { ascending: false }).limit(40);
    if (error) throw error;
    return (data || []).map((row: { id: string; label: string; created_at: string }) => ({
      id: row.id,
      label: row.label,
      createdAt: row.created_at,
    }));
  },
};

function mapThought(row: Record<string, unknown>): Thought {
  return {
    id: String(row.id),
    title: String(row.title),
    slug: String(row.slug),
    content: String(row.content),
    excerpt: String(row.excerpt || ""),
    coverImage: (row.cover_image as string) || null,
    categoryId: String(row.category_id || ""),
    tags: (row.tags as string[]) || [],
    publishedAt: (row.published_at as string) || null,
    seoTitle: String(row.seo_title || row.title),
    seoDescription: String(row.seo_description || ""),
    status: row.status as Thought["status"],
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}
function unmapThought(t: Thought) {
  return {
    id: t.id,
    title: t.title,
    slug: t.slug,
    content: t.content,
    excerpt: t.excerpt,
    cover_image: t.coverImage,
    category_id: t.categoryId,
    tags: t.tags,
    published_at: t.publishedAt,
    seo_title: t.seoTitle,
    seo_description: t.seoDescription,
    status: t.status,
    created_at: t.createdAt,
    updated_at: t.updatedAt,
  };
}
function mapVenture(row: Record<string, unknown>): Venture {
  return {
    id: String(row.id),
    name: String(row.name),
    slug: String(row.slug),
    role: String(row.role || ""),
    description: String(row.description || ""),
    category: String(row.category || ""),
    websiteUrl: String(row.website_url || ""),
    startYear: (row.start_year as number) || null,
    status: row.status as Venture["status"],
    logoUrl: (row.logo_url as string) || null,
    heroImage: (row.hero_image as string) || null,
    gallery: (row.gallery as string[]) || [],
    featured: Boolean(row.featured),
    sortOrder: Number(row.sort_order || 0),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}
function unmapVenture(v: Venture) {
  return {
    id: v.id,
    name: v.name,
    slug: v.slug,
    role: v.role,
    description: v.description,
    category: v.category,
    website_url: v.websiteUrl,
    start_year: v.startYear,
    status: v.status,
    logo_url: v.logoUrl,
    hero_image: v.heroImage,
    gallery: v.gallery,
    featured: v.featured,
    sort_order: v.sortOrder,
    created_at: v.createdAt,
    updated_at: v.updatedAt,
  };
}
function mapTimeline(row: Record<string, unknown>): TimelineEvent {
  return {
    id: String(row.id),
    year: String(row.year),
    title: String(row.title),
    description: String(row.description || ""),
    ventureId: (row.venture_id as string) || null,
    sortOrder: Number(row.sort_order || 0),
  };
}
function unmapTimeline(e: TimelineEvent) {
  return {
    id: e.id,
    year: e.year,
    title: e.title,
    description: e.description,
    venture_id: e.ventureId,
    sort_order: e.sortOrder,
  };
}
function mapNewsletter(row: Record<string, unknown>): Newsletter {
  return {
    id: String(row.id),
    subject: String(row.subject),
    previewText: String(row.preview_text || ""),
    content: String(row.content || ""),
    status: row.status as Newsletter["status"],
    scheduledAt: (row.scheduled_at as string) || null,
    sentAt: (row.sent_at as string) || null,
    recipientCount: Number(row.recipient_count || 0),
    deliveredCount: Number(row.delivered_count || 0),
    failedCount: Number(row.failed_count || 0),
    lastError: null,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}
function unmapNewsletter(n: Newsletter) {
  return {
    id: n.id,
    subject: n.subject,
    preview_text: n.previewText,
    content: n.content,
    status: n.status,
    scheduled_at: n.scheduledAt,
    sent_at: n.sentAt,
    recipient_count: n.recipientCount,
    created_at: n.createdAt,
    updated_at: n.updatedAt,
  };
}
function mapSubscriber(row: Record<string, unknown>) {
  return {
    id: String(row.id),
    email: String(row.email),
    status: row.status as "active" | "unsubscribed",
    createdAt: String(row.created_at),
    unsubscribedAt: (row.unsubscribed_at as string) || null,
  };
}
function mapMessage(row: Record<string, unknown>): ContactMessage {
  return {
    id: String(row.id),
    name: String(row.name),
    email: String(row.email),
    company: String(row.company || ""),
    subject: String(row.subject || ""),
    message: String(row.message),
    read: Boolean(row.read),
    createdAt: String(row.created_at),
  };
}
function mapSpeaking(row: Record<string, unknown>): SpeakingEvent {
  return {
    id: String(row.id),
    eventName: String(row.event_name),
    date: (row.date as string) || null,
    location: String(row.location || ""),
    topic: String(row.topic || ""),
    imageUrl: (row.image_url as string) || null,
    videoUrl: (row.video_url as string) || null,
    recordingLink: (row.recording_link as string) || null,
    presentationLink: (row.presentation_link as string) || null,
    createdAt: String(row.created_at),
  };
}
function unmapSpeaking(e: SpeakingEvent) {
  return {
    id: e.id,
    event_name: e.eventName,
    date: e.date,
    location: e.location,
    topic: e.topic,
    image_url: e.imageUrl,
    video_url: e.videoUrl,
    recording_link: e.recordingLink,
    presentation_link: e.presentationLink,
    created_at: e.createdAt,
  };
}
function mapMedia(row: Record<string, unknown>): MediaAsset {
  return {
    id: String(row.id),
    filename: String(row.filename),
    url: String(row.url),
    altText: String(row.alt_text || ""),
    mimeType: String(row.mime_type || ""),
    size: Number(row.size || 0),
    usage: String(row.usage || ""),
    createdAt: String(row.created_at),
  };
}
function unmapMedia(a: MediaAsset) {
  return {
    id: a.id,
    filename: a.filename,
    url: a.url,
    alt_text: a.altText,
    mime_type: a.mimeType,
    size: a.size,
    usage: a.usage,
    created_at: a.createdAt,
  };
}

type CmsApi = Omit<typeof localCms, "getStore">;

function source(): CmsApi {
  if (process.env.CMS_USE_SUPABASE === "true" && isSupabaseConfigured() && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return supabaseCms as CmsApi;
  }
  return localCms;
}

export const cms: CmsApi = new Proxy({} as CmsApi, {
  get(_target, prop) {
    const impl = source();
    const value = impl[prop as keyof CmsApi];
    return typeof value === "function" ? value.bind(impl) : value;
  },
});

export async function getPublishedThoughts() {
  return (await cms.listThoughts()).filter((t) => t.status === "published");
}

export async function getLatestThought() {
  return (await getPublishedThoughts())[0] || null;
}

export async function getFeaturedVentures() {
  const all = await cms.listVentures();
  const featured = all.filter((v) => v.featured);
  return featured.length ? featured : all;
}
