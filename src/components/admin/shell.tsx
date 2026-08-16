"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/thoughts", label: "Thoughts" },
  { href: "/admin/ventures", label: "Ventures" },
  { href: "/admin/timeline", label: "Timeline" },
  { href: "/admin/newsletter", label: "Newsletter" },
  { href: "/admin/subscribers", label: "Subscribers" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/speaking", label: "Speaking" },
  { href: "/admin/media", label: "Media" },
  { href: "/admin/settings", label: "Site Settings" },
];

export function AdminShell({ email, children }: { email: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#fbf7f2] md:grid md:grid-cols-[230px_1fr]">
      <aside className="border-b border-border bg-white p-5 md:border-b-0 md:border-r">
        <p className="text-[11px] font-semibold tracking-[0.2em]">STUDIO</p>
        <p className="mt-1 truncate text-xs text-muted-ink">{email}</p>
        <nav className="mt-6 flex gap-2 overflow-x-auto md:flex-col md:gap-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "whitespace-nowrap rounded-full px-3 py-2 text-sm",
                pathname === item.href ? "bg-ink text-white" : "hover:bg-soft"
              )}
            >
              {item.label}
            </Link>
          ))}
          <button onClick={logout} className="rounded-full px-3 py-2 text-left text-sm text-muted-ink hover:bg-soft">
            Logout
          </button>
        </nav>
      </aside>
      <div className="p-5 md:p-10">{children}</div>
    </div>
  );
}
