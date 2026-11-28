"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Venture } from "@/lib/types";

export function VentureEditor({ venture }: { venture: Venture }) {
  const router = useRouter();
  const [form, setForm] = useState(venture);
  const input = "h-11 w-full rounded-xl border border-border px-3 text-sm mt-1";

  async function save() {
    await fetch("/api/admin/ventures", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    router.push("/admin/ventures");
    router.refresh();
  }

  async function remove() {
    await fetch("/api/admin/ventures", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: form.id }),
    });
    router.push("/admin/ventures");
    router.refresh();
  }

  return (
    <div className="max-w-2xl space-y-4 rounded-2xl bg-white p-6">
      {(["name", "slug", "category", "websiteUrl"] as const).map((key) => (
        <label key={key} className="block text-xs font-medium capitalize">
          {key}
          <input className={input} value={form[key] || ""} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
        </label>
      ))}
      <label className="block text-xs font-medium">
        Role (optional — leave blank to avoid title-heavy copy)
        <input className={input} value={form.role || ""} onChange={(e) => setForm({ ...form, role: e.target.value })} />
      </label>
      <label className="block text-xs font-medium">
        Description
        <textarea className="mt-1 min-h-28 w-full rounded-xl border p-3 text-sm" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      </label>
      <label className="block text-xs font-medium">
        Start year
        <input className={input} value={form.startYear || ""} onChange={(e) => setForm({ ...form, startYear: Number(e.target.value) || null })} />
      </label>
      <label className="block text-xs font-medium">
        Status
        <select className={input} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Venture["status"] })}>
          <option value="active">active</option>
          <option value="building">building</option>
          <option value="paused">paused</option>
          <option value="archived">archived</option>
        </select>
      </label>
      <label className="block text-xs font-medium">
        Logo URL
        <input className={input} value={form.logoUrl || ""} onChange={(e) => setForm({ ...form, logoUrl: e.target.value || null })} />
      </label>
      <label className="block text-xs font-medium">
        Hero image URL
        <input className={input} value={form.heroImage || ""} onChange={(e) => setForm({ ...form, heroImage: e.target.value || null })} />
      </label>
      <label className="block text-xs font-medium">
        Gallery URLs (one per line)
        <textarea className="mt-1 min-h-24 w-full rounded-xl border p-3 text-sm" value={form.gallery.join("\n")} onChange={(e) => setForm({ ...form, gallery: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean) })} />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
        Featured
      </label>
      <div className="flex gap-2">
        <button onClick={save} className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white">Save</button>
        <button onClick={remove} className="rounded-full px-5 py-2 text-sm text-red-600">Delete</button>
      </div>
    </div>
  );
}
