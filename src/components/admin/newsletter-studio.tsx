"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Newsletter } from "@/lib/types";
import { Markdown } from "@/components/markdown";
import {
  formatLocalDateTime,
  fromLocalDateTimeInput,
  localTimeZoneLabel,
  toLocalDateTimeInput,
} from "@/lib/datetime-local";

const blank: Newsletter = {
  id: "",
  subject: "",
  previewText: "",
  content: "",
  status: "draft",
  scheduledAt: null,
  sentAt: null,
  recipientCount: 0,
  deliveredCount: 0,
  failedCount: 0,
  lastError: null,
  createdAt: "",
  updatedAt: "",
};

export function NewsletterStudio({
  items,
  subscriberCount,
}: {
  items: Newsletter[];
  subscriberCount: number;
}) {
  const router = useRouter();
  const [form, setForm] = useState<Newsletter>(blank);
  const [preview, setPreview] = useState(false);
  const [testEmail, setTestEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  async function parse(res: Response) {
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(json.error || "Request failed");
    return json;
  }

  async function save(status: Newsletter["status"], send = false) {
    if (send) {
      const ok = window.confirm(
        `Send this newsletter to ${subscriberCount} subscriber${subscriberCount === 1 ? "" : "s"}?`
      );
      if (!ok) return;
    }
    setBusy(true);
    setNotice("");
    try {
      const json = await parse(
        await fetch("/api/admin/newsletter", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: form.id || undefined,
            subject: form.subject,
            previewText: form.previewText,
            content: form.content,
            status,
            scheduledAt: form.scheduledAt,
            send,
          }),
        })
      );
      setForm(blank);
      if (send && typeof json.recipientCount === "number") {
        setNotice(`Sent to ${json.deliveredCount}/${json.recipientCount} subscribers.`);
      } else {
        setNotice(send ? "Sent to subscribers." : "Saved.");
      }
      router.refresh();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Could not save.");
    } finally {
      setBusy(false);
    }
  }

  async function send(action: "test" | "send", id: string) {
    if (action === "send") {
      const ok = window.confirm(
        `Send this newsletter to ${subscriberCount} subscriber${subscriberCount === 1 ? "" : "s"}?`
      );
      if (!ok) return;
    }
    setBusy(true);
    setNotice("");
    try {
      const json = await parse(
        await fetch("/api/admin/newsletter", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id, action, to: testEmail || undefined }),
        })
      );
      if (action === "send" && typeof json.recipientCount === "number") {
        setNotice(`Sent to ${json.deliveredCount}/${json.recipientCount} subscribers.`);
      } else {
        setNotice(action === "test" ? "Test email queued." : "Sent to subscribers.");
      }
      router.refresh();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Could not send.");
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    setBusy(true);
    await fetch("/api/admin/newsletter", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (form.id === id) setForm(blank);
    setBusy(false);
    router.refresh();
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Newsletter</h1>
      <p className="mt-1 text-sm text-muted-ink">
        {subscriberCount} active subscriber{subscriberCount === 1 ? "" : "s"}. Drafts stay private until you send.
      </p>
      {notice && <p className="mt-3 text-sm text-brand-deep">{notice}</p>}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-5">
          <input
            className="h-11 w-full rounded-xl border px-3"
            placeholder="Subject"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
          />
          <input
            className="mt-3 h-11 w-full rounded-xl border px-3"
            placeholder="Preview text"
            value={form.previewText}
            onChange={(e) => setForm({ ...form, previewText: e.target.value })}
          />
          <label className="mt-3 block text-xs font-medium text-muted-ink">
            Schedule in {localTimeZoneLabel()}
            <input
              className="mt-1 h-11 w-full rounded-xl border px-3 text-sm"
              type="datetime-local"
              step={60}
              value={toLocalDateTimeInput(form.scheduledAt)}
              onChange={(e) =>
                setForm({
                  ...form,
                  scheduledAt: fromLocalDateTimeInput(e.target.value),
                })
              }
            />
          </label>
          <textarea
            className="mt-3 min-h-48 w-full rounded-xl border p-3 font-mono text-sm"
            placeholder="Write the issue…"
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
          />
          <input
            className="mt-3 h-11 w-full rounded-xl border px-3"
            type="email"
            placeholder="Test email address"
            value={testEmail}
            onChange={(e) => setTestEmail(e.target.value)}
          />
          <div className="mt-4 flex flex-wrap gap-2">
            <button disabled={busy} onClick={() => setPreview((v) => !v)} className="rounded-full border px-4 py-2 text-sm">
              Preview
            </button>
            <button disabled={busy} onClick={() => save("draft")} className="rounded-full border px-4 py-2 text-sm">
              Save draft
            </button>
            <button disabled={busy} onClick={() => save("scheduled")} className="rounded-full border px-4 py-2 text-sm">
              Save / schedule
            </button>
            <button
              disabled={busy || !form.subject}
              onClick={() => save("sent", true)}
              className="rounded-full bg-ink px-4 py-2 text-sm text-white"
            >
              Send to subscribers
            </button>
          </div>
          {preview && (
            <div className="mt-4 rounded-xl border p-4">
              <p className="text-xs uppercase tracking-wider text-muted-ink">{form.previewText}</p>
              <Markdown content={form.content} />
            </div>
          )}
        </div>
        <div className="space-y-3">
          {items.length === 0 && <p className="text-sm text-muted-ink">No newsletters yet.</p>}
          {items.map((n) => (
            <article key={n.id} className="rounded-2xl bg-white p-5">
              <p className="font-semibold">{n.subject}</p>
              <p className="text-xs capitalize text-muted-ink">
                {n.status}
                {n.scheduledAt && n.status === "scheduled" ? ` · ${formatLocalDateTime(n.scheduledAt)}` : ""}
                {n.sentAt ? ` · ${n.deliveredCount}/${n.recipientCount} delivered` : ""}
                {n.failedCount ? ` · ${n.failedCount} failed` : ""}
              </p>
              {n.lastError && (
                <p className="mt-2 text-xs leading-5 text-red-600">{n.lastError}</p>
              )}
              <div className="mt-3 flex flex-wrap gap-3">
                <button onClick={() => setForm(n)} className="text-sm font-medium">
                  Edit
                </button>
                <button disabled={busy} onClick={() => send("test", n.id)} className="text-sm font-medium">
                  Send test
                </button>
                {n.status !== "sent" && (
                  <button disabled={busy} onClick={() => send("send", n.id)} className="text-sm font-medium text-brand-deep">
                    Send
                  </button>
                )}
                <button disabled={busy} onClick={() => remove(n.id)} className="text-sm text-red-600">
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
