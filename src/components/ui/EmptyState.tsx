export function EmptyState({
  title = "No stories yet",
  description = "Published content will appear here once the newsroom adds it.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="rounded border border-dashed border-[var(--color-grey-300)] bg-[var(--color-grey-50)] px-6 py-12 text-center">
      <p className="text-base font-semibold text-[var(--color-black)]">{title}</p>
      <p className="mt-2 text-sm text-[var(--color-grey-600)]">{description}</p>
    </div>
  );
}
