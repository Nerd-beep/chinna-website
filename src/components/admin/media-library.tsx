"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { MediaAsset } from "@/lib/types";

export function MediaLibrary({ assets }: { assets: MediaAsset[] }) {
  const router = useRouter();
  const [altText, setAltText] = useState("");
  const [usage, setUsage] = useState("");

  async function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const data = new FormData();
    data.append("file", file);
    data.append("altText", altText);
    data.append("usage", usage);
    await fetch("/api/admin/upload", { method: "POST", body: data });
    router.refresh();
  }

  async function saveAlt(id: string, next: string) {
    await fetch("/api/admin/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "update-media", id, patch: { altText: next } }),
    });
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Media</h1>
      <div className="mt-6 rounded-2xl bg-white p-5">
        <div className="grid gap-3 md:grid-cols-2">
          <input className="h-11 rounded-xl border px-3" placeholder="Alt text" value={altText} onChange={(e) => setAltText(e.target.value)} />
          <input className="h-11 rounded-xl border px-3" placeholder="Usage reference" value={usage} onChange={(e) => setUsage(e.target.value)} />
        </div>
        <input className="mt-4 block" type="file" accept="image/*,video/mp4" onChange={upload} />
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {assets.map((a) => (
          <figure key={a.id} className="rounded-2xl bg-white p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {a.mimeType.startsWith("video") ? (
              <video src={a.url} className="aspect-video w-full rounded-xl" controls />
            ) : (
              <img src={a.url} alt={a.altText} className="aspect-[4/3] w-full rounded-xl object-cover" />
            )}
            <p className="mt-2 truncate text-xs">{a.filename}</p>
            <p className="text-xs text-muted-ink">{a.usage}</p>
            <input
              defaultValue={a.altText}
              className="mt-2 h-9 w-full rounded-lg border px-2 text-xs"
              onBlur={(e) => saveAlt(a.id, e.target.value)}
            />
            <p className="mt-1 text-[11px] text-muted-ink">{a.url}</p>
          </figure>
        ))}
      </div>
    </div>
  );
}
