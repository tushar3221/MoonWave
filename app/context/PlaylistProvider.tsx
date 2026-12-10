"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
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
  hydrated: boolean;
  authenticated: boolean;
  refreshPlaylists: () => Promise<void>;
  createPlaylist: (name: string) => void;
  addSongToPlaylist: (playlistId: string, song: Song) => void;
  removeSongFromPlaylist: (playlistId: string, songId: string) => void;
  updatePlaylist: (
    playlistId: string,
    updates: Partial<Pick<Playlist, "title" | "description" | "songs" | "public">>
  ) => void;
  deletePlaylist: (playlistId: string) => void;
}

const PlaylistContext = createContext<PlaylistContextType | null>(null);

function mergeStoredWithDefaults(storedPlaylists: Playlist[]): Playlist[] {
  const defaultIds = new Set(defaultPlaylists.map((playlist) => playlist.id));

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

  const customPlaylists = storedPlaylists.filter(
    (playlist) => !defaultIds.has(playlist.id)
  );

  return [...refreshedDefaults, ...customPlaylists];
}

async function hydrateInitialPlaylists(): Promise<{
  playlists: Playlist[];
  authenticated: boolean;
}> {
  const localMerged = mergeStoredWithDefaults(loadPlaylists());

  try {
    const response = await fetch("/api/playlists/user", {
      cache: "no-store",
      credentials: "include",
    });
    if (response.ok) {
      const payload = await response.json();
      if (payload.success && Array.isArray(payload.data)) {
        const userPlaylists = payload.data as Playlist[];
        const defaultIds = new Set(defaultPlaylists.map((p) => p.id));
        const defaultsOnly = localMerged.filter((p) => defaultIds.has(p.id));
        return {
          playlists: [...defaultsOnly, ...userPlaylists],
          authenticated: true,
        };
      }
    }
  } catch {
    // Fall back to local storage playlists when offline or unauthenticated
  }

  return {
    playlists: localMerged,
    authenticated: false,
  };
}

export function PlaylistProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [playlists, setPlaylists] = useState<Playlist[]>(defaultPlaylists);
  const [hydrated, setHydrated] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  const idAliasRef = useRef<Map<string, string>>(new Map());

  const resolveServerId = useCallback((playlistId: string) => {
    return idAliasRef.current.get(playlistId) ?? playlistId;
  }, []);

  const refreshPlaylists = useCallback(async () => {
    const result = await hydrateInitialPlaylists();
    setPlaylists(result.playlists);
    setAuthenticated(result.authenticated);
    setHydrated(true);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const result = await hydrateInitialPlaylists();
      if (cancelled) return;
      setPlaylists(result.playlists);
      setAuthenticated(result.authenticated);
      setHydrated(true);
    }

    void load();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    savePlaylists(playlists);
  }, [playlists, hydrated]);

  const createPlaylist = useCallback(
    (name: string) => {
      const trimmed = name.trim();
      if (!trimmed) return;

      const tempId = crypto.randomUUID();
      const newPlaylist: Playlist = {
        id: tempId,
        title: trimmed,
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

      void (async () => {
        try {
          const response = await fetch("/api/playlists/user", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              title: trimmed,
              description: newPlaylist.description,
              cover: newPlaylist.cover,
              public: newPlaylist.public,
              songs: [],
            }),
          });
          if (!response.ok) return;
          const payload = await response.json();
          if (payload.success && payload.data?.id) {
            const saved = payload.data as Playlist;
            idAliasRef.current.set(tempId, saved.id);
            setAuthenticated(true);
            setPlaylists((old) =>
              old.map((item) => {
                if (item.id !== tempId) return item;
                const mergedSongs = Array.from(
                  new Set([...(saved.songs ?? []), ...item.songs])
                );
                return {
                  ...saved,
                  songs: mergedSongs,
                };
              })
            );
            const current = loadPlaylists().find((p) => p.id === tempId);
            if (current && current.songs.length > 0) {
              await fetch(
                `/api/playlists/user/${encodeURIComponent(saved.id)}`,
                {
                  method: "PATCH",
                  headers: { "Content-Type": "application/json" },
                  credentials: "include",
                  body: JSON.stringify({ songs: current.songs }),
                }
              );
            }
          }
        } catch (error) {
          console.error("Create playlist sync error:", error);
        }
      })();
    },
    []
  );

  const addSongToPlaylist = useCallback(
    (playlistId: string, song: Song) => {
      let nextSongsForApi: string[] | null = null;

      setPlaylists((old) =>
        old.map((playlist) => {
          if (playlist.id !== playlistId) return playlist;
          if (playlist.songs.includes(song.id)) return playlist;

          const updatedSongs = [...playlist.songs, song.id];
          nextSongsForApi = updatedSongs;

          return {
            ...playlist,
            songs: updatedSongs,
          };
        })
      );

      if (!nextSongsForApi) return;

      const isDefaultPlaylist = defaultPlaylists.some(
        (playlist) => playlist.id === playlistId
      );
      if (isDefaultPlaylist) return;

      const targetId = resolveServerId(playlistId);

      void fetch(`/api/playlists/user/${encodeURIComponent(targetId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ songs: nextSongsForApi }),
      })
        .then((res) => {
          if (res.ok) setAuthenticated(true);
        })
        .catch((error) => {
          console.error("Add song to playlist sync error:", error);
        });
    },
    [resolveServerId]
  );

  const removeSongFromPlaylist = useCallback(
    (playlistId: string, songId: string) => {
      let nextSongsForApi: string[] | null = null;

      setPlaylists((old) =>
        old.map((playlist) => {
          if (playlist.id !== playlistId) return playlist;
          const updatedSongs = playlist.songs.filter((id) => id !== songId);
          nextSongsForApi = updatedSongs;
          return {
            ...playlist,
            songs: updatedSongs,
          };
        })
      );

      if (!nextSongsForApi) return;

      const isDefaultPlaylist = defaultPlaylists.some(
        (playlist) => playlist.id === playlistId
      );
      if (isDefaultPlaylist) return;

      const targetId = resolveServerId(playlistId);

      void fetch(`/api/playlists/user/${encodeURIComponent(targetId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ songs: nextSongsForApi }),
      })
        .then((res) => {
          if (res.ok) setAuthenticated(true);
        })
        .catch((error) => {
          console.error("Remove song from playlist sync error:", error);
        });
    },
    [resolveServerId]
  );

  const updatePlaylist = useCallback(
    (
      playlistId: string,
      updates: Partial<Pick<Playlist, "title" | "description" | "songs" | "public">>
    ) => {
      setPlaylists((old) =>
        old.map((playlist) =>
          playlist.id === playlistId ? { ...playlist, ...updates } : playlist
        )
      );

      const isDefaultPlaylist = defaultPlaylists.some(
        (playlist) => playlist.id === playlistId
      );
      if (isDefaultPlaylist) return;

      const targetId = resolveServerId(playlistId);

      void fetch(`/api/playlists/user/${encodeURIComponent(targetId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(updates),
      })
        .then((res) => {
          if (res.ok) setAuthenticated(true);
        })
        .catch((error) => {
          console.error("Update playlist sync error:", error);
        });
    },
    [resolveServerId]
  );

  const deletePlaylist = useCallback(
    (playlistId: string) => {
      const isDefaultPlaylist = defaultPlaylists.some(
        (playlist) => playlist.id === playlistId
      );
      if (isDefaultPlaylist) return;

      setPlaylists((old) =>
        old.filter((playlist) => playlist.id !== playlistId)
      );

      const targetId = resolveServerId(playlistId);

      void fetch(`/api/playlists/user/${encodeURIComponent(targetId)}`, {
        method: "DELETE",
        credentials: "include",
      })
        .then((res) => {
          if (res.ok) setAuthenticated(true);
        })
        .catch((error) => {
          console.error("Delete playlist sync error:", error);
        });
    },
    [resolveServerId]
  );

  return (
    <PlaylistContext.Provider
      value={{
        playlists,
        hydrated,
        authenticated,
        refreshPlaylists,
        createPlaylist,
        addSongToPlaylist,
        removeSongFromPlaylist,
        updatePlaylist,
        deletePlaylist,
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
