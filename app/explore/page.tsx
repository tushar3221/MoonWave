"use client";

import MoonwaveShell from "@/app/components/layout/MoonwaveShell";
import ExploreHero from "../components/explore/ExploreHero";
import TrendingSection from "../components/explore/TrendingSection";
import NewReleaseSection from "../components/explore/NewReleaseSection";
import ArtistRow from "../components/explore/ArtistRow";
import GenreGrid from "../components/explore/GenreGrid";
import { usePlayer } from "@/app/context/AudioProvider";

export default function ExplorePage() {
  const { playSong } = usePlayer();

  return (
    <MoonwaveShell
      activePage="Explore"
      contentClassName="space-y-7 px-3 pb-40 pt-4 sm:space-y-8 sm:px-5 lg:px-7 lg:pt-5"
    >
      <ExploreHero />
      <GenreGrid />
      <TrendingSection onSelectSong={playSong} />
      <NewReleaseSection onSelectSong={playSong} />
      <ArtistRow />
    </MoonwaveShell>
  );
}
