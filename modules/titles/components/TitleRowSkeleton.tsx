const ITEM_VISIBILITY = [
  undefined,
  undefined,
  "hidden sm:block",
  "hidden md:block",
  "hidden lg:block",
];

export function TitleRowSkeleton() {
  return (
    <section aria-hidden className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <div className="h-7 w-48 animate-pulse rounded-md bg-muted" />
        <div className="h-4 w-14 animate-pulse rounded-md bg-muted" />
      </div>

      <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {ITEM_VISIBILITY.map((visibility, i) => (
          <div key={i} className={visibility}>
            <div className="flex flex-col gap-3">
              <div className="aspect-2/3 animate-pulse rounded-2xl bg-muted" />
              <div className="space-y-2">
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
