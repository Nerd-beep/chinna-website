import { cms } from "@/lib/cms";
import { SettingsForm } from "@/components/admin/settings-form";

export default async function SettingsPage() {
  return <SettingsForm settings={await cms.getSettings()} />;
}
