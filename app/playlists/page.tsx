"use client";

import { useState } from "react";
import { ChevronDown, Download, Grid2X2, Heart, List, Radio } from "lucide-react";
import type { Playlist } from "../types/playlist";

import MoonwaveShell from "../components/layout/MoonwaveShell";

import PlaylistHeader from "./PlaylistHeader";
import PlaylistGrid from "./PlaylistGrid";
import PlaylistEmpty from "./PlaylistEmpty";
import CreatePlaylistModal from "./CreatePlaylistModal";

import { usePlaylists } from "../context/PlaylistProvider";

export default function PlaylistsPage() {
  const [open, setOpen] = useState(false);

  const { playlists, createPlaylist } = usePlaylists();
  const featuredPlaylists = [playlists[0], playlists[1], playlists.find((playlist) => playlist.id === "top-hits")].filter(
    (playlist): playlist is Playlist => Boolean(playlist),
  );

  return (
    <>
      <MoonwaveShell
        activePage="Playlists"
        contentClassName="space-y-4 px-4 pb-[110px] pt-0 sm:px-6 lg:px-8"
      >
        <PlaylistHeader onCreate={() => setOpen(true)} />
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-sm font-medium">
            <button className="inline-flex h-10 items-center gap-3 rounded-full border border-violet-300/35 bg-violet-500/20 px-5 text-white shadow-[0_0_24px_rgba(139,92,246,.2)]"><Grid2X2 size={17} />All Playlists</button>
            <button className="inline-flex h-10 items-center gap-3 rounded-full px-4 text-white/75"><Heart size={17} />Favorites</button>
            <button className="inline-flex h-10 items-center gap-3 rounded-full px-4 text-white/75"><Radio size={17} />Spatial</button>
            <button className="inline-flex h-10 items-center gap-3 rounded-full px-4 text-white/75"><Download size={17} />Downloads</button>
          </div>
          <div className="flex items-center gap-2">
            <button className="inline-flex h-10 items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.035] px-4 text-xs text-white/75">Sort: <span className="font-semibold text-white">Recently Updated</span><ChevronDown size={15} /></button>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-violet-300/35 bg-violet-500/20 text-violet-100"><Grid2X2 size={17} /></span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.12] text-white/70"><List size={18} /></span>
          </div>
        </div>

        {playlists.length === 0 ? (
          <PlaylistEmpty />
        ) : (
          <PlaylistGrid playlists={featuredPlaylists} />
        )}
      </MoonwaveShell>

      <CreatePlaylistModal
        open={open}
        onClose={() => setOpen(false)}
        onCreate={createPlaylist}
      />
    </>
  );
}
