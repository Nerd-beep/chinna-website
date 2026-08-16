"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/about", label: "About" },
  { href: "/ventures", label: "Ventures" },
  { href: "/thoughts", label: "Thoughts" },
  { href: "/speaking", label: "Speaking" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-transparent bg-white/80 backdrop-blur-md">
      <div className="editorial-wrap flex h-[4.25rem] items-center justify-between">
        <Link href="/" className="font-semibold tracking-[0.18em] text-[13px] text-ink">
          <span className="hidden sm:inline">CHINNA GUDAPATI</span>
          <span className="sm:hidden">CHINNA</span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "nav-underline text-[14px] text-muted-ink transition-colors hover:text-ink",
                pathname === l.href && "text-ink"
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 rounded-full bg-brand-deep px-4 py-2 text-[13px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-blue"
          >
            Let&apos;s Talk <ArrowUpRight className="size-3.5" />
          </Link>
          <button
            className="rounded-full p-2 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-border bg-white px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-lg font-medium"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
