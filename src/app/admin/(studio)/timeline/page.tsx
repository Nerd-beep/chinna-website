import { cms } from "@/lib/cms";
import { TimelineAdmin } from "@/components/admin/timeline-admin";

export default async function TimelinePage() {
  const [events, ventures] = await Promise.all([cms.listTimeline(), cms.listVentures()]);
  return <TimelineAdmin events={events} ventures={ventures} />;
}
