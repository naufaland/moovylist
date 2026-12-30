const CARD_COUNT = 10;

/** Matches the size of a TitleCarousel row, so the page doesn't jump on load. */
export function TitleRowSkeleton() {
  return (
    <section aria-hidden className="space-y-6">
      <div className="flex h-9 items-center justify-between gap-4">
        <div className="h-7 w-48 animate-pulse rounded-md bg-muted" />
        <div className="h-4 w-14 animate-pulse rounded-md bg-muted" />
      </div>

      <div className="flex gap-5 overflow-hidden pb-2">
        {Array.from({ length: CARD_COUNT }, (_, i) => (
          <div key={i} className="w-40 shrink-0 sm:w-44 md:w-52">
            <div className="flex flex-col gap-3">
              <div className="aspect-2/3 animate-pulse rounded-2xl bg-muted" />
              <div className="h-12.5 space-y-3 pt-1">
                <div className="h-4 w-4/5 animate-pulse rounded-md bg-muted" />
                <div className="h-3 w-1/3 animate-pulse rounded-md bg-muted" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
