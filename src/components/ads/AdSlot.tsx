interface AdSlotProps {
  /** Placement identifier for future ad provider configuration */
  placement: string;
  className?: string;
  size?: "banner" | "rectangle" | "leaderboard";
}

/**
 * Placeholder advertisement slot.
 * Clearly labelled. Real ad provider integration is deferred to a later phase.
 * Do not insert fake ad creatives or earnings claims.
 */
export function AdSlot({
  placement,
  className = "",
  size = "banner",
}: AdSlotProps) {
  const heightClass =
    size === "leaderboard"
      ? "min-h-[90px]"
      : size === "rectangle"
        ? "min-h-[250px]"
        : "min-h-[90px]";

  return (
    <aside
      className={`flex w-full flex-col items-center justify-center border border-dashed border-[var(--color-grey-300)] bg-[var(--color-grey-50)] px-4 py-6 ${heightClass} ${className}`}
      aria-label="Advertisement"
      data-ad-placement={placement}
    >
      <span className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-[var(--color-grey-500)]">
        Advertisement
      </span>
      <span className="text-xs text-[var(--color-grey-400)]">
        Ad slot — {placement}
      </span>
    </aside>
  );
}
