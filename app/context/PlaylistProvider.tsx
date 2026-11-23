"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import type { Song } from "../types/song";
import type { Playlist } from "../types/playlist";

import { playlists as defaultPlaylists } from "../data/playlists";

import {
  loadPlaylists,
  savePlaylists,
} from "../utils/playlistStorage";

interface PlaylistContextType {
  playlists: Playlist[];
  createPlaylist: (name: string) => void;
  addSongToPlaylist: (playlistId: string, song: Song) => void;
}

const PlaylistContext = createContext<PlaylistContextType | null>(null);

export function PlaylistProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const storedPlaylists = loadPlaylists();
    const defaultIds = new Set(defaultPlaylists.map((playlist) => playlist.id));

    // Refresh built-in collections from the current source data.
    // Preserve any additional tracks saved by the user.
    const refreshedDefaults = defaultPlaylists.map((defaultPlaylist) => {
      const savedPlaylist = storedPlaylists.find(
        (playlist) => playlist.id === defaultPlaylist.id
      );

      if (!savedPlaylist) return defaultPlaylist;

      return {
        ...savedPlaylist,
        ...defaultPlaylist,
        songs: Array.from(
          new Set([
            ...defaultPlaylist.songs,
            ...savedPlaylist.songs.filter(
              (songId): songId is string => typeof songId === "string"
            ),
          ])
        ),
      };
    });

    // Keep playlists created by the user, even if they are not built-in.
    const customPlaylists = storedPlaylists.filter(
      (playlist) => !defaultIds.has(playlist.id)
    );

    setPlaylists([...refreshedDefaults, ...customPlaylists]);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    savePlaylists(playlists);
  }, [playlists, hydrated]);

  function createPlaylist(name: string) {
    const newPlaylist: Playlist = {
      id: crypto.randomUUID(),
      title: name,
      description: "My MoonWave playlist",
      cover: "/playlists/daily-mix.jpg",
      creator: "Moon Gupta",
      followers: "0",
      public: true,
      theme: {
        primary: "#7C3AED",
        secondary: "#2563EB",
        accent: "#FFFFFF",
      },
      songs: [],
    };

    setPlaylists((old) => [...old, newPlaylist]);
  }

  function addSongToPlaylist(playlistId: string, song: Song) {
    setPlaylists((old) =>
      old.map((playlist) => {
        if (playlist.id !== playlistId) return playlist;
        if (playlist.songs.includes(song.id)) return playlist;

        return {
          ...playlist,
          songs: [...playlist.songs, song.id],
        };
      })
    );
  }

  return (
    <PlaylistContext.Provider
      value={{
        playlists,
        createPlaylist,
        addSongToPlaylist,
      }}
    >
      {children}
    </PlaylistContext.Provider>
  );
}

export function usePlaylists() {
  const context = useContext(PlaylistContext);

  if (!context) {
    throw new Error("usePlaylists must be used inside PlaylistProvider.");
  }

  return context;
}
