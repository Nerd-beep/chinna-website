import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { cms, getPublishedThoughts } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { readingTime } from "@/lib/id";
import { Markdown } from "@/components/markdown";
import { siteUrl } from "@/lib/env";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const thought = await cms.getThought(slug);
  if (!thought || thought.status !== "published") return {};
  return pageMeta({
    title: thought.seoTitle || thought.title,
    description: thought.seoDescription || thought.excerpt,
    path: `/thoughts/${thought.slug}`,
    image: thought.coverImage || undefined,
    type: "article",
  });
}

export default async function ThoughtPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const thought = await cms.getThought(slug);
  if (!thought || thought.status !== "published") notFound();
  const categories = await cms.listCategories();
  const cat = categories.find((c) => c.id === thought.categoryId);
  const others = (await getPublishedThoughts()).filter((t) => t.id !== thought.id).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: thought.title,
    datePublished: thought.publishedAt,
    author: { "@type": "Person", name: "Chinna Gudapati" },
    url: `${siteUrl()}/thoughts/${thought.slug}`,
  };

  return (
    <article className="py-16 lg:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="editorial-wrap max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-deep">{cat?.name}</p>
        <h1 className="mt-4 text-4xl font-bold tracking-[-0.04em] sm:text-5xl">{thought.title}</h1>
        {thought.publishedAt && (
          <p className="mt-4 text-sm text-muted-ink">
            {format(new Date(thought.publishedAt), "MMMM d, yyyy")} · {readingTime(thought.content)} min read
          </p>
        )}
      </header>
      {thought.coverImage && (
        <div className="editorial-wrap mt-10">
          <div className="relative aspect-[16/8] overflow-hidden rounded-[2rem]">
            <Image src={thought.coverImage} alt="" fill className="object-cover" />
          </div>
        </div>
      )}
      <div className="editorial-wrap mt-12 max-w-3xl">
        <Markdown content={thought.content} />
        {thought.tags.length > 0 && (
          <div className="mt-12 flex flex-wrap gap-2">
            {thought.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-soft px-3 py-1 text-xs font-medium">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      {others.length > 0 && (
        <div className="editorial-wrap mt-20">
          <p className="text-sm font-semibold">Keep reading</p>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {others.map((t) => (
              <Link key={t.id} href={`/thoughts/${t.slug}`} className="rounded-2xl border border-border p-5 hover:-translate-y-0.5">
                <p className="font-semibold">{t.title}</p>
                <p className="mt-2 line-clamp-2 text-sm text-muted-ink">{t.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
