import { cms } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { StrategyDots } from "@/components/strategy-dots";

export const metadata = pageMeta({
  title: "Newsletter — Chinna Gudapati",
  path: "/newsletter",
});

export default async function NewsletterPage() {
  const settings = await cms.getSettings();
  return (
    <section className="editorial-wrap max-w-2xl py-20">
      <StrategyDots />
      <h1 className="mt-5 text-4xl font-bold tracking-[-0.045em] sm:text-5xl">{settings.newsletterHeadline}</h1>
      <p className="mt-5 text-lg leading-8 text-muted-ink">{settings.newsletterIntro}</p>
      <div className="mt-8">
        <NewsletterForm />
      </div>
    </section>
  );
}
