import Link from "next/link";
import type { TitleSummary } from "@/modules/titles/types";
import { TitleCarousel } from "./TitleCarousel";

type TitleRowProps = {
  heading: string;
  titles: TitleSummary[];
  isSignedIn: boolean;
  seeAllHref?: string;
};

export function TitleRow({
  heading,
  titles,
  isSignedIn,
  seeAllHref,
}: TitleRowProps) {
  if (titles.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-3xl font-semibold tracking-tight">{heading}</h2>
        {seeAllHref ? (
          <Link
            href={seeAllHref}
            className="text-sm text-link transition-colors hover:text-foreground"
          >
            See all
          </Link>
        ) : null}
      </div>
      <TitleCarousel titles={titles} isSignedIn={isSignedIn} />
    </section>
  );
}
