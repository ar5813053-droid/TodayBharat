import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface SectionHeadingProps {
  title: string;
  href?: string;
  as?: "h2" | "h3";
  className?: string;
}

export function SectionHeading({
  title,
  href,
  as: Tag = "h2",
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-4 flex items-center justify-between border-b-2 border-[var(--color-primary)] pb-2 ${className}`}
    >
      <Tag className="text-lg font-bold uppercase tracking-wide text-[var(--color-black)] md:text-xl">
        {title}
      </Tag>
      {href ? (
        <Link
          href={href}
          className="inline-flex items-center gap-0.5 text-sm font-medium text-[var(--color-primary)] transition-colors hover:text-[var(--color-primary-dark)]"
        >
          View all
          <ChevronRight className="h-4 w-4" aria-hidden />
        </Link>
      ) : null}
    </div>
  );
}
