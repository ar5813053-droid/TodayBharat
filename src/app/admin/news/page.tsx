import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getSessionUser } from "@/lib/auth/session";
import { formatRelativeTime } from "@/lib/utils";

type SearchParams = Promise<{ status?: string }>;

type ArticleRow = {
  id: string;
  title: string;
  slug: string;
  status: string;
  updated_at: string;
  author_id: string | null;
};

export default async function AdminNewsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { status } = await searchParams;
  const session = await getSessionUser();
  const supabase = await createClient();

  let articles: ArticleRow[] = [];

  if (supabase) {
    let query = supabase
      .from("articles")
      .select("id, title, slug, status, updated_at, author_id")
      .order("updated_at", { ascending: false })
      .limit(50);

    if (status) query = query.eq("status", status);
    if (session?.role === "reporter") {
      query = query.eq("author_id", session.id);
    }

    const { data } = await query;
    articles = (data as ArticleRow[] | null) ?? [];
  }

  const filters = ["all", "draft", "review", "published", "archived"];

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">News</h1>
        <Link
          href="/admin/news/new"
          className="bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white"
        >
          New article
        </Link>
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        {filters.map((f) => {
          const href = f === "all" ? "/admin/news" : `/admin/news?status=${f}`;
          const active = (f === "all" && !status) || status === f;
          return (
            <Link
              key={f}
              href={href}
              className={`rounded px-3 py-1 text-xs font-semibold uppercase ${
                active
                  ? "bg-[var(--color-primary)] text-white"
                  : "bg-white text-[var(--color-grey-600)] border border-[var(--color-grey-200)]"
              }`}
            >
              {f}
            </Link>
          );
        })}
      </div>
      <div className="overflow-hidden rounded border border-[var(--color-grey-200)] bg-white">
        {articles.length === 0 ? (
          <p className="p-6 text-sm text-[var(--color-grey-500)]">
            No articles found. Create one to get started.
          </p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-[var(--color-grey-50)] text-xs uppercase text-[var(--color-grey-500)]">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Updated</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {articles.map((a) => (
                <tr key={a.id} className="border-b last:border-0">
                  <td className="px-4 py-3 font-medium">{a.title}</td>
                  <td className="px-4 py-3 capitalize">{a.status}</td>
                  <td className="px-4 py-3 text-[var(--color-grey-500)]">
                    {formatRelativeTime(a.updated_at)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/news/${a.id}/edit`}
                      className="text-[var(--color-primary)] hover:underline"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
