import type { Metadata } from "next";
import Link from "next/link";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: slug.replace(/-/g, " "),
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-primary)]">
        Article
      </p>
      <h1 className="mt-2 text-2xl font-bold capitalize text-[var(--color-black)]">
        {slug.replace(/-/g, " ")}
      </h1>
      <p className="mt-3 text-[var(--color-grey-600)]">
        Full article pages will be implemented when the CMS is connected. This
        is a routing placeholder for Phase 1.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block text-sm font-semibold text-[var(--color-primary)] hover:underline"
      >
        Return to homepage
      </Link>
    </div>
  );
}
