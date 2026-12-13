import type { Metadata } from "next";
import { NewsCard } from "@/components/news/NewsCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EmptyState } from "@/components/ui/EmptyState";
import { getPublishedArticles } from "@/lib/data/articles";

export const metadata: Metadata = { title: "Latest News" };

export default async function LatestNewsPage() {
  const articles = await getPublishedArticles(24);
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <SectionHeading title="Latest News" />
      {articles.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <NewsCard key={a.id} article={a} />
          ))}
        </div>
      ) : (
        <EmptyState />
      )}
    </div>
  );
}
