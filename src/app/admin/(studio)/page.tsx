import { cms, getPublishedThoughts } from "@/lib/cms";
import { listSubscribers } from "@/lib/subscribers";
import { listVisitorMessages } from "@/lib/messages";
import { listNewsletters } from "@/lib/newsletters";
import Link from "next/link";
import { format } from "date-fns";

export default async function DashboardPage() {
  const [thoughts, ventures, subscribers, messages, newsletters, activity] = await Promise.all([
    cms.listThoughts(),
    cms.listVentures(),
    listSubscribers(),
    listVisitorMessages(),
    listNewsletters(),
    cms.listActivity(),
  ]);
  const published = thoughts.filter((t) => t.status === "published").length;
  const drafts = thoughts.filter((t) => t.status === "draft").length;
  const latest = (await getPublishedThoughts())[0];

  const stats = [
    { label: "Total thoughts", value: thoughts.length },
    { label: "Published", value: published },
    { label: "Drafts", value: drafts },
    { label: "Subscribers", value: subscribers.filter((s) => s.status === "active").length },
    { label: "Messages", value: messages.length },
    { label: "Ventures", value: ventures.length },
    { label: "Newsletters", value: newsletters.length },
  ];

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
      <p className="mt-1 text-sm text-muted-ink">A quiet view of the studio.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-white p-5">
            <p className="text-xs uppercase tracking-wider text-muted-ink">{s.label}</p>
            <p className="mt-2 text-3xl font-semibold">{s.value}</p>
          </div>
        ))}
      </div>
      {latest && (
        <div className="mt-8 rounded-2xl bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-orange">Today&apos;s thought on the site</p>
          <p className="mt-2 text-lg font-semibold">{latest.title}</p>
          <Link className="mt-3 inline-block text-sm font-medium text-brand-deep" href="/admin/thoughts">
            Write the next one →
          </Link>
        </div>
      )}
      <div className="mt-8 rounded-2xl bg-white p-6">
        <p className="font-semibold">Recent activity</p>
        <ul className="mt-4 space-y-3 text-sm">
          {activity.slice(0, 8).map((a) => (
            <li key={a.id} className="flex justify-between gap-4 text-muted-ink">
              <span>{a.label}</span>
              <span>{format(new Date(a.createdAt), "MMM d")}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
