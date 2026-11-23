"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { usePlayer } from "./AudioProvider";

import type { Song } from "@/app/types/song";
import type { Album } from "@/app/types/album";
import type { Artist } from "@/app/types/artist";
import type { Playlist } from "@/app/types/playlist";

interface CatalogueContextType {
  songs: Song[];
  albums: Album[];
  artists: Artist[];
  playlists: Playlist[];
  loading: boolean;
  error: string | null;
  refreshCatalogue: () => Promise<void>;
}

const CatalogueContext = createContext<CatalogueContextType | undefined>(
  undefined
);

export function CatalogueProvider({ children }: { children: ReactNode }) {
  const player = usePlayer();

  const [songs, setSongs] = useState<Song[]>([]);
  const [albums, setAlbums] = useState<Album[]>([]);
  const [artists, setArtists] = useState<Artist[]>([]);
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const playerSynced = useRef(false);

  const refreshCatalogue = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const endpoints = [
        "/api/songs",
        "/api/albums",
        "/api/artists",
        "/api/playlists",
      ];

      const responses = await Promise.all(
        endpoints.map((endpoint) =>
          fetch(endpoint, { cache: "no-store" })
        )
      );

      if (responses.some((response) => !response.ok)) {
        throw new Error("Unable to load MoonWave catalogue.");
      }

      const [songResult, albumResult, artistResult, playlistResult] =
        await Promise.all(responses.map((response) => response.json()));

      const results = [
        songResult,
        albumResult,
        artistResult,
        playlistResult,
      ];

      if (
        results.some(
          (result) => !result.success || !Array.isArray(result.data)
        )
      ) {
        throw new Error("Invalid catalogue response received.");
      }

      const databaseSongs: Song[] = songResult.data.map(
        (song: Record<string, unknown>) => {
          const {
            _id,
            createdAt,
            updatedAt,
            artistId,
            albumId,
            ...catalogueSong
          } = song;

          return {
            ...catalogueSong,
            liked: false,
            downloaded: false,
          } as Song;
        }
      );

      setSongs(databaseSongs);
      setAlbums(albumResult.data);
      setArtists(artistResult.data);
      setPlaylists(playlistResult.data);

      if (!playerSynced.current && databaseSongs.length > 0) {
        const activeSong =
          databaseSongs.find(
            (song) => song.id === player.currentSong.id
          ) ?? databaseSongs[0];

        const activeIndex = databaseSongs.findIndex(
          (song) => song.id === activeSong.id
        );

        player.setQueue(databaseSongs);
        player.setCurrentSong(activeSong);
        player.setCurrentIndex(activeIndex);

        playerSynced.current = true;
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Catalogue loading failed."
      );
    } finally {
      setLoading(false);
    }
  }, [
    player.currentSong.id,
    player.setQueue,
    player.setCurrentSong,
    player.setCurrentIndex,
  ]);

  useEffect(() => {
    void refreshCatalogue();
  }, [refreshCatalogue]);

  return (
    <CatalogueContext.Provider
      value={{
        songs,
        albums,
        artists,
        playlists,
        loading,
        error,
        refreshCatalogue,
      }}
    >
      {children}
    </CatalogueContext.Provider>
  );
}

export function useCatalogue() {
  const context = useContext(CatalogueContext);

  if (!context) {
    throw new Error(
      "useCatalogue must be used inside CatalogueProvider."
    );
  }

  return context;
}
