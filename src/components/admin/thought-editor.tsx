"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Category, Thought } from "@/lib/types";
import { Markdown } from "@/components/markdown";

export function ThoughtEditor({
  thought,
  categories,
}: {
  thought: Thought;
  categories: Category[];
}) {
  const router = useRouter();
  const [form, setForm] = useState(thought);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [saving, setSaving] = useState(false);

  function set<K extends keyof Thought>(key: K, value: Thought[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function save(status: Thought["status"]) {
    setSaving(true);
    await fetch("/api/admin/thoughts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, status }),
    });
    setSaving(false);
    router.push("/admin/thoughts");
    router.refresh();
  }

  const input = "h-11 w-full rounded-xl border border-border px-3 text-sm";

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <div className="rounded-2xl bg-white p-6">
        <input
          className="w-full border-none text-3xl font-semibold tracking-tight outline-none"
          value={form.title}
          placeholder="Title"
          onChange={(e) => set("title", e.target.value)}
        />
        <div className="mt-4 flex gap-2">
          <button className={`rounded-full px-3 py-1 text-sm ${tab === "write" ? "bg-ink text-white" : "bg-soft"}`} onClick={() => setTab("write")}>
            Write
          </button>
          <button className={`rounded-full px-3 py-1 text-sm ${tab === "preview" ? "bg-ink text-white" : "bg-soft"}`} onClick={() => setTab("preview")}>
            Preview
          </button>
        </div>
        {tab === "write" ? (
          <textarea
            className="mt-4 min-h-[420px] w-full rounded-xl border border-border p-4 font-mono text-sm"
            value={form.content}
            onChange={(e) => set("content", e.target.value)}
          />
        ) : (
          <div className="mt-4 rounded-xl border border-border p-4">
            <Markdown content={form.content} />
          </div>
        )}
      </div>
      <aside className="space-y-4">
        <div className="rounded-2xl bg-white p-4">
          <label className="grid gap-1 text-xs font-medium">
            Slug
            <input className={input} value={form.slug} onChange={(e) => set("slug", e.target.value)} />
          </label>
          <label className="mt-3 grid gap-1 text-xs font-medium">
            Excerpt
            <textarea className="min-h-24 rounded-xl border border-border p-3 text-sm" value={form.excerpt} onChange={(e) => set("excerpt", e.target.value)} />
          </label>
          <label className="mt-3 grid gap-1 text-xs font-medium">
            Cover image URL
            <input className={input} value={form.coverImage || ""} onChange={(e) => set("coverImage", e.target.value || null)} />
          </label>
          <label className="mt-3 grid gap-1 text-xs font-medium">
            Category
            <select className={input} value={form.categoryId} onChange={(e) => set("categoryId", e.target.value)}>
              <option value="">Select</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="mt-3 grid gap-1 text-xs font-medium">
            Tags (comma)
            <input className={input} value={form.tags.join(", ")} onChange={(e) => set("tags", e.target.value.split(",").map((t) => t.trim()).filter(Boolean))} />
          </label>
          <label className="mt-3 grid gap-1 text-xs font-medium">
            Publish date
            <input
              type="datetime-local"
              className={input}
              value={form.publishedAt ? form.publishedAt.slice(0, 16) : ""}
              onChange={(e) => set("publishedAt", e.target.value ? new Date(e.target.value).toISOString() : null)}
            />
          </label>
          <label className="mt-3 grid gap-1 text-xs font-medium">
            SEO title
            <input className={input} value={form.seoTitle} onChange={(e) => set("seoTitle", e.target.value)} />
          </label>
          <label className="mt-3 grid gap-1 text-xs font-medium">
            SEO description
            <textarea className="min-h-20 rounded-xl border border-border p-3 text-sm" value={form.seoDescription} onChange={(e) => set("seoDescription", e.target.value)} />
          </label>
          <div className="mt-4 flex flex-col gap-2">
            <button disabled={saving} onClick={() => save("draft")} className="h-10 rounded-full border border-border text-sm font-semibold">
              Save Draft
            </button>
            <button disabled={saving} onClick={() => save("published")} className="h-10 rounded-full bg-brand-deep text-sm font-semibold text-white">
              Publish Thought
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
