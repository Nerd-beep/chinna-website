"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    const res = await fetch("/api/newsletter/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, website: "" }),
    });
    const json = await res.json();
    if (!res.ok) {
      setState("err");
      setMessage(json.error || "Something went wrong.");
      return;
    }
    setState("ok");
    setMessage("You're in. I'll write when there's something worth sending.");
    setEmail("");
  }

  return (
    <form onSubmit={onSubmit} className={compact ? "flex gap-2" : "flex flex-col gap-3 sm:flex-row"}>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email address"
        className="h-12 flex-1 rounded-full border border-border bg-white px-5 text-[15px] outline-none ring-brand-blue/30 focus:ring-4"
      />
      <button
        disabled={state === "loading"}
        className="inline-flex h-12 items-center justify-center gap-1 rounded-full bg-ink px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5"
      >
        Subscribe <ArrowRight className="size-4" />
      </button>
      {message && (
        <p className={`text-sm ${state === "err" ? "text-red-600" : "text-muted-ink"} sm:self-center`}>
          {message}
        </p>
      )}
    </form>
  );
}
