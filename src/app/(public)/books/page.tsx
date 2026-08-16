import { pageMeta } from "@/lib/seo";
import { StrategyDots } from "@/components/strategy-dots";

export const metadata = pageMeta({ title: "Books — Chinna Gudapati", path: "/books" });

export default function BooksPage() {
  return (
    <section className="editorial-wrap py-20">
      <StrategyDots />
      <h1 className="mt-5 text-4xl font-bold tracking-[-0.045em] sm:text-5xl">Books</h1>
      <p className="mt-5 max-w-xl text-lg text-muted-ink">
        Recommendations and notes will live here. This page is ready to be filled from the studio when there is something worth sharing.
      </p>
    </section>
  );
}
