"use client";

import { useState } from "react";
import type { SiteSettings } from "@/lib/types";

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  const [form, setForm] = useState(settings);
  const [saved, setSaved] = useState(false);
  const fields: (keyof SiteSettings)[] = [
    "siteName",
    "tagline",
    "heroHeadline",
    "heroSubhead",
    "portraitUrl",
    "footerLine",
    "linkedinUrl",
    "aboutHero",
    "aboutEntrepreneur",
    "aboutStrategist",
    "aboutOperator",
    "aboutHuman",
    "aboutImagePrimary",
    "aboutImageSecondary",
    "speakingHeadline",
    "speakingIntro",
    "newsletterHeadline",
    "newsletterIntro",
    "contactHeadline",
    "contactIntro",
    "contactEmail",
    "seoTitle",
    "seoDescription",
    "personJobTitle",
  ];

  async function save() {
    await fetch("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        speakingTopics: String(form.speakingTopics).split("\n").map((s) => s.trim()).filter(Boolean),
        socialLinks: form.socialLinks,
      }),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Site settings</h1>
      <div className="mt-6 max-w-2xl space-y-3 rounded-2xl bg-white p-5">
        {fields.map((key) => (
          <label key={key} className="block text-xs font-medium">
            {key}
            {String(form[key] || "").length > 80 ? (
              <textarea
                className="mt-1 min-h-24 w-full rounded-xl border p-3 text-sm"
                value={String(form[key] || "")}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              />
            ) : (
              <input
                className="mt-1 h-11 w-full rounded-xl border px-3 text-sm"
                value={String(form[key] || "")}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              />
            )}
          </label>
        ))}
        <label className="block text-xs font-medium">
          Speaking topics (one per line)
          <textarea
            className="mt-1 min-h-28 w-full rounded-xl border p-3 text-sm"
            value={form.speakingTopics.join("\n")}
            onChange={(e) => setForm({ ...form, speakingTopics: e.target.value.split("\n") })}
          />
        </label>
        <label className="block text-xs font-medium">
          Extra social links JSON
          <textarea
            className="mt-1 min-h-24 w-full rounded-xl border p-3 font-mono text-xs"
            value={JSON.stringify(form.socialLinks, null, 2)}
            onChange={(e) => {
              try {
                setForm({ ...form, socialLinks: JSON.parse(e.target.value) });
              } catch {
                /* keep typing */
              }
            }}
          />
        </label>
        <button onClick={save} className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white">
          {saved ? "Saved" : "Save settings"}
        </button>
      </div>
    </div>
  );
}
