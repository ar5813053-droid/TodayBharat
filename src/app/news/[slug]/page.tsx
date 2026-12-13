import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticleBySlug } from "@/lib/data/articles";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Article" };
  return {
    title: article.seo_title || article.title,
    description: article.seo_description || article.excerpt || undefined,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      {article.categories ? (
        <Link
          href={`/category/${article.categories.slug}`}
          className="text-xs font-semibold uppercase tracking-wide text-[var(--color-primary)]"
        >
          {article.categories.name}
        </Link>
      ) : null}
      <h1 className="mt-2 text-3xl font-bold leading-tight text-[var(--color-black)] md:text-4xl">
        {article.title}
      </h1>
      <p className="mt-3 text-sm text-[var(--color-grey-500)]">
        {article.profiles?.full_name ? `${article.profiles.full_name} · ` : ""}
        {article.published_at ? formatDate(article.published_at) : ""}
        {article.reading_time_minutes
          ? ` · ${article.reading_time_minutes} min read`
          : ""}
      </p>
      {article.featured_image_url ? (
        <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden bg-[var(--color-grey-100)]">
          <Image
            src={article.featured_image_url}
            alt={article.featured_image_alt || article.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>
      ) : null}
      {article.excerpt ? (
        <p className="mt-6 text-lg text-[var(--color-grey-700)]">{article.excerpt}</p>
      ) : null}
      {article.body ? (
        <div className="prose mt-6 max-w-none whitespace-pre-wrap text-[var(--color-grey-800)] leading-relaxed">
          {article.body}
        </div>
      ) : null}
    </article>
  );
}
