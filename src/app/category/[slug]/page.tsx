import type { Metadata } from "next";
import { NewsCard } from "@/components/news/NewsCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EmptyState } from "@/components/ui/EmptyState";
import { getArticlesByCategory, getActiveCategories } from "@/lib/data/articles";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const categories = await getActiveCategories();
  const category = categories.find((c) => c.slug === slug);
  return { title: category?.name ?? slug };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const categories = await getActiveCategories();
  const category = categories.find((c) => c.slug === slug);
  const articles = await getArticlesByCategory(slug, 24);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <SectionHeading title={category?.name ?? slug} />
      {articles.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <NewsCard key={a.id} article={a} />
          ))}
        </div>
      ) : (
        <EmptyState title={`No stories in ${category?.name ?? slug} yet`} />
      )}
    </div>
  );
}
