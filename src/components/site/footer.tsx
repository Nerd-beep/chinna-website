import Link from "next/link";
import { StrategyDots } from "@/components/strategy-dots";
import type { SiteSettings } from "@/lib/types";

export function Footer({ settings }: { settings: SiteSettings }) {
  const social = [
    settings.linkedinUrl ? { label: "LinkedIn", url: settings.linkedinUrl } : null,
    ...(settings.socialLinks ?? []),
  ].filter(Boolean) as { label: string; url: string }[];

  return (
    <footer className="mt-auto border-t border-border bg-soft">
      <div className="editorial-wrap grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-[13px] font-semibold tracking-[0.18em]">CHINNA GUDAPATI</p>
          <p className="mt-4 max-w-sm text-[15px] leading-7 text-muted-ink">{settings.footerLine}</p>
          <div className="mt-6">
            <StrategyDots />
          </div>
        </div>
        <div className="flex flex-col gap-2.5 text-[15px]">
          <Link className="nav-underline w-fit" href="/about">About</Link>
          <Link className="nav-underline w-fit" href="/ventures">Ventures</Link>
          <Link className="nav-underline w-fit" href="/thoughts">Thoughts</Link>
          <Link className="nav-underline w-fit" href="/speaking">Speaking</Link>
          <Link className="nav-underline w-fit" href="/contact">Contact</Link>
        </div>
        <div className="flex flex-col gap-2.5 text-[15px]">
          {social.length === 0 ? (
            <p className="text-muted-ink">Social links can be added in site settings.</p>
          ) : (
            social.map((s) => (
              <a key={s.url} className="nav-underline w-fit" href={s.url} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))
          )}
        </div>
      </div>
      <div className="editorial-wrap border-t border-border py-6 text-sm text-muted-ink">
        © {new Date().getFullYear()} Chinna Gudapati
      </div>
    </footer>
  );
}
