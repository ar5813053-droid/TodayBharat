import { NewsCard } from "@/components/news/NewsCard";
import { VideoCard } from "@/components/news/VideoCard";
import { PhotoCard } from "@/components/news/PhotoCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AdSlot } from "@/components/ads/AdSlot";
import { EmptyState } from "@/components/ui/EmptyState";
import {
  getFeaturedArticle,
  getPublishedArticles,
  getTrendingArticles,
  getArticlesByCategory,
  getPublishedVideos,
  getPublishedGalleries,
} from "@/lib/data/articles";
import type { VideoItem, PhotoStory } from "@/types";

export default async function HomePage() {
  const [
    featured,
    latest,
    trending,
    india,
    world,
    politics,
    business,
    technology,
    videos,
    galleries,
  ] = await Promise.all([
    getFeaturedArticle(),
    getPublishedArticles(6),
    getTrendingArticles(5),
    getArticlesByCategory("india", 4),
    getArticlesByCategory("world", 4),
    getArticlesByCategory("politics", 3),
    getArticlesByCategory("business", 2),
    getArticlesByCategory("technology", 2),
    getPublishedVideos(3),
    getPublishedGalleries(3),
  ]);

  const topStories = latest.slice(0, 4);
  const businessTech = [...business, ...technology].slice(0, 4);

  const videoItems: VideoItem[] = videos.map((v) => ({
    id: v.id,
    title: v.title,
    thumbnailUrl:
      v.thumbnail_url ||
      "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=800&q=80",
    duration: v.duration_seconds
      ? `${Math.floor(v.duration_seconds / 60)}:${String(v.duration_seconds % 60).padStart(2, "0")}`
      : "—",
    source: v.source,
    publishedAt: v.published_at || v.created_at,
  }));

  const photoStories: PhotoStory[] = galleries.map((g) => ({
    id: g.id,
    title: g.title,
    imageUrl:
      g.cover_image_url ||
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80",
    imageAlt: g.title,
    photoCount: 0,
    publishedAt: g.published_at || g.created_at,
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <section aria-label="Featured story" className="mb-8">
        {featured ? (
          <NewsCard article={featured} variant="featured" priority />
        ) : (
          <EmptyState
            title="No featured story yet"
            description="The homepage will show live published articles from Supabase when content is available."
          />
        )}
      </section>

      <section className="mb-10 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SectionHeading title="Top Stories" href="/latest-news" />
          {topStories.length ? (
            <div className="grid gap-6 sm:grid-cols-2">
              {topStories.map((article, i) => (
                <NewsCard key={article.id} article={article} priority={i === 0} />
              ))}
            </div>
          ) : (
            <EmptyState />
          )}
        </div>
        <aside>
          <SectionHeading title="Trending" href="/trending" />
          {trending.length ? (
            <div>
              {trending.map((article) => (
                <NewsCard key={article.id} article={article} variant="compact" />
              ))}
            </div>
          ) : (
            <EmptyState title="Nothing trending" />
          )}
          <div className="mt-6">
            <AdSlot placement="homepage-sidebar-1" size="rectangle" />
          </div>
        </aside>
      </section>

      <div className="mb-10">
        <AdSlot placement="homepage-mid-1" size="leaderboard" />
      </div>

      <section className="mb-10">
        <SectionHeading title="Latest News" href="/latest-news" />
        {latest.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <EmptyState />
        )}
      </section>

      <section className="mb-10 grid gap-8 lg:grid-cols-2">
        <div>
          <SectionHeading title="India" href="/category/india" />
          {india.length ? (
            india.map((article) => (
              <NewsCard key={article.id} article={article} variant="horizontal" />
            ))
          ) : (
            <EmptyState title="No India stories yet" />
          )}
        </div>
        <div>
          <SectionHeading title="World" href="/category/world" />
          {world.length ? (
            world.map((article) => (
              <NewsCard key={article.id} article={article} variant="horizontal" />
            ))
          ) : (
            <EmptyState title="No world stories yet" />
          )}
        </div>
      </section>

      <section className="mb-10">
        <SectionHeading title="Politics" href="/category/politics" />
        {politics.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {politics.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <EmptyState title="No politics stories yet" />
        )}
      </section>

      <section className="mb-10">
        <SectionHeading title="Business & Technology" href="/category/business" />
        {businessTech.length ? (
          <div className="grid gap-6 sm:grid-cols-2">
            {businessTech.map((article) => (
              <NewsCard key={article.id} article={article} variant="horizontal" />
            ))}
          </div>
        ) : (
          <EmptyState title="No business or technology stories yet" />
        )}
      </section>

      <div className="mb-10">
        <AdSlot placement="homepage-mid-2" size="banner" />
      </div>

      <section className="mb-10">
        <SectionHeading title="Video News" href="/videos" />
        {videoItems.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {videoItems.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <EmptyState title="No videos published yet" />
        )}
      </section>

      <section className="mb-10">
        <SectionHeading title="Photo Stories" href="/photos" />
        {photoStories.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {photoStories.map((story) => (
              <PhotoCard key={story.id} story={story} />
            ))}
          </div>
        ) : (
          <EmptyState title="No photo stories yet" />
        )}
      </section>
    </div>
  );
}
