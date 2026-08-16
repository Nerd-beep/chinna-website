"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ThemeDot } from "@/components/strategy-dots";
import type { Category, Thought } from "@/lib/types";
import { format } from "date-fns";
import { readingTime } from "@/lib/id";

const themes = [
  { slug: "finding-opportunities", label: "Finding opportunities", color: "orange" as const },
  { slug: "scaling-businesses", label: "Scaling businesses", color: "green" as const },
  { slug: "customer-experience", label: "Customer experience", color: "pink" as const },
  { slug: "technology", label: "Technology", color: "blue" as const },
  { slug: "franchising", label: "Franchising", color: "yellow" as const },
  { slug: "leadership", label: "Leadership", color: "purple" as const },
];

export function StrategyThemes({
  thoughts,
  categories,
}: {
  thoughts: Thought[];
  categories: Category[];
}) {
  const [active, setActive] = useState<string | null>(null);
  const catById = Object.fromEntries(categories.map((c) => [c.id, c]));
  const filtered = useMemo(() => {
    if (!active) return thoughts.slice(0, 3);
    return thoughts.filter((t) => catById[t.categoryId]?.slug === active).slice(0, 4);
  }, [active, thoughts, catById]);

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {themes.map((theme) => (
          <button
            key={theme.slug}
            onClick={() => setActive(active === theme.slug ? null : theme.slug)}
            className={`flex items-center gap-3 rounded-2xl border px-4 py-4 text-left transition hover:-translate-y-0.5 ${
              active === theme.slug ? "border-ink bg-soft" : "border-border bg-white"
            }`}
          >
            <ThemeDot color={theme.color} />
            <span className="font-medium">{theme.label}</span>
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-4">
        {filtered.length === 0 ? (
          <p className="text-muted-ink">No published thoughts in this theme yet.</p>
        ) : (
          filtered.map((t) => {
            const cat = catById[t.categoryId];
            return (
              <Link
                key={t.id}
                href={`/thoughts/${t.slug}`}
                className="rounded-2xl border border-border bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-muted-ink">{cat?.name}</p>
                <p className="mt-1 text-lg font-semibold tracking-tight">{t.title}</p>
                <p className="mt-2 line-clamp-2 text-sm text-muted-ink">{t.excerpt}</p>
                {t.publishedAt && (
                  <p className="mt-3 text-xs text-muted-ink">
                    {format(new Date(t.publishedAt), "MMMM d, yyyy")} · {readingTime(t.content)} min read
                  </p>
                )}
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}
