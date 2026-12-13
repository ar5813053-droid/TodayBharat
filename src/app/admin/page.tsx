import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getSessionUser } from "@/lib/auth/session";

export default async function AdminDashboardPage() {
  const session = await getSessionUser();
  const supabase = await createClient();

  let counts = {
    published: 0,
    draft: 0,
    review: 0,
    messages: 0,
  };

  if (supabase) {
    const [pub, draft, review, messages] = await Promise.all([
      supabase
        .from("articles")
        .select("id", { count: "exact", head: true })
        .eq("status", "published"),
      supabase
        .from("articles")
        .select("id", { count: "exact", head: true })
        .eq("status", "draft"),
      supabase
        .from("articles")
        .select("id", { count: "exact", head: true })
        .eq("status", "review"),
      supabase
        .from("contact_messages")
        .select("id", { count: "exact", head: true })
        .eq("status", "new"),
    ]);
    counts = {
      published: pub.count ?? 0,
      draft: draft.count ?? 0,
      review: review.count ?? 0,
      messages: messages.count ?? 0,
    };
  }

  const cards = [
    { label: "Published", value: counts.published, href: "/admin/news?status=published" },
    { label: "Drafts", value: counts.draft, href: "/admin/news?status=draft" },
    { label: "In review", value: counts.review, href: "/admin/news?status=review" },
    { label: "New messages", value: counts.messages, href: "/admin/messages" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-[var(--color-black)]">Dashboard</h1>
      <p className="mt-1 text-sm text-[var(--color-grey-600)]">
        Welcome{session?.profile?.full_name ? `, ${session.profile.full_name}` : ""}.
        Role: <span className="font-medium">{session?.role?.replace("_", " ")}</span>
      </p>
      {!supabase ? (
        <p className="mt-4 rounded border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Supabase environment variables are not set. Connect{" "}
          <code className="text-xs">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
          <code className="text-xs">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to load live data.
        </p>
      ) : null}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="rounded border border-[var(--color-grey-200)] bg-white p-4 shadow-sm transition hover:border-[var(--color-primary)]"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-grey-500)]">
              {c.label}
            </p>
            <p className="mt-2 text-3xl font-bold">{c.value}</p>
          </Link>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/admin/news/new"
          className="bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--color-primary-dark)]"
        >
          New article
        </Link>
        <Link
          href="/admin/media"
          className="border border-[var(--color-grey-300)] bg-white px-4 py-2 text-sm font-semibold hover:bg-[var(--color-grey-50)]"
        >
          Media library
        </Link>
      </div>
    </div>
  );
}
