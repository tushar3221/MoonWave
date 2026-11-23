"use client";

import { useState } from "react";

import MoonwaveShell from "@/app/components/layout/MoonwaveShell";
import LibraryHero from "@/app/components/library/LibraryHero";
import LibraryTabs, {
  type LibraryTab,
} from "@/app/components/library/LibraryTabs";
import LibraryDashboard from "@/app/components/library/LibraryDashboard";
import DownloadsSection from "@/app/components/library/DownloadsSection";
import LibrarySongList from "@/app/components/library/LibrarySongList";
import LibraryAlbums from "@/app/components/library/LibraryAlbums";
import LibraryArtists from "@/app/components/library/LibraryArtists";
import LibraryPlaylists from "@/app/components/library/LibraryPlaylists";

import { songs } from "@/app/data/songs";
import { usePlayer } from "@/app/context/AudioProvider";

export default function LibraryPage() {
  const { playSong } = usePlayer();
  const [activeTab, setActiveTab] = useState<LibraryTab>("All");

  return (
    <MoonwaveShell
      activePage="Library"
      contentClassName="space-y-4 px-4 pb-[220px] pt-3 sm:px-5 lg:px-7 lg:pt-4 xl:px-8"
    >
      <LibraryHero />

      <LibraryTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {activeTab === "All" && (
        <LibraryDashboard onSelectSong={playSong} />
      )}

      {activeTab === "Songs" && (
        <section className="space-y-5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-violet-300/60">
              Full catalog
            </p>
            <h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">
              All Songs
            </h2>
            <p className="mt-1 text-sm text-white/40">
              {songs.length} tracks in your collection
            </p>
          </div>
          <LibrarySongList
            songs={songs}
            emptyTitle="No songs available"
            emptyDescription="Your MoonWave catalog is currently empty."
          />
        </section>
      )}

      {activeTab === "Albums" && <LibraryAlbums />}
      {activeTab === "Artists" && <LibraryArtists />}
      {activeTab === "Playlists" && <LibraryPlaylists />}
      {activeTab === "Downloads" && (
        <DownloadsSection onSelectSong={playSong} />
      )}
    </MoonwaveShell>
  );
}
