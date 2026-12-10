"use client";

import Artwork from "./Artwork";
import SongInfo from "./SongInfo";

export default function PlayerLeft() {
  return (
    <div className="flex min-w-0 flex-1 items-center gap-3 md:max-w-[320px] md:gap-3.5">
      <div className="shrink-0">
        <Artwork />
      </div>

      <div className="min-w-0 flex-1">
        <SongInfo />
      </div>
    </div>
  );
}
