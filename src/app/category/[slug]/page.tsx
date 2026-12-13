import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES } from "@/data/placeholder";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  return {
    title: category?.name ?? "Category",
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-[var(--color-black)]">
        {category?.name ?? "Category"}
      </h1>
      <p className="mt-3 text-[var(--color-grey-600)]">
        Category pages will list live articles from Supabase in a later phase.
        Navigation and routing are in place for Phase 1.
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
