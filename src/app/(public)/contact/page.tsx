import { cms } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { ContactForm } from "@/components/site/contact-form";
import { StrategyDots } from "@/components/strategy-dots";

export const metadata = pageMeta({
  title: "Contact — Chinna Gudapati",
  path: "/contact",
  description: "Get in touch with Chinna Gudapati.",
});

export default async function ContactPage() {
  const settings = await cms.getSettings();
  return (
    <section className="editorial-wrap grid gap-12 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-24">
      <div>
        <StrategyDots />
        <h1 className="mt-5 max-w-[12ch] text-4xl font-bold tracking-[-0.045em] sm:text-5xl">
          {settings.contactHeadline}
        </h1>
        <p className="mt-5 max-w-md text-lg leading-8 text-muted-ink">{settings.contactIntro}</p>
      </div>
      <ContactForm />
    </section>
  );
}
