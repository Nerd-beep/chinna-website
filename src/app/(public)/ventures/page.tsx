import Image from "next/image";
import { cms } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { StrategyDots } from "@/components/strategy-dots";

export const metadata = pageMeta({
  title: "Ventures — Chinna Gudapati",
  path: "/ventures",
  description: "Businesses Chinna Gudapati has helped build across technology and experiences.",
});

export default async function VenturesPage() {
  const ventures = await cms.listVentures();
  return (
    <section className="editorial-wrap py-16 lg:py-24">
      <StrategyDots />
      <h1 className="mt-5 max-w-[14ch] text-4xl font-bold tracking-[-0.045em] sm:text-6xl">
        Businesses I&apos;ve helped build
      </h1>
      <div className="mt-14 grid gap-10">
        {ventures.map((v) => (
          <article id={v.slug} key={v.id} className="overflow-hidden rounded-[2rem] border border-border bg-white lg:grid lg:grid-cols-2">
            <div className="relative min-h-[280px]">
              {v.heroImage && <Image src={v.heroImage} alt={v.name} fill className="object-cover" />}
            </div>
            <div className="p-8 lg:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-ink">{v.category}</p>
              <h2 className="mt-2 text-3xl font-bold">{v.name}</h2>
              <p className="mt-4 leading-7 text-muted-ink">{v.description}</p>
              <p className="mt-4 text-sm text-muted-ink">
                {v.role}
                {v.startYear ? ` · ${v.startYear}` : ""}
                {v.status ? ` · ${v.status}` : ""}
              </p>
              {v.websiteUrl && (
                <a href={v.websiteUrl} target="_blank" rel="noreferrer" className="mt-6 inline-block font-semibold text-brand-deep">
                  Visit {v.name} →
                </a>
              )}
              {v.gallery.length > 0 && (
                <div className="mt-8 grid grid-cols-3 gap-2">
                  {v.gallery.map((g) => (
                    <div key={g} className="relative aspect-square overflow-hidden rounded-xl">
                      <Image src={g} alt="" fill className="object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
