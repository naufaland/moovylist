import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full border-t border-border">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-10">
        <Link href="/" className="text-base font-semibold tracking-tight">
          Moovylist
        </Link>

        <div className="space-y-1 text-xs text-muted-foreground md:text-right">
          <p>
            This product uses the{" "}
            <a
              href="https://www.themoviedb.org"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-foreground"
            >
              TMDB
            </a>{" "}
            API but is not endorsed or certified by TMDB.
          </p>
          <p>Movie and series data and images are provided by TMDB.</p>
        </div>
      </div>
    </footer>
  );
}
