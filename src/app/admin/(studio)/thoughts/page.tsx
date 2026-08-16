import Link from "next/link";
import { format } from "date-fns";
import { cms } from "@/lib/cms";

export default async function ThoughtsAdminPage() {
  const thoughts = await cms.listThoughts();
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold tracking-tight">Thoughts</h1>
        <Link href="/admin/thoughts/new" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white">
          New thought
        </Link>
      </div>
      <div className="mt-8 divide-y rounded-2xl bg-white">
        {thoughts.map((t) => (
          <Link key={t.id} href={`/admin/thoughts/${t.id}`} className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-soft">
            <div>
              <p className="font-medium">{t.title}</p>
              <p className="text-xs text-muted-ink">
                {t.status} {t.publishedAt ? `· ${format(new Date(t.publishedAt), "MMM d, yyyy")}` : ""}
              </p>
            </div>
            <span className="text-sm text-muted-ink">Edit</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
