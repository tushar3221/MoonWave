"use client";

import React, {
  createContext,
  useContext,
  useMemo,
} from "react";

import { useAudioPlayer } from "../hooks/useAudioPlayer";

export type PlayerContextType =
  ReturnType<typeof useAudioPlayer>;

const AudioContext =
  createContext<PlayerContextType | null>(
    null
  );

// Public artist identity is independent from account and legal names.
function withPublicArtist<T extends { id: string; artist: string }>(song: T): T {
  if (song.id !== "becalive" && song.artist.trim().toLowerCase() !== "moon gupta") return song;
  return song.artist === "Moon" ? song : { ...song, artist: "Moon" };
}

export function AudioProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const player = useAudioPlayer();
  const { currentSong, queue, songs, history } = player;
  const publicSong = useMemo(() => withPublicArtist(currentSong), [currentSong]);
  const publicQueue = useMemo(() => queue.map(withPublicArtist), [queue]);
  const publicSongs = useMemo(() => songs.map(withPublicArtist), [songs]);
  const publicHistory = useMemo(() => history.map(withPublicArtist), [history]);

  return (
    <AudioContext.Provider value={{
      ...player,
      currentSong: publicSong,
      currentArtist: publicSong.artist,
      queue: publicQueue,
      songs: publicSongs,
      history: publicHistory,
    }}>
      {children}
    </AudioContext.Provider>
  );
}


export function usePlayer() {
  const context = useContext(AudioContext);

  if (!context) {
    throw new Error(
      "usePlayer must be used inside AudioProvider."
    );
  }

  return context;
}
