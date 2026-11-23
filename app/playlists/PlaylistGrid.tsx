"use client";

import PlaylistCard from "./PlaylistCard";
import type { Playlist } from "../types/playlist";

interface PlaylistGridProps {
  playlists: Playlist[];
}

export default function PlaylistGrid({ playlists }: PlaylistGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {playlists.map((playlist) => (
        <PlaylistCard
          key={playlist.id}
          id={playlist.id}
          name={playlist.title}
          description={playlist.description}
          cover={playlist.cover}
          songs={playlist.songs.length}
          creator={playlist.creator}
        />
      ))}
    </div>
  );
}
