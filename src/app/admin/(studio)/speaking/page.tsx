import { cms } from "@/lib/cms";
import { SpeakingAdmin } from "@/components/admin/speaking-admin";

export default async function SpeakingAdminPage() {
  return <SpeakingAdmin events={await cms.listSpeaking()} />;
}
