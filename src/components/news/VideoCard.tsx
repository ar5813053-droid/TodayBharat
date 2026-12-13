import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import type { VideoItem } from "@/types";
import { formatRelativeTime } from "@/lib/utils";

interface VideoCardProps {
  video: VideoItem;
}

export function VideoCard({ video }: VideoCardProps) {
  return (
    <article className="group">
      <Link href="/videos" className="relative mb-2 block aspect-video overflow-hidden bg-[var(--color-grey-900)]">
        <Image
          src={video.thumbnailUrl}
          alt=""
          fill
          className="object-cover opacity-90 transition-opacity group-hover:opacity-100"
          sizes="(max-width: 640px) 100vw, 33vw"
        />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-primary)]/90 text-white shadow-lg transition-transform group-hover:scale-110">
            <Play className="h-5 w-5 fill-current" aria-hidden />
          </span>
        </span>
        <span className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 text-xs font-medium text-white">
          {video.duration}
        </span>
      </Link>
      <h3 className="text-sm font-semibold leading-snug text-[var(--color-black)] transition-colors group-hover:text-[var(--color-primary)] md:text-base">
        <Link href="/videos">{video.title}</Link>
      </h3>
      <time
        dateTime={video.publishedAt}
        className="mt-1 block text-xs text-[var(--color-grey-500)]"
      >
        {formatRelativeTime(video.publishedAt)}
      </time>
    </article>
  );
}
