import type { Metadata } from "next";
import { PhotoCard } from "@/components/news/PhotoCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EmptyState } from "@/components/ui/EmptyState";
import { getPublishedGalleries } from "@/lib/data/articles";
import type { PhotoStory } from "@/types";

export const metadata: Metadata = { title: "Photos" };

export default async function PhotosPage() {
  const galleries = await getPublishedGalleries(24);
  const stories: PhotoStory[] = galleries.map((g) => ({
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
    <div className="mx-auto max-w-7xl px-4 py-8">
      <SectionHeading title="Photo Stories" />
      {stories.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((s) => (
            <PhotoCard key={s.id} story={s} />
          ))}
        </div>
      ) : (
        <EmptyState title="No photo stories yet" />
      )}
    </div>
  );
}
