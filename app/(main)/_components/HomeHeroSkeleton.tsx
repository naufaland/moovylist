export function HomeHeroSkeleton() {
  return (
    <section
      aria-hidden
      className="relative h-[85svh] max-h-[900px] min-h-[560px] w-full overflow-hidden bg-card"
    >
      <div className="absolute inset-0 animate-pulse bg-muted/40" />
      <div className="absolute inset-0 bg-linear-to-r from-background via-background/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-linear-to-t from-background via-background/80 to-transparent md:h-72" />

      <div className="absolute inset-x-0 bottom-20 mx-auto w-full max-w-7xl px-6 md:bottom-24 md:px-10">
        <div className="max-w-2xl space-y-4">
          <div className="h-6 w-20 animate-pulse rounded-md bg-muted" />
          <div className="h-14 w-3/4 animate-pulse rounded-lg bg-muted md:h-16" />
          <div className="h-4 w-64 animate-pulse rounded-md bg-muted" />
          <div className="space-y-2">
            <div className="h-4 w-full animate-pulse rounded-md bg-muted" />
            <div className="h-4 w-full animate-pulse rounded-md bg-muted" />
            <div className="h-4 w-2/3 animate-pulse rounded-md bg-muted" />
          </div>
          <div className="flex gap-3 pt-2">
            <div className="h-11 w-36 animate-pulse rounded-lg bg-muted" />
            <div className="h-11 w-28 animate-pulse rounded-lg bg-muted" />
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-8 z-10 mx-auto flex w-full max-w-7xl items-center gap-2 px-6 md:px-10">
        <div className="h-2 w-10 rounded-full bg-muted" />
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="size-2 rounded-full bg-muted" />
        ))}
      </div>
    </section>
  );
}
