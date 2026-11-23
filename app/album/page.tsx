
"use client";

import MoonwaveShell from "@/app/components/layout/MoonwaveShell";

import AlbumHero from "@/app/components/album/AlbumHero";
import AlbumTabs from "@/app/components/album/AlbumTabs";
import AlbumHighlights from "@/app/components/album/AlbumHighlights";
import TrackList from "@/app/components/album/TrackList";
import AlbumCredits from "@/app/components/album/AlbumCredits";
import LyricsPreview from "@/app/components/album/LyricsPreview";
import MoreLikeThis from "@/app/components/album/MoreLikeThis";

export default function AlbumPage() {
  return (
    <MoonwaveShell
      activePage="Albums"
      contentClassName="space-y-4 px-4 pb-[150px] pt-3 sm:px-5 lg:px-6 lg:pt-4"
    >
      <AlbumHero />

      <AlbumTabs />

      <section className="grid min-w-0 items-start gap-4 xl:grid-cols-[minmax(0,1.8fr)_minmax(300px,1fr)]">
        <TrackList />
        <AlbumHighlights />
      </section>

      <div id="album-credits" className="scroll-mt-28 pt-2">
        <AlbumCredits />
      </div>

      <div id="album-lyrics" className="scroll-mt-28 pt-2">
        <LyricsPreview />
      </div>

      <div id="album-related" className="scroll-mt-28 pt-2">
        <MoreLikeThis />
      </div>
    </MoonwaveShell>
  );
}
