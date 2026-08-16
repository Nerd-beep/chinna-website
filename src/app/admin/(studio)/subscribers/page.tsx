import { listSubscribers } from "@/lib/subscribers";

export default async function SubscribersPage() {
  const subscribers = await listSubscribers();
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold tracking-tight">Subscribers</h1>
        <a className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white" href="/api/admin/subscribers/export">
          Export CSV
        </a>
      </div>
      <div className="mt-8 divide-y rounded-2xl bg-white">
        {subscribers.length === 0 && <p className="p-5 text-sm text-muted-ink">No subscribers yet.</p>}
        {subscribers.map((s) => (
          <div key={s.id} className="flex justify-between px-5 py-3 text-sm">
            <span>{s.email}</span>
            <span className="text-muted-ink">{s.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
