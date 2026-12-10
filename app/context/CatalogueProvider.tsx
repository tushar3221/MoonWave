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
import { songs as fallbackSongs } from "@/app/data/songs";
import { albums as fallbackAlbums } from "@/app/data/albums";
import { artists as fallbackArtists } from "@/app/data/artists";
import { playlists as fallbackPlaylists } from "@/app/data/playlists";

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

async function fetchCatalogueSnapshot(): Promise<{
  songs: Song[];
  albums: Album[];
  artists: Artist[];
  playlists: Playlist[];
}> {
  const endpoints = [
    "/api/songs",
    "/api/albums",
    "/api/artists",
    "/api/playlists",
  ];

  const responses = await Promise.all(
    endpoints.map((endpoint) => fetch(endpoint, { cache: "no-store" }))
  );

  if (responses.some((response) => !response.ok)) {
    throw new Error("Unable to load MoonWave catalogue.");
  }

  const [songResult, albumResult, artistResult, playlistResult] =
    await Promise.all(responses.map((response) => response.json()));

  const results = [songResult, albumResult, artistResult, playlistResult];

  if (
    results.some((result) => !result.success || !Array.isArray(result.data))
  ) {
    throw new Error("Invalid catalogue response received.");
  }

  const databaseSongs: Song[] = songResult.data.map(
    (song: Record<string, unknown>) => {
      const cleanSong = { ...song };
      delete cleanSong._id;
      delete cleanSong.createdAt;
      delete cleanSong.updatedAt;
      delete cleanSong.artistId;
      delete cleanSong.albumId;

      return {
        ...cleanSong,
        liked: false,
        downloaded: false,
      } as Song;
    }
  );

  return {
    songs: databaseSongs.length > 0 ? databaseSongs : fallbackSongs,
    albums:
      albumResult.data.length > 0
        ? (albumResult.data as Album[])
        : fallbackAlbums,
    artists:
      artistResult.data.length > 0
        ? (artistResult.data as Artist[])
        : fallbackArtists,
    playlists:
      playlistResult.data.length > 0
        ? (playlistResult.data as Playlist[])
        : fallbackPlaylists,
  };
}

export function CatalogueProvider({ children }: { children: ReactNode }) {
  const {
    currentSong,
    setQueue,
    setCurrentSong,
    setCurrentIndex,
  } = usePlayer();

  const [songs, setSongs] = useState<Song[]>(fallbackSongs);
  const [albums, setAlbums] = useState<Album[]>(fallbackAlbums);
  const [artists, setArtists] = useState<Artist[]>(fallbackArtists);
  const [playlists, setPlaylists] = useState<Playlist[]>(fallbackPlaylists);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const playerSynced = useRef(false);
  const currentSongIdRef = useRef(currentSong.id);

  useEffect(() => {
    currentSongIdRef.current = currentSong.id;
  }, [currentSong.id]);

  const applySnapshot = useCallback(
    (snapshot: {
      songs: Song[];
      albums: Album[];
      artists: Artist[];
      playlists: Playlist[];
    }) => {
      setSongs(snapshot.songs);
      setAlbums(snapshot.albums);
      setArtists(snapshot.artists);
      setPlaylists(snapshot.playlists);

      if (!playerSynced.current && snapshot.songs.length > 0) {
        const activeSong =
          snapshot.songs.find((song) => song.id === currentSongIdRef.current) ??
          snapshot.songs[0];

        const activeIndex = snapshot.songs.findIndex(
          (song) => song.id === activeSong.id
        );

        setQueue(snapshot.songs);
        setCurrentSong(activeSong);
        setCurrentIndex(activeIndex);

        playerSynced.current = true;
      }
    },
    [setQueue, setCurrentSong, setCurrentIndex]
  );

  const refreshCatalogue = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const snapshot = await fetchCatalogueSnapshot();
      applySnapshot(snapshot);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Catalogue loading failed."
      );
    } finally {
      setLoading(false);
    }
  }, [applySnapshot]);

  useEffect(() => {
    let cancelled = false;

    async function loadInitialCatalogue() {
      try {
        const snapshot = await fetchCatalogueSnapshot();
        if (!cancelled) {
          applySnapshot(snapshot);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Catalogue loading failed."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadInitialCatalogue();

    return () => {
      cancelled = true;
    };
  }, [applySnapshot]);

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
