import { NewsCard } from "@/components/news/NewsCard";
import { VideoCard } from "@/components/news/VideoCard";
import { PhotoCard } from "@/components/news/PhotoCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AdSlot } from "@/components/ads/AdSlot";
import {
  BUSINESS_TECH_NEWS,
  FEATURED_ARTICLE,
  INDIA_NEWS,
  LATEST_NEWS,
  PHOTO_STORIES,
  POLITICS_NEWS,
  TOP_STORIES,
  TRENDING_NEWS,
  VIDEO_ITEMS,
  WORLD_NEWS,
} from "@/data/placeholder";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      {/* Hero / Featured */}
      <section aria-label="Featured story" className="mb-8">
        <NewsCard article={FEATURED_ARTICLE} variant="featured" priority />
      </section>

      {/* Top Stories + Trending sidebar */}
      <section className="mb-10 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SectionHeading title="Top Stories" href="/latest-news" />
          <div className="grid gap-6 sm:grid-cols-2">
            {TOP_STORIES.map((article, i) => (
              <NewsCard
                key={article.id}
                article={article}
                priority={i === 0}
              />
            ))}
          </div>
        </div>
        <aside>
          <SectionHeading title="Trending" href="/trending" />
          <div className="space-y-0">
            {TRENDING_NEWS.slice(0, 5).map((article) => (
              <NewsCard
                key={article.id}
                article={article}
                variant="compact"
              />
            ))}
          </div>
          <div className="mt-6">
            <AdSlot placement="homepage-sidebar-1" size="rectangle" />
          </div>
        </aside>
      </section>

      {/* Ad band */}
      <div className="mb-10">
        <AdSlot placement="homepage-mid-1" size="leaderboard" />
      </div>

      {/* Latest News */}
      <section className="mb-10">
        <SectionHeading title="Latest News" href="/latest-news" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LATEST_NEWS.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* India + World */}
      <section className="mb-10 grid gap-8 lg:grid-cols-2">
        <div>
          <SectionHeading title="India" href="/category/india" />
          <div>
            {INDIA_NEWS.map((article) => (
              <NewsCard
                key={article.id}
                article={article}
                variant="horizontal"
              />
            ))}
          </div>
        </div>
        <div>
          <SectionHeading title="World" href="/category/world" />
          <div>
            {WORLD_NEWS.map((article) => (
              <NewsCard
                key={article.id}
                article={article}
                variant="horizontal"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Politics */}
      <section className="mb-10">
        <SectionHeading title="Politics" href="/category/politics" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {POLITICS_NEWS.slice(0, 3).map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* Business & Technology */}
      <section className="mb-10">
        <SectionHeading title="Business & Technology" href="/category/business" />
        <div className="grid gap-6 sm:grid-cols-2">
          {BUSINESS_TECH_NEWS.map((article) => (
            <NewsCard
              key={article.id}
              article={article}
              variant="horizontal"
            />
          ))}
        </div>
      </section>

      {/* Ad band */}
      <div className="mb-10">
        <AdSlot placement="homepage-mid-2" size="banner" />
      </div>

      {/* Video News */}
      <section className="mb-10">
        <SectionHeading title="Video News" href="/videos" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VIDEO_ITEMS.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      {/* Photo Stories */}
      <section className="mb-10">
        <SectionHeading title="Photo Stories" href="/photos" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PHOTO_STORIES.map((story) => (
            <PhotoCard key={story.id} story={story} />
          ))}
        </div>
      </section>

      {/* Placeholder notice */}
      <div className="mb-6 rounded border border-[var(--color-grey-200)] bg-[var(--color-grey-50)] px-4 py-3 text-center text-xs text-[var(--color-grey-500)]">
        All stories on this page are labelled placeholders for Phase 1 UI
        development. They are not real news reports.
      </div>
    </div>
  );
}
