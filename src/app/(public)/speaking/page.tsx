import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { cms } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { StrategyDots } from "@/components/strategy-dots";

export const metadata = pageMeta({
  title: "Speaking — Chinna Gudapati",
  path: "/speaking",
  description: "Open to the right conversation about building, operations, and practical strategy.",
});

export default async function SpeakingPage() {
  const [settings, events] = await Promise.all([cms.getSettings(), cms.listSpeaking()]);
  return (
    <section className="editorial-wrap py-16 lg:py-24">
      <StrategyDots />
      <h1 className="mt-5 max-w-[16ch] text-4xl font-bold tracking-[-0.045em] sm:text-6xl">
        {settings.speakingHeadline}
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-8 text-muted-ink">{settings.speakingIntro}</p>
      <div className="mt-10 flex flex-wrap gap-2">
        {settings.speakingTopics.map((t) => (
          <span key={t} className="rounded-full bg-soft px-4 py-2 text-sm font-medium">
            {t}
          </span>
        ))}
      </div>
      <Link
        href="/contact"
        className="mt-10 inline-flex h-12 items-center rounded-full bg-brand-deep px-6 text-sm font-semibold text-white"
      >
        Invite Chinna to speak →
      </Link>
      <div className="mt-16 grid gap-6">
        {events.length === 0 ? (
          <p className="text-muted-ink">Upcoming conversations will appear here.</p>
        ) : (
          events.map((e) => (
            <article key={e.id} className="grid overflow-hidden rounded-[1.6rem] border border-border md:grid-cols-[220px_1fr]">
              {e.imageUrl && (
                <div className="relative min-h-[160px]">
                  <Image src={e.imageUrl} alt="" fill className="object-cover" />
                </div>
              )}
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-ink">{e.topic}</p>
                <h2 className="mt-1 text-xl font-semibold">{e.eventName}</h2>
                <p className="mt-2 text-sm text-muted-ink">
                  {e.date ? format(new Date(e.date), "MMMM d, yyyy") : ""} {e.location && `· ${e.location}`}
                </p>
                <div className="mt-4 flex gap-4 text-sm font-semibold text-brand-deep">
                  {e.recordingLink && <a href={e.recordingLink}>Recording</a>}
                  {e.presentationLink && <a href={e.presentationLink}>Presentation</a>}
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
