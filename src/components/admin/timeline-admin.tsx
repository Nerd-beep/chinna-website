"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { TimelineEvent, Venture } from "@/lib/types";

export function TimelineAdmin({ events, ventures }: { events: TimelineEvent[]; ventures: Venture[] }) {
  const router = useRouter();
  const [year, setYear] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [ventureId, setVentureId] = useState("");

  async function add() {
    await fetch("/api/admin/timeline", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ year, title, description, ventureId: ventureId || null, sortOrder: events.length + 1 }),
    });
    setYear("");
    setTitle("");
    setDescription("");
    router.refresh();
  }

  async function remove(id: string) {
    await fetch("/api/admin/timeline", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    router.refresh();
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Timeline</h1>
      <p className="mt-2 text-sm text-muted-ink">Factual milestones only — no need to turn this into a résumé.</p>
      <div className="mt-6 grid gap-3 rounded-2xl bg-white p-5 md:grid-cols-2">
        <input placeholder="Year" className="h-11 rounded-xl border px-3" value={year} onChange={(e) => setYear(e.target.value)} />
        <input placeholder="Moment / venture" className="h-11 rounded-xl border px-3" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea placeholder="Short explanation" className="min-h-24 rounded-xl border p-3 md:col-span-2" value={description} onChange={(e) => setDescription(e.target.value)} />
        <select className="h-11 rounded-xl border px-3" value={ventureId} onChange={(e) => setVentureId(e.target.value)}>
          <option value="">No linked venture</option>
          {ventures.map((v) => (
            <option key={v.id} value={v.id}>{v.name}</option>
          ))}
        </select>
        <button onClick={add} className="h-11 rounded-full bg-ink text-sm font-semibold text-white">Add milestone</button>
      </div>
      <div className="mt-6 divide-y rounded-2xl bg-white">
        {events.map((e) => (
          <div key={e.id} className="flex items-start justify-between gap-4 px-5 py-4">
            <div>
              <p className="text-sm font-semibold text-brand-deep">{e.year}</p>
              <p className="font-medium">{e.title}</p>
              <p className="text-sm text-muted-ink">{e.description}</p>
            </div>
            <button onClick={() => remove(e.id)} className="text-sm text-red-600">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
