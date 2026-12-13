"use client";

import Link from "next/link";
import type { BreakingItem } from "@/types";

interface BreakingTickerProps {
  items: BreakingItem[];
}

export function BreakingTicker({ items }: BreakingTickerProps) {
  if (!items.length) return null;

  // Duplicate for seamless loop
  const track = [...items, ...items];

  return (
    <div
      className="flex w-full items-stretch overflow-hidden border-b border-[var(--color-grey-200)] bg-[var(--color-grey-50)]"
      role="region"
      aria-label="Breaking news ticker"
    >
      <div className="flex shrink-0 items-center bg-[var(--color-primary)] px-3 py-2">
        <span className="text-xs font-bold uppercase tracking-wider text-white">
          Breaking
        </span>
      </div>
      <div className="relative flex-1 overflow-hidden">
        <div className="ticker-track flex w-max items-center gap-8 py-2 pl-4">
          {track.map((item, index) => (
            <Link
              key={`${item.id}-${index}`}
              href={item.href}
              className="shrink-0 text-sm text-[var(--color-grey-800)] transition-colors hover:text-[var(--color-primary)]"
            >
              {item.text}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
