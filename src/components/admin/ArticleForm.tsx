"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { slugify, estimateReadingTime } from "@/lib/utils";
import type { ArticleStatus, UserRole } from "@/types/database";
import { canPublish } from "@/lib/auth/roles";

type CategoryOption = { id: string; name: string; slug: string };

type ArticleFormProps = {
  mode: "create" | "edit";
  articleId?: string;
  role: UserRole;
  authorId: string;
  categories: CategoryOption[];
  initial?: {
    title: string;
    slug: string;
    excerpt: string;
    body: string;
    status: ArticleStatus;
    category_id: string | null;
    featured_image_url: string;
    featured_image_alt: string;
    seo_title: string;
    seo_description: string;
    is_featured: boolean;
    is_trending: boolean;
  };
};

export function ArticleForm({
  mode,
  articleId,
  role,
  authorId,
  categories,
  initial,
}: ArticleFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [body, setBody] = useState(initial?.body ?? "");
  const [status, setStatus] = useState<ArticleStatus>(initial?.status ?? "draft");
  const [categoryId, setCategoryId] = useState(initial?.category_id ?? "");
  const [imageUrl, setImageUrl] = useState(initial?.featured_image_url ?? "");
  const [imageAlt, setImageAlt] = useState(initial?.featured_image_alt ?? "");
  const [seoTitle, setSeoTitle] = useState(initial?.seo_title ?? "");
  const [seoDescription, setSeoDescription] = useState(
    initial?.seo_description ?? ""
  );
  const [isFeatured, setIsFeatured] = useState(initial?.is_featured ?? false);
  const [isTrending, setIsTrending] = useState(initial?.is_trending ?? false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const publisher = canPublish(role);

  const statusOptions = useMemo(() => {
    if (publisher) return ["draft", "review", "published", "archived"] as const;
    return ["draft", "review"] as const;
  }, [publisher]);

  function onTitleBlur() {
    if (!slug && title) setSlug(slugify(title));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!isSupabaseConfigured()) {
      setError("Supabase is not configured.");
      return;
    }
    if (!title.trim() || !slug.trim()) {
      setError("Title and slug are required.");
      return;
    }
    if (!publisher && (status === "published" || status === "archived")) {
      setError("Reporters cannot publish or archive articles.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const payload = {
        title: title.trim(),
        slug: slugify(slug),
        excerpt: excerpt.trim() || null,
        body: body.trim() || null,
        status,
        category_id: categoryId || null,
        featured_image_url: imageUrl.trim() || null,
        featured_image_alt: imageAlt.trim() || null,
        seo_title: seoTitle.trim() || null,
        seo_description: seoDescription.trim() || null,
        is_featured: publisher ? isFeatured : false,
        is_trending: publisher ? isTrending : false,
        reading_time_minutes: estimateReadingTime(body || excerpt || title),
        published_at:
          status === "published"
            ? initial?.status === "published"
              ? undefined
              : new Date().toISOString()
            : null,
        author_id: authorId,
      };

      if (mode === "create") {
        const { error: insertError } = await supabase.from("articles").insert({
          ...payload,
          published_at: status === "published" ? new Date().toISOString() : null,
        });
        if (insertError) throw insertError;
      } else if (articleId) {
        const updatePayload = { ...payload };
        if (updatePayload.published_at === undefined) {
          delete (updatePayload as { published_at?: string | null }).published_at;
        }
        const { error: updateError } = await supabase
          .from("articles")
          .update(updatePayload)
          .eq("id", articleId);
        if (updateError) throw updateError;
      }

      router.push("/admin/news");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-3xl space-y-5">
      {error ? (
        <p className="rounded bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      ) : null}

      <div>
        <label className="mb-1 block text-sm font-medium">Title</label>
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={onTitleBlur}
          className="w-full border border-[var(--color-grey-300)] px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Slug</label>
        <input
          required
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          className="w-full border border-[var(--color-grey-300)] px-3 py-2 font-mono text-sm"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Summary</label>
        <textarea
          rows={3}
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          className="w-full border border-[var(--color-grey-300)] px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Body</label>
        <textarea
          rows={14}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="w-full border border-[var(--color-grey-300)] px-3 py-2 font-mono text-sm"
          placeholder="Write article content (Markdown or plain text supported in Phase 2)"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">Category</label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full border border-[var(--color-grey-300)] px-3 py-2 text-sm"
          >
            <option value="">— Select —</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as ArticleStatus)}
            className="w-full border border-[var(--color-grey-300)] px-3 py-2 text-sm"
          >
            {statusOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">Featured image URL</label>
          <input
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full border border-[var(--color-grey-300)] px-3 py-2 text-sm"
            placeholder="https://… or path from media library"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Image alt text</label>
          <input
            value={imageAlt}
            onChange={(e) => setImageAlt(e.target.value)}
            className="w-full border border-[var(--color-grey-300)] px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">SEO title</label>
          <input
            value={seoTitle}
            onChange={(e) => setSeoTitle(e.target.value)}
            className="w-full border border-[var(--color-grey-300)] px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">SEO description</label>
          <input
            value={seoDescription}
            onChange={(e) => setSeoDescription(e.target.value)}
            className="w-full border border-[var(--color-grey-300)] px-3 py-2 text-sm"
          />
        </div>
      </div>

      {publisher ? (
        <div className="flex gap-6 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
            />
            Featured
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={isTrending}
              onChange={(e) => setIsTrending(e.target.checked)}
            />
            Trending
          </label>
        </div>
      ) : null}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
        >
          {loading ? "Saving…" : mode === "create" ? "Create article" : "Save changes"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/news")}
          className="border border-[var(--color-grey-300)] bg-white px-5 py-2.5 text-sm"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
