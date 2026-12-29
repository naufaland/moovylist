import Image from "next/image";
import Link from "next/link";
import { posterUrl } from "@/modules/home/store/image";
import { titleHref } from "@/modules/home/store/paths";
import type { TitleSummary, TitleUserState } from "@/modules/home/types";
import { TitleCardMenu } from "./TitleCardMenu";
import { formatReleaseDate } from "@/utils/format";

type TitleCardProps = {
  title: TitleSummary;
  isSignedIn: boolean;
  state?: TitleUserState;
  onToggleWatchlist?: () => void | Promise<void>;
};

export function TitleCard({
  title,
  isSignedIn,
  state,
  onToggleWatchlist,
}: TitleCardProps) {
  const href = titleHref(title.mediaType, title.tmdbId);
  const poster = posterUrl(title.posterPath);
  const kind = title.mediaType === "movie" ? "Movie" : "Series";
  const watched = state?.watched;
  const stars =
    watched?.rating != null ? ` ★ ${(watched.rating / 2).toFixed(1)}` : "";

  return (
    <article className="group/card flex w-full flex-col gap-3">
      <Link
        href={href}
        aria-label={title.title}
        className="relative block aspect-2/3 overflow-hidden rounded-2xl border border-border bg-linear-to-b from-primary/25 to-card"
      >
        {poster ? (
          <Image
            src={poster}
            alt=""
            fill
            sizes="(min-width: 1024px) 224px, 40vw"
            className="object-cover transition-transform duration-300 group-hover/card:scale-105"
          />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">
            No poster
          </span>
        )}

        <span className="absolute top-2.5 left-2.5 rounded-md bg-background/80 px-2 py-1 text-xs font-medium backdrop-blur">
          {kind}
        </span>

        {watched ? (
          <span className="absolute bottom-2.5 left-2.5 rounded-md border border-primary/60 bg-background/80 px-2 py-1 text-xs font-medium text-primary backdrop-blur">
            ✓ Watched{stars}
          </span>
        ) : null}
      </Link>

      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <Link
            href={href}
            className="block text-base leading-snug font-semibold wrap-break-words hover:underline"
          >
            {title.title}
          </Link>
          <p className="text-sm text-muted-foreground mt-2">
            {formatReleaseDate(title.releaseDate) ?? "—"}
            {state?.inWatchlist ? (
              <span className="text-primary"> · In watchlist</span>
            ) : null}
          </p>
        </div>

        <TitleCardMenu
          title={title.title}
          detailsHref={href}
          isSignedIn={isSignedIn}
          inWatchlist={Boolean(state?.inWatchlist)}
          onToggleWatchlistAction={onToggleWatchlist}
        />
      </div>
    </article>
  );
}
