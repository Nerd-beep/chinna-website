"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { SpeakingEvent } from "@/lib/types";

export function SpeakingAdmin({ events }: { events: SpeakingEvent[] }) {
  const router = useRouter();
  const [form, setForm] = useState({
    eventName: "",
    date: "",
    location: "",
    topic: "",
    imageUrl: "",
    videoUrl: "",
    recordingLink: "",
    presentationLink: "",
  });

  async function save() {
    await fetch("/api/admin/speaking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    router.refresh();
  }
  async function remove(id: string) {
    await fetch("/api/admin/speaking", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    router.refresh();
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Speaking</h1>
      <div className="mt-6 grid gap-3 rounded-2xl bg-white p-5 md:grid-cols-2">
        {Object.entries(form).map(([k, v]) => (
          <input
            key={k}
            placeholder={k}
            className="h-11 rounded-xl border px-3"
            value={v}
            onChange={(e) => setForm({ ...form, [k]: e.target.value })}
          />
        ))}
        <button onClick={save} className="h-11 rounded-full bg-ink text-sm font-semibold text-white md:col-span-2">
          Add event
        </button>
      </div>
      <div className="mt-6 divide-y rounded-2xl bg-white">
        {events.map((e) => (
          <div key={e.id} className="flex justify-between px-5 py-4">
            <div>
              <p className="font-medium">{e.eventName}</p>
              <p className="text-sm text-muted-ink">{e.topic} · {e.location}</p>
            </div>
            <button onClick={() => remove(e.id)} className="text-sm text-red-600">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
