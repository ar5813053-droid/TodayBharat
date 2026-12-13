import { createClient } from "@/lib/supabase/server";
import type { ArticleWithRelations, BreakingNews, Category, PhotoGallery, Video } from "@/types/database";
import type { NewsArticle } from "@/types";

function mapArticle(row: ArticleWithRelations): NewsArticle {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    excerpt: row.excerpt ?? "",
    category: (row.categories?.slug as NewsArticle["category"]) ?? "india",
    categoryLabel: row.categories?.name ?? "News",
    imageUrl:
      row.featured_image_url ||
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=80",
    imageAlt: row.featured_image_alt || row.title,
    publishedAt: row.published_at || row.created_at,
    author: row.profiles
      ? { id: row.profiles.id, name: row.profiles.full_name || "Staff" }
      : undefined,
    isFeatured: row.is_featured,
    readingTimeMinutes: row.reading_time_minutes ?? undefined,
  };
}

const ARTICLE_SELECT = `
  *,
  categories ( id, name, slug ),
  profiles ( id, full_name, avatar_url )
`;

export async function getPublishedArticles(limit = 20): Promise<NewsArticle[]> {
  const supabase = await createClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("articles")
    .select(ARTICLE_SELECT)
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(limit);

  if (error || !data) return [];
  return (data as unknown as ArticleWithRelations[]).map(mapArticle);
}

export async function getFeaturedArticle(): Promise<NewsArticle | null> {
  const supabase = await createClient();
  if (!supabase) return null;

  const { data } = await supabase
    .from("articles")
    .select(ARTICLE_SELECT)
    .eq("status", "published")
    .eq("is_featured", true)
    .order("published_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (data) return mapArticle(data as unknown as ArticleWithRelations);

  const list = await getPublishedArticles(1);
  return list[0] ?? null;
}

export async function getArticlesByCategory(
  slug: string,
  limit = 20
): Promise<NewsArticle[]> {
  const supabase = await createClient();
  if (!supabase) return [];

  const { data: category } = await supabase
    .from("categories")
    .select("id, name, slug")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (!category) return [];
  const cat = category as { id: string };

  const { data, error } = await supabase
    .from("articles")
    .select(ARTICLE_SELECT)
    .eq("status", "published")
    .eq("category_id", cat.id)
    .order("published_at", { ascending: false })
    .limit(limit);

  if (error || !data) return [];
  return (data as unknown as ArticleWithRelations[]).map(mapArticle);
}

export async function getTrendingArticles(limit = 10): Promise<NewsArticle[]> {
  const supabase = await createClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("articles")
    .select(ARTICLE_SELECT)
    .eq("status", "published")
    .eq("is_trending", true)
    .order("published_at", { ascending: false })
    .limit(limit);

  if (error || !data) return [];
  return (data as unknown as ArticleWithRelations[]).map(mapArticle);
}

export async function getArticleBySlug(slug: string) {
  const supabase = await createClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("articles")
    .select(ARTICLE_SELECT)
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error || !data) return null;
  return data as unknown as ArticleWithRelations;
}

export async function searchArticles(query: string, limit = 20): Promise<NewsArticle[]> {
  const supabase = await createClient();
  if (!supabase || !query.trim()) return [];

  const q = query.trim().replace(/%/g, "");
  const { data, error } = await supabase
    .from("articles")
    .select(ARTICLE_SELECT)
    .eq("status", "published")
    .or(`title.ilike.%${q}%,excerpt.ilike.%${q}%`)
    .order("published_at", { ascending: false })
    .limit(limit);

  if (error || !data) return [];
  return (data as unknown as ArticleWithRelations[]).map(mapArticle);
}

export async function getBreakingNews(): Promise<BreakingNews[]> {
  const supabase = await createClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("breaking_news")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .limit(10);

  return (data as BreakingNews[] | null) ?? [];
}

export async function getPublishedVideos(limit = 12): Promise<Video[]> {
  const supabase = await createClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("videos")
    .select("*")
    .eq("is_published", true)
    .order("published_at", { ascending: false })
    .limit(limit);

  return (data as Video[] | null) ?? [];
}

export async function getPublishedGalleries(limit = 12): Promise<PhotoGallery[]> {
  const supabase = await createClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("photo_galleries")
    .select("*")
    .eq("is_published", true)
    .order("published_at", { ascending: false })
    .limit(limit);

  return (data as PhotoGallery[] | null) ?? [];
}

export async function getActiveCategories(): Promise<Category[]> {
  const supabase = await createClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("categories")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  return (data as Category[] | null) ?? [];
}
