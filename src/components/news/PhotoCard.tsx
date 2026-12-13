import Image from "next/image";
import Link from "next/link";
import { Images } from "lucide-react";
import type { PhotoStory } from "@/types";
import { formatRelativeTime } from "@/lib/utils";

interface PhotoCardProps {
  story: PhotoStory;
}

export function PhotoCard({ story }: PhotoCardProps) {
  return (
    <article className="group">
      <Link
        href="/photos"
        className="relative mb-2 block aspect-[4/3] overflow-hidden bg-[var(--color-grey-100)]"
      >
        <Image
          src={story.imageUrl}
          alt={story.imageAlt}
          fill
          className="news-card-image object-cover"
          sizes="(max-width: 640px) 100vw, 33vw"
        />
        <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 bg-black/75 px-2 py-0.5 text-xs font-medium text-white">
          <Images className="h-3.5 w-3.5" aria-hidden />
          {story.photoCount} photos
        </span>
      </Link>
      <h3 className="text-sm font-semibold leading-snug text-[var(--color-black)] transition-colors group-hover:text-[var(--color-primary)] md:text-base">
        <Link href="/photos">{story.title}</Link>
      </h3>
      <time
        dateTime={story.publishedAt}
        className="mt-1 block text-xs text-[var(--color-grey-500)]"
      >
        {formatRelativeTime(story.publishedAt)}
      </time>
    </article>
  );
}
