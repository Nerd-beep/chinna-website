import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import type { SiteSettings } from "@/lib/types";

export function PublicShell({
  children,
  settings,
}: {
  children: React.ReactNode;
  settings: SiteSettings;
}) {
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
    </>
  );
}
