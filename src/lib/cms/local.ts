import { promises as fs } from "fs";
import path from "path";
import { seedStore } from "@/lib/cms/seed";
import { createId, nowIso } from "@/lib/id";
import type {
  Activity,
  CmsStore,
  ContactMessage,
  MediaAsset,
  Newsletter,
  SiteSettings,
  SpeakingEvent,
  Subscriber,
  Thought,
  TimelineEvent,
  Venture,
} from "@/lib/types";

const FILE = path.join(process.cwd(), "data", "cms.json");

let memoryStore: CmsStore | null = null;

async function persist(store: CmsStore) {
  try {
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE, JSON.stringify(store, null, 2));
  } catch {
    // Serverless hosts like Vercel cannot write the project directory.
  }
}

async function readStore(): Promise<CmsStore> {
  if (memoryStore) return memoryStore;
  try {
    const raw = await fs.readFile(FILE, "utf8");
    const parsed = JSON.parse(raw) as CmsStore;
    memoryStore = {
      ...seedStore,
      ...parsed,
      settings: { ...seedStore.settings, ...parsed.settings },
    };
    return memoryStore;
  } catch {
    memoryStore = structuredClone(seedStore);
    await persist(memoryStore);
    return memoryStore;
  }
}

async function writeStore(store: CmsStore) {
  memoryStore = store;
  await persist(store);
}

function log(store: CmsStore, label: string) {
  store.activity.unshift({
    id: createId("act"),
    label,
    createdAt: nowIso(),
  });
  store.activity = store.activity.slice(0, 40);
}

export const localCms = {
  async getStore() {
    return readStore();
  },
  async getSettings() {
    return (await readStore()).settings;
  },
  async updateSettings(patch: Partial<SiteSettings>) {
    const store = await readStore();
    store.settings = { ...store.settings, ...patch };
    log(store, "Updated site settings");
    await writeStore(store);
    return store.settings;
  },
  async listThoughts() {
    const { thoughts } = await readStore();
    return [...thoughts].sort((a, b) => (b.publishedAt || b.createdAt).localeCompare(a.publishedAt || a.createdAt));
  },
  async getThought(slug: string) {
    return (await readStore()).thoughts.find((t) => t.slug === slug) || null;
  },
  async getThoughtById(id: string) {
    return (await readStore()).thoughts.find((t) => t.id === id) || null;
  },
  async saveThought(thought: Thought) {
    const store = await readStore();
    const idx = store.thoughts.findIndex((t) => t.id === thought.id);
    if (idx >= 0) store.thoughts[idx] = thought;
    else store.thoughts.unshift(thought);
    log(store, `${thought.status === "published" ? "Published" : "Saved"} thought: ${thought.title}`);
    await writeStore(store);
    return thought;
  },
  async deleteThought(id: string) {
    const store = await readStore();
    store.thoughts = store.thoughts.filter((t) => t.id !== id);
    log(store, "Deleted a thought");
    await writeStore(store);
  },
  async listVentures() {
    const { ventures } = await readStore();
    return [...ventures].sort((a, b) => a.sortOrder - b.sortOrder);
  },
  async getVenture(slug: string) {
    return (await readStore()).ventures.find((v) => v.slug === slug) || null;
  },
  async saveVenture(venture: Venture) {
    const store = await readStore();
    const idx = store.ventures.findIndex((v) => v.id === venture.id);
    if (idx >= 0) store.ventures[idx] = venture;
    else store.ventures.push(venture);
    log(store, `Saved venture: ${venture.name}`);
    await writeStore(store);
    return venture;
  },
  async deleteVenture(id: string) {
    const store = await readStore();
    store.ventures = store.ventures.filter((v) => v.id !== id);
    log(store, "Deleted a venture");
    await writeStore(store);
  },
  async reorderVentures(ids: string[]) {
    const store = await readStore();
    store.ventures = store.ventures.map((v) => ({
      ...v,
      sortOrder: ids.indexOf(v.id) >= 0 ? ids.indexOf(v.id) + 1 : v.sortOrder,
    }));
    await writeStore(store);
  },
  async listTimeline() {
    const { timeline } = await readStore();
    return [...timeline].sort((a, b) => a.sortOrder - b.sortOrder);
  },
  async saveTimeline(event: TimelineEvent) {
    const store = await readStore();
    const idx = store.timeline.findIndex((e) => e.id === event.id);
    if (idx >= 0) store.timeline[idx] = event;
    else store.timeline.push(event);
    log(store, `Saved timeline: ${event.year} ${event.title}`);
    await writeStore(store);
    return event;
  },
  async deleteTimeline(id: string) {
    const store = await readStore();
    store.timeline = store.timeline.filter((e) => e.id !== id);
    await writeStore(store);
  },
  async listNewsletters() {
    const { newsletters } = await readStore();
    return [...newsletters].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },
  async saveNewsletter(item: Newsletter) {
    const store = await readStore();
    const idx = store.newsletters.findIndex((n) => n.id === item.id);
    if (idx >= 0) store.newsletters[idx] = item;
    else store.newsletters.unshift(item);
    log(store, `Saved newsletter: ${item.subject}`);
    await writeStore(store);
    return item;
  },
  async listSubscribers() {
    return (await readStore()).subscribers;
  },
  async addSubscriber(email: string) {
    const store = await readStore();
    const existing = store.subscribers.find((s) => s.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      existing.status = "active";
      existing.unsubscribedAt = null;
      await writeStore(store);
      return existing;
    }
    const row: Subscriber = {
      id: createId("sub"),
      email,
      status: "active",
      createdAt: nowIso(),
      unsubscribedAt: null,
    };
    store.subscribers.push(row);
    log(store, `New subscriber: ${email}`);
    await writeStore(store);
    return row;
  },
  async addMessage(input: Omit<ContactMessage, "id" | "read" | "createdAt">) {
    const store = await readStore();
    const row: ContactMessage = {
      ...input,
      id: createId("msg"),
      read: false,
      createdAt: nowIso(),
    };
    store.messages.unshift(row);
    log(store, `New message from ${input.name}`);
    await writeStore(store);
    return row;
  },
  async listMessages() {
    return (await readStore()).messages;
  },
  async markMessageRead(id: string) {
    const store = await readStore();
    const row = store.messages.find((m) => m.id === id);
    if (row) row.read = true;
    await writeStore(store);
  },
  async listSpeaking() {
    const { speaking } = await readStore();
    return [...speaking].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  },
  async saveSpeaking(event: SpeakingEvent) {
    const store = await readStore();
    const idx = store.speaking.findIndex((e) => e.id === event.id);
    if (idx >= 0) store.speaking[idx] = event;
    else store.speaking.unshift(event);
    log(store, `Saved speaking event: ${event.eventName}`);
    await writeStore(store);
    return event;
  },
  async deleteSpeaking(id: string) {
    const store = await readStore();
    store.speaking = store.speaking.filter((e) => e.id !== id);
    await writeStore(store);
  },
  async listMedia() {
    const { media } = await readStore();
    return [...media].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },
  async addMedia(asset: MediaAsset) {
    const store = await readStore();
    store.media.unshift(asset);
    log(store, `Uploaded ${asset.filename}`);
    await writeStore(store);
    return asset;
  },
  async updateMedia(id: string, patch: Partial<MediaAsset>) {
    const store = await readStore();
    const idx = store.media.findIndex((m) => m.id === id);
    if (idx >= 0) store.media[idx] = { ...store.media[idx], ...patch };
    await writeStore(store);
  },
  async deleteMedia(id: string) {
    const store = await readStore();
    store.media = store.media.filter((m) => m.id !== id);
    await writeStore(store);
  },
  async listCategories() {
    return (await readStore()).categories;
  },
  async listActivity() {
    return (await readStore()).activity;
  },
};

export type LocalCms = typeof localCms;
export type { Activity };
