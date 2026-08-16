import { cms } from "@/lib/cms";
import { MediaLibrary } from "@/components/admin/media-library";

export default async function MediaAdminPage() {
  return <MediaLibrary assets={await cms.listMedia()} />;
}
