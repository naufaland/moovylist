import type { TitleSummary } from "@/modules/titles/types";
import { TitleCard } from "../../../components/shared/card/TitleCard";

const ITEM_VISIBILITY = [
  undefined,
  undefined,
  "hidden sm:block",
  "hidden md:block",
  "hidden lg:block",
];

type TitleGridProps = {
  titles: TitleSummary[];
  isSignedIn: boolean;
  limit?: number;
};

export function TitleGrid({ titles, isSignedIn, limit = 5 }: TitleGridProps) {
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {titles.slice(0, limit).map((t, i) => (
        <div key={`${t.mediaType}-${t.tmdbId}`} className={ITEM_VISIBILITY[i]}>
          <TitleCard title={t} isSignedIn={isSignedIn} />
        </div>
      ))}
    </div>
  );
}
