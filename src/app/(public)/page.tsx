import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { cms, getFeaturedVentures, getLatestThought, getPublishedThoughts } from "@/lib/cms";
import { HeroVisual } from "@/components/site/hero-visual";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { Reveal } from "@/components/site/reveal";
import { StrategyDots } from "@/components/strategy-dots";
import { StrategyThemes } from "@/components/site/strategy-themes";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({ path: "/" });

const principles = [
  {
    n: "01",
    title: "Start with the customer",
    body: "Useful work usually begins with understanding a real problem, not chasing a category.",
    color: "bg-brand-blue/15",
    accent: "text-brand-deep",
  },
  {
    n: "02",
    title: "Make it repeatable",
    body: "An idea becomes durable when the same good outcome can happen again without heroics.",
    color: "bg-brand-orange/15",
    accent: "text-brand-orange",
  },
  {
    n: "03",
    title: "Let systems carry growth",
    body: "Scale is less about doing more yourself and more about building loops that hold up.",
    color: "bg-brand-green/15",
    accent: "text-emerald-600",
  },
  {
    n: "04",
    title: "Stay close to the work",
    body: "The useful details live in operations, feedback, and the decisions made week to week.",
    color: "bg-brand-purple/15",
    accent: "text-violet-600",
  },
];

export default async function HomePage() {
  const [settings, ventures, thought, thoughts, timeline, categories] = await Promise.all([
    cms.getSettings(),
    getFeaturedVentures(),
    getLatestThought(),
    getPublishedThoughts(),
    cms.listTimeline(),
    cms.listCategories(),
  ]);

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="editorial-wrap grid items-center gap-12 py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:py-24">
          <div>
            <StrategyDots className="mb-6" />
            <h1 className="max-w-[18ch] text-[2.35rem] font-bold leading-[1.08] tracking-[-0.045em] text-ink sm:text-5xl lg:text-[3.35rem]">
              {settings.heroHeadline}
            </h1>
            <p className="mt-6 max-w-md text-lg leading-8 text-muted-ink">{settings.heroSubhead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/ventures"
                className="inline-flex h-12 items-center justify-center gap-1 rounded-full bg-brand-deep px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5"
              >
                Explore ventures <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/thoughts"
                className="inline-flex h-12 items-center justify-center gap-1 rounded-full border border-border bg-white px-6 text-sm font-semibold transition hover:-translate-y-0.5"
              >
                Read thoughts <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
          <HeroVisual src={settings.portraitUrl} alt="Chinna Gudapati" />
        </div>
      </section>

      <section className="bg-soft py-16">
        <div className="editorial-wrap">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-ink">Current ventures.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ventures.map((v) => (
              <Link
                key={v.id}
                href={`/ventures#${v.slug}`}
                className="group rounded-[1.6rem] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold tracking-[0.16em] text-muted-ink">{v.name.toUpperCase()}</p>
                  {v.role ? (
                    <span className="rounded-full bg-soft px-2.5 py-1 text-[11px] font-medium">{v.role}</span>
                  ) : null}
                </div>
                <p className="mt-4 text-xl font-semibold tracking-tight">{v.category}</p>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-ink">{v.description}</p>
                {v.websiteUrl && (
                  <p className="mt-5 text-sm font-semibold text-brand-deep">
                    Visit {v.name} →
                  </p>
                )}
              </Link>
            ))}
            <div className="rounded-[1.6rem] border border-dashed border-border bg-white/60 p-6">
              <p className="text-xs font-semibold tracking-[0.16em] text-muted-ink">OTHER VENTURES</p>
              <p className="mt-4 text-xl font-semibold tracking-tight">Coming soon</p>
              <p className="mt-3 text-sm leading-6 text-muted-ink">
                Additional businesses and associations can be added from the studio.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="editorial-wrap">
          <Reveal>
            <StrategyDots />
            <h2 className="mt-4 max-w-[18ch] text-3xl font-bold tracking-[-0.04em] sm:text-5xl">
              A few ideas I come back to in the work.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-ink">
              Not a framework — just patterns that show up when building and improving businesses.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {principles.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.06}>
                <article className={`rounded-[1.7rem] p-7 ${p.color}`}>
                  <p className={`text-sm font-semibold ${p.accent}`}>{p.n}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-muted-ink">{p.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-soft py-20">
        <div className="editorial-wrap">
          <div className="flex items-end justify-between gap-6">
            <div>
              <StrategyDots />
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">Ventures</h2>
            </div>
            <Link href="/ventures" className="hidden text-sm font-semibold sm:inline">
              All ventures →
            </Link>
          </div>
          <div className="mt-10 grid gap-8">
            {ventures.map((v) => (
              <article
                id={v.slug}
                key={v.id}
                className="grid overflow-hidden rounded-[2rem] bg-white shadow-sm md:grid-cols-2"
              >
                <div className="relative min-h-[260px]">
                  {v.heroImage ? (
                    <Image src={v.heroImage} alt={v.name} fill className="object-cover transition duration-500 hover:scale-[1.03]" />
                  ) : (
                    <div className="h-full bg-brand-blue/10" />
                  )}
                </div>
                <div className="flex flex-col justify-center p-8 md:p-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-ink">{v.category}</p>
                  <h3 className="mt-2 text-3xl font-bold tracking-tight">{v.name}</h3>
                  <p className="mt-4 text-[15px] leading-7 text-muted-ink">{v.description}</p>
                  {(v.role || v.startYear) && (
                    <p className="mt-3 text-sm text-muted-ink">
                      {[v.role, v.startYear].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  {v.websiteUrl && (
                    <a
                      href={v.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex w-fit items-center gap-1 text-sm font-semibold text-brand-deep"
                    >
                      {v.slug.includes("hyper") ? "Explore Hyper Kidz" : `Visit ${v.name}`} →
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="editorial-wrap">
          <StrategyDots />
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">Timeline</h2>
          <div className="mt-10 overflow-x-auto pb-4">
            <div className="flex min-w-max gap-6">
              {timeline.map((event, i) => (
                <article key={event.id} className="w-[280px] rounded-[1.6rem] border border-border p-6">
                  <p className="text-sm font-semibold text-brand-deep">{event.year}</p>
                  <h3 className="mt-2 text-xl font-semibold">{event.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-ink">{event.description}</p>
                  {i < timeline.length - 1 && <span className="sr-only">Next</span>}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-soft py-20">
        <div className="editorial-wrap">
          <StrategyDots />
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">Recent writing</h2>
          <p className="mt-3 max-w-xl text-muted-ink">Choose a theme to browse notes.</p>
          <div className="mt-10">
            <StrategyThemes thoughts={thoughts} categories={categories} />
          </div>
        </div>
      </section>

      {thought && (
        <section className="py-20">
          <div className="editorial-wrap">
            <div className="overflow-hidden rounded-[2rem] border border-border bg-white md:grid md:grid-cols-[1.1fr_0.9fr]">
              <div className="p-8 md:p-12">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">Today&apos;s Thought</p>
                <blockquote className="mt-6 text-2xl font-semibold leading-snug tracking-tight sm:text-[1.85rem]">
                  “{thought.excerpt}”
                </blockquote>
                <p className="mt-6 text-sm text-muted-ink">— Chinna Gudapati</p>
                {thought.publishedAt && (
                  <p className="mt-1 text-sm text-muted-ink">
                    {format(new Date(thought.publishedAt), "MMMM d, yyyy")}
                  </p>
                )}
                <Link href={`/thoughts/${thought.slug}`} className="mt-8 inline-flex text-sm font-semibold">
                  Read more →
                </Link>
              </div>
              <div className="relative min-h-[240px]">
                <Image
                  src={thought.coverImage || settings.portraitUrl}
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="mt-8 text-center">
              <Link href="/thoughts" className="text-sm font-semibold">
                Explore all thoughts →
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="bg-soft py-20">
        <div className="editorial-wrap max-w-3xl">
          <StrategyDots />
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">{settings.newsletterHeadline}</h2>
          <p className="mt-4 max-w-xl text-lg leading-8 text-muted-ink">{settings.newsletterIntro}</p>
          <div className="mt-8">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
