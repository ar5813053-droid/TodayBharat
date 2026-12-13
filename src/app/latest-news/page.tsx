import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Latest News",
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl font-bold capitalize text-[var(--color-black)]">
        latest news
      </h1>
      <p className="mt-3 text-[var(--color-grey-600)]">
        This section is planned for a later phase. The homepage foundation is
        complete; category and secondary pages will be fully implemented next.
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
