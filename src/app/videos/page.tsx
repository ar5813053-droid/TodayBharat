import type { Metadata } from "next";
import { VideoCard } from "@/components/news/VideoCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EmptyState } from "@/components/ui/EmptyState";
import { getPublishedVideos } from "@/lib/data/articles";
import type { VideoItem } from "@/types";

export const metadata: Metadata = { title: "Videos" };

export default async function VideosPage() {
  const videos = await getPublishedVideos(24);
  const items: VideoItem[] = videos.map((v) => ({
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

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <SectionHeading title="Videos" />
      {items.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((v) => (
            <VideoCard key={v.id} video={v} />
          ))}
        </div>
      ) : (
        <EmptyState title="No videos published yet" />
      )}
    </div>
  );
}
