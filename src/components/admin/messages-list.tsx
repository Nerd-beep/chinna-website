"use client";

import { useRouter } from "next/navigation";
import type { ContactMessage } from "@/lib/types";
import { format } from "date-fns";

export function MessagesList({ messages }: { messages: ContactMessage[] }) {
  const router = useRouter();
  async function read(id: string) {
    await fetch("/api/admin/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "read-message", id }),
    });
    router.refresh();
  }
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Messages</h1>
      <div className="mt-8 space-y-4">
        {messages.length === 0 && <p className="text-sm text-muted-ink">No messages yet.</p>}
        {messages.map((m) => (
          <article key={m.id} className={`rounded-2xl p-5 ${m.read ? "bg-white" : "bg-[#fff4ec]"}`}>
            <div className="flex justify-between gap-4">
              <p className="font-semibold">{m.subject}</p>
              <p className="text-xs text-muted-ink">{format(new Date(m.createdAt), "MMM d, yyyy")}</p>
            </div>
            <p className="mt-1 text-sm text-muted-ink">
              {m.name} · {m.email} {m.company && `· ${m.company}`}
            </p>
            <p className="mt-3 whitespace-pre-wrap text-sm">{m.message}</p>
            {!m.read && (
              <button onClick={() => read(m.id)} className="mt-3 text-sm font-medium">
                Mark read
              </button>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
