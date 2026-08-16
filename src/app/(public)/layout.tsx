import { cms } from "@/lib/cms";
import { PublicShell } from "@/components/site/public-shell";

export const dynamic = "force-dynamic";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const settings = await cms.getSettings();
  return <PublicShell settings={settings}>{children}</PublicShell>;
}
