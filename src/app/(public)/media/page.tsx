import { cms, getPublishedThoughts } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { StrategyDots } from "@/components/strategy-dots";

export const metadata = pageMeta({ title: "Media — Chinna Gudapati", path: "/media" });

export default async function MediaPage() {
  const media = await cms.listMedia();
  const thoughts = await getPublishedThoughts();
  return (
    <section className="editorial-wrap py-16 lg:py-24">
      <StrategyDots />
      <h1 className="mt-5 text-4xl font-bold tracking-[-0.045em] sm:text-5xl">Media</h1>
      <p className="mt-4 max-w-xl text-muted-ink">Photography, talks and selected writing.</p>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {media.map((m) => (
          <figure key={m.id} className="overflow-hidden rounded-[1.4rem] bg-soft">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={m.url} alt={m.altText} className="aspect-[4/3] w-full object-cover" />
            <figcaption className="p-4 text-sm text-muted-ink">{m.altText || m.filename}</figcaption>
          </figure>
        ))}
      </div>
      {thoughts[0] && (
        <p className="mt-10 text-sm">
          Latest writing: <a className="font-semibold" href={`/thoughts/${thoughts[0].slug}`}>{thoughts[0].title}</a>
        </p>
      )}
    </section>
  );
}
