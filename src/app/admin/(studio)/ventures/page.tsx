import Link from "next/link";
import { cms } from "@/lib/cms";

export default async function VenturesAdmin() {
  const ventures = await cms.listVentures();
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold tracking-tight">Ventures</h1>
        <Link href="/admin/ventures/new" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white">
          New venture
        </Link>
      </div>
      <div className="mt-8 divide-y rounded-2xl bg-white">
        {ventures.map((v) => (
          <Link key={v.id} href={`/admin/ventures/${v.id}`} className="flex justify-between px-5 py-4 hover:bg-soft">
            <span className="font-medium">{v.name}</span>
            <span className="text-sm text-muted-ink">{v.featured ? "Featured" : v.status}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
