import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { getPublishedThoughts } from "@/lib/cms";
import { cms } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { readingTime } from "@/lib/id";
import { StrategyDots } from "@/components/strategy-dots";

export const metadata = pageMeta({
  title: "Thoughts — Chinna Gudapati",
  path: "/thoughts",
  description: "Notes on building, strategy, technology, and what comes next.",
});

export default async function ThoughtsPage() {
  const [thoughts, categories] = await Promise.all([getPublishedThoughts(), cms.listCategories()]);
  const cat = Object.fromEntries(categories.map((c) => [c.id, c]));

  return (
    <section className="editorial-wrap py-16 lg:py-24">
      <StrategyDots />
      <h1 className="mt-5 text-4xl font-bold tracking-[-0.045em] sm:text-6xl">Thoughts</h1>
      <p className="mt-4 max-w-xl text-lg text-muted-ink">An editorial collection — not a blog feed.</p>
      <div className="mt-12 grid gap-6">
        {thoughts.map((t) => (
          <Link
            key={t.id}
            href={`/thoughts/${t.slug}`}
            className="group grid overflow-hidden rounded-[1.7rem] border border-border bg-white transition hover:-translate-y-0.5 hover:shadow-md md:grid-cols-[1fr_220px]"
          >
            <div className="p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-deep">
                {cat[t.categoryId]?.name || "Note"}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">{t.title}</h2>
              <p className="mt-3 max-w-2xl text-[15px] leading-7 text-muted-ink">{t.excerpt}</p>
              {t.publishedAt && (
                <p className="mt-4 text-sm text-muted-ink">
                  {format(new Date(t.publishedAt), "MMMM d, yyyy")} · {readingTime(t.content)} min read
                </p>
              )}
            </div>
            {t.coverImage && (
              <div className="relative min-h-[160px]">
                <Image src={t.coverImage} alt="" fill className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}
