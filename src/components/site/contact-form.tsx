"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(form.entries())),
    });
    const json = await res.json();
    if (!res.ok) {
      setState("err");
      setMessage(json.error || "Could not send message.");
      return;
    }
    setState("ok");
  }

  if (state === "ok") {
    return (
      <div className="rounded-[1.75rem] bg-soft p-10">
        <p className="text-2xl font-semibold tracking-tight">Message received.</p>
        <p className="mt-3 max-w-md text-muted-ink">
          Thank you for writing. I&apos;ll get back to you as soon as I can.
        </p>
      </div>
    );
  }

  const field =
    "h-12 w-full rounded-2xl border border-border bg-white px-4 outline-none ring-brand-blue/25 focus:ring-4";

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm">
          Name
          <input name="name" required className={field} />
        </label>
        <label className="grid gap-1.5 text-sm">
          Email
          <input name="email" type="email" required className={field} />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm">
          Company
          <input name="company" className={field} />
        </label>
        <label className="grid gap-1.5 text-sm">
          Subject
          <input name="subject" required className={field} />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm">
        Message
        <textarea name="message" required rows={6} className={`${field} h-auto py-3`} />
      </label>
      <button
        disabled={state === "loading"}
        className="mt-2 inline-flex h-12 w-fit items-center gap-1 rounded-full bg-brand-deep px-6 text-sm font-semibold text-white hover:-translate-y-0.5"
      >
        Send Message <ArrowRight className="size-4" />
      </button>
      {message && <p className="text-sm text-red-600">{message}</p>}
    </form>
  );
}
