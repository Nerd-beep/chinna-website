import Image from "next/image";
import { cms } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { StrategyDots } from "@/components/strategy-dots";

export const metadata = pageMeta({
  title: "About — Chinna Gudapati",
  path: "/about",
  description: "The entrepreneur, the strategist, the operator, and the human.",
});

export default async function AboutPage() {
  const settings = await cms.getSettings();
  return (
    <>
      <section className="editorial-wrap py-16 lg:py-24">
        <StrategyDots />
        <h1 className="mt-5 max-w-[16ch] text-4xl font-bold tracking-[-0.045em] sm:text-6xl">
          {settings.aboutHero}
        </h1>
      </section>
      <section className="editorial-wrap grid items-center gap-10 pb-20 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <Image src={settings.aboutImagePrimary} alt="" fill className="object-cover" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">The entrepreneur</p>
          <p className="mt-4 text-xl leading-8 text-ink">{settings.aboutEntrepreneur}</p>
        </div>
      </section>
      <section className="bg-soft py-20">
        <div className="editorial-wrap grid gap-10 lg:grid-cols-2">
          <article className="rounded-[1.8rem] bg-white p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-orange">The strategist</p>
            <p className="mt-4 text-lg leading-8 text-muted-ink">{settings.aboutStrategist}</p>
          </article>
          <article className="rounded-[1.8rem] bg-white p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-green">The operator</p>
            <p className="mt-4 text-lg leading-8 text-muted-ink">{settings.aboutOperator}</p>
          </article>
        </div>
      </section>
      <section className="editorial-wrap grid items-center gap-10 py-20 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-pink">The human</p>
          <p className="mt-4 text-xl leading-8">{settings.aboutHuman}</p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <Image src={settings.aboutImageSecondary} alt="" fill className="object-cover" />
        </div>
      </section>
    </>
  );
}
