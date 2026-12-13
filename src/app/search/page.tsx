import type { Metadata } from "next";
import { NewsCard } from "@/components/news/NewsCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { searchArticles } from "@/lib/data/articles";

export const metadata: Metadata = { title: "Search" };

type Props = { searchParams: Promise<{ q?: string }> };

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";
  const results = query ? await searchArticles(query, 24) : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-2xl font-bold">Search</h1>
      <form action="/search" method="get" className="mt-4 flex max-w-xl gap-2">
        <input
          name="q"
          defaultValue={query}
          placeholder="Search published news…"
          className="flex-1 border border-[var(--color-grey-300)] px-3 py-2 text-sm"
        />
        <button
          type="submit"
          className="bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white"
        >
          Search
        </button>
      </form>
      <div className="mt-8">
        {!query ? (
          <EmptyState title="Enter a search term" description="Find published articles by title or summary." />
        ) : results.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((a) => (
              <NewsCard key={a.id} article={a} />
            ))}
          </div>
        ) : (
          <EmptyState title="No results" description={`Nothing matched “${query}”.`} />
        )}
      </div>
    </div>
  );
}
