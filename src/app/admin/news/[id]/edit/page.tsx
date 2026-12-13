import { notFound, redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import { ArticleForm } from "@/components/admin/ArticleForm";
import { canEditAnyArticle } from "@/lib/auth/roles";
import type { Article, ArticleStatus } from "@/types/database";

type Props = { params: Promise<{ id: string }> };

export default async function EditArticlePage({ params }: Props) {
  const { id } = await params;
  const session = await getSessionUser();
  if (!session?.role) redirect("/login");

  const supabase = await createClient();
  if (!supabase) {
    return (
      <p className="text-sm text-[var(--color-grey-600)]">
        Supabase is not configured.
      </p>
    );
  }

  const { data } = await supabase
    .from("articles")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  const article = data as Article | null;
  if (!article) notFound();

  if (
    !canEditAnyArticle(session.role) &&
    article.author_id !== session.id
  ) {
    redirect("/admin/news");
  }

  const { data: categoriesData } = await supabase
    .from("categories")
    .select("id, name, slug")
    .eq("is_active", true)
    .order("sort_order");

  const categories = (categoriesData as { id: string; name: string; slug: string }[] | null) ?? [];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Edit article</h1>
      <ArticleForm
        mode="edit"
        articleId={article.id}
        role={session.role}
        authorId={session.id}
        categories={categories}
        initial={{
          title: article.title,
          slug: article.slug,
          excerpt: article.excerpt ?? "",
          body: article.body ?? "",
          status: article.status as ArticleStatus,
          category_id: article.category_id,
          featured_image_url: article.featured_image_url ?? "",
          featured_image_alt: article.featured_image_alt ?? "",
          seo_title: article.seo_title ?? "",
          seo_description: article.seo_description ?? "",
          is_featured: article.is_featured,
          is_trending: article.is_trending,
        }}
      />
    </div>
  );
}
