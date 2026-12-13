import Image from "next/image";
import Link from "next/link";
import type { NewsArticle } from "@/types";
import { articleHref, formatRelativeTime } from "@/lib/utils";

interface NewsCardProps {
  article: NewsArticle;
  variant?: "default" | "horizontal" | "compact" | "featured";
  priority?: boolean;
}

export function NewsCard({
  article,
  variant = "default",
  priority = false,
}: NewsCardProps) {
  const href = articleHref(article);

  if (variant === "featured") {
    return (
      <article className="group relative overflow-hidden bg-[var(--color-black)]">
        <Link href={href} className="block">
          <div className="relative aspect-[16/9] w-full md:aspect-[21/9]">
            <Image
              src={article.imageUrl}
              alt={article.imageAlt}
              fill
              priority={priority}
              className="object-cover opacity-90 transition-opacity group-hover:opacity-100"
              sizes="(max-width: 768px) 100vw, 1200px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8">
              <span className="mb-2 inline-block bg-[var(--color-primary)] px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-white">
                {article.categoryLabel}
              </span>
              <h2 className="mb-2 max-w-3xl text-xl font-bold leading-tight text-white md:text-3xl lg:text-4xl">
                {article.title}
              </h2>
              <p className="mb-3 max-w-2xl text-sm text-white/80 line-clamp-2 md:text-base">
                {article.excerpt}
              </p>
              <time
                dateTime={article.publishedAt}
                className="text-xs text-white/60"
              >
                {formatRelativeTime(article.publishedAt)}
              </time>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  if (variant === "horizontal") {
    return (
      <article className="group flex gap-3 border-b border-[var(--color-grey-200)] py-3 last:border-0">
        <Link href={href} className="relative h-20 w-28 shrink-0 overflow-hidden sm:h-24 sm:w-36">
          <Image
            src={article.imageUrl}
            alt={article.imageAlt}
            fill
            className="news-card-image object-cover"
            sizes="144px"
          />
        </Link>
        <div className="min-w-0 flex-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-primary)]">
            {article.categoryLabel}
          </span>
          <h3 className="mt-0.5 text-sm font-semibold leading-snug text-[var(--color-black)] transition-colors group-hover:text-[var(--color-primary)] sm:text-base">
            <Link href={href}>{article.title}</Link>
          </h3>
          <time
            dateTime={article.publishedAt}
            className="mt-1 block text-xs text-[var(--color-grey-500)]"
          >
            {formatRelativeTime(article.publishedAt)}
          </time>
        </div>
      </article>
    );
  }

  if (variant === "compact") {
    return (
      <article className="group border-b border-[var(--color-grey-200)] py-2.5 last:border-0">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-primary)]">
          {article.categoryLabel}
        </span>
        <h3 className="mt-0.5 text-sm font-semibold leading-snug text-[var(--color-black)] transition-colors group-hover:text-[var(--color-primary)]">
          <Link href={href}>{article.title}</Link>
        </h3>
        <time
          dateTime={article.publishedAt}
          className="mt-1 block text-xs text-[var(--color-grey-500)]"
        >
          {formatRelativeTime(article.publishedAt)}
        </time>
      </article>
    );
  }

  // default grid card
  return (
    <article className="group flex flex-col">
      <Link
        href={href}
        className="relative mb-3 aspect-[16/10] w-full overflow-hidden bg-[var(--color-grey-100)]"
      >
        <Image
          src={article.imageUrl}
          alt={article.imageAlt}
          fill
          priority={priority}
          className="news-card-image object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </Link>
      <span className="mb-1 text-xs font-semibold uppercase tracking-wide text-[var(--color-primary)]">
        {article.categoryLabel}
      </span>
      <h3 className="mb-1.5 text-base font-bold leading-snug text-[var(--color-black)] transition-colors group-hover:text-[var(--color-primary)] md:text-lg">
        <Link href={href}>{article.title}</Link>
      </h3>
      <p className="mb-2 line-clamp-2 text-sm text-[var(--color-grey-600)]">
        {article.excerpt}
      </p>
      <time
        dateTime={article.publishedAt}
        className="mt-auto text-xs text-[var(--color-grey-500)]"
      >
        {formatRelativeTime(article.publishedAt)}
        {article.readingTimeMinutes
          ? ` · ${article.readingTimeMinutes} min read`
          : null}
      </time>
    </article>
  );
}
