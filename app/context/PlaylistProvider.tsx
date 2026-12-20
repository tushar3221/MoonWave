"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { Song } from "../types/song";
import type { Playlist } from "../types/playlist";
import { playlists as defaultPlaylists } from "../data/playlists";
import { useAuth } from "./AuthContext";

type PlaylistUpdates = Partial<Pick<Playlist, "title" | "description" | "songs" | "public">>;

interface PlaylistContextType {
  playlists: Playlist[];
  hydrated: boolean;
  authenticated: boolean;
  pending: boolean;
  error: string;
  refreshPlaylists: () => Promise<void>;
  createPlaylist: (name: string) => Promise<boolean>;
  addSongToPlaylist: (playlistId: string, song: Song) => Promise<boolean>;
  removeSongFromPlaylist: (playlistId: string, songId: string) => Promise<boolean>;
  updatePlaylist: (playlistId: string, updates: PlaylistUpdates) => Promise<boolean>;
  deletePlaylist: (playlistId: string) => Promise<boolean>;
}

const PlaylistContext = createContext<PlaylistContextType | null>(null);
const GUEST_KEY = "moonwave-playlists-guest-v2";

export function isOfficialPlaylist(id: string) {
  return defaultPlaylists.some((playlist) => playlist.id === id);
}

function personalOnly(items: Playlist[]) {
  return items.filter((item) => !isOfficialPlaylist(item.id));
}

function readGuestPlaylists(): Playlist[] {
  const raw = localStorage.getItem(GUEST_KEY);
  if (!raw) return [];
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) throw new Error("Unable to read your local playlists.");
  return personalOnly(parsed as Playlist[]);
}

async function request(path: string, init?: RequestInit) {
  const response = await fetch(path, {
    cache: "no-store",
    credentials: "same-origin",
    ...init,
  });
  const payload = await response.json().catch(() => null);
  if (!response.ok || payload?.success === false) {
    throw new Error(payload?.message || "Playlist request failed. Please try again.");
  }
  return payload;
}

type Snapshot = {
  scope: string | null;
  generation: number;
  hydrated: boolean;
  pending: boolean;
  error: string;
  personal: Playlist[];
};

const INITIAL: Snapshot = {
  scope: null, generation: 0, hydrated: false, pending: false, error: "", personal: [],
};

export function PlaylistProvider({ children }: { children: React.ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const scope = authLoading ? null : user ? `user:${user.id}` : "guest";
  const authenticated = Boolean(scope && scope !== "guest");
  const creatorName = user?.displayName || "You";
  const [snapshot, setSnapshot] = useState<Snapshot>(INITIAL);
  const sequence = useRef(0);
  const lock = useRef<{ scope: string; generation: number } | null>(null);
  const activeRequest = useRef<{ scope: string; generation: number } | null>(null);

  const refreshPlaylists = useCallback(async () => {
    if (!scope) {
      activeRequest.current = null;
      return;
    }
    if (lock.current?.scope === scope && lock.current.generation === activeRequest.current?.generation) return;
    const generation = ++sequence.current;
    activeRequest.current = { scope, generation };
    setSnapshot({ ...INITIAL, scope, generation });

    try {
      let personal: Playlist[];
      if (scope === "guest") {
        personal = readGuestPlaylists();
      } else {
        const payload = await request("/api/playlists/user");
        if (!Array.isArray(payload?.data)) throw new Error("Unable to load your playlists.");
        personal = personalOnly(payload.data as Playlist[]);
      }
      setSnapshot((old) => old.generation === generation
        ? { ...old, hydrated: true, personal }
        : old);
    } catch (error) {
      setSnapshot((old) => old.generation === generation
        ? { ...old, error: error instanceof Error ? error.message : "Unable to load playlists." }
        : old);
    }
  }, [scope]);

  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (active) void refreshPlaylists();
    });
    return () => { active = false; };
  }, [refreshPlaylists]);

  const ready = scope !== null && snapshot.scope === scope && snapshot.hydrated;
  const personal = ready ? snapshot.personal : [];
  const playlists = [...defaultPlaylists, ...personal];

  // Serialize writes and commit only after local storage or the server succeeds.
  // A completed request from a previous account cannot overwrite the current view.
  const mutate = useCallback(async (
    operation: (items: Playlist[], remote: boolean) => Promise<Playlist[]>
  ): Promise<boolean> => {
    if (!scope || snapshot.scope !== scope || !snapshot.hydrated || activeRequest.current?.generation !== snapshot.generation || (lock.current?.scope === scope && lock.current.generation === snapshot.generation)) {
      return false;
    }
    const token = { scope, generation: snapshot.generation };
    lock.current = token;
    setSnapshot((old) => old.generation === token.generation ? { ...old, pending: true, error: "" } : old);
    try {
      const next = await operation(snapshot.personal, scope !== "guest");
      if (scope === "guest") localStorage.setItem(GUEST_KEY, JSON.stringify(next));
      setSnapshot((old) => old.generation === token.generation
        ? { ...old, personal: next, pending: false }
        : old);
      return true;
    } catch (error) {
      setSnapshot((old) => old.generation === token.generation
        ? { ...old, pending: false, error: error instanceof Error ? error.message : "Unable to save playlist." }
        : old);
      return false;
    } finally {
      if (lock.current === token) lock.current = null;
    }
  }, [scope, snapshot]);

  const createPlaylist = useCallback((name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return Promise.resolve(false);
    return mutate(async (items, remote) => {
      const entry: Playlist = {
        id: crypto.randomUUID(),
        title: trimmed,
        description: "My MoonWave playlist",
        cover: "/covers/becalive-official.png",
        creator: creatorName,
        followers: "0",
        public: false,
        theme: { primary: "#7C3AED", secondary: "#2563EB", accent: "#FFFFFF" },
        songs: [],
      };
      if (!remote) return [...items, entry];
      const payload = await request("/api/playlists/user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: entry.title, description: entry.description,
          cover: entry.cover, public: entry.public, songs: [],
        }),
      });
      if (!payload?.data?.id) throw new Error("Playlist creation was not confirmed.");
      return [...items, payload.data as Playlist];
    });
  }, [mutate, creatorName]);

  const edit = useCallback((
    playlistId: string, getUpdates: (playlist: Playlist) => PlaylistUpdates
  ) => {
    if (isOfficialPlaylist(playlistId)) return Promise.resolve(false);
    return mutate(async (items, remote) => {
      const target = items.find((item) => item.id === playlistId);
      if (!target) throw new Error("Playlist not found.");
      const updates = getUpdates(target);
      if (remote) {
        await request(`/api/playlists/user/${encodeURIComponent(playlistId)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updates),
        });
      }
      return items.map((item) => item.id === playlistId ? { ...item, ...updates } : item);
    });
  }, [mutate]);

  const addSongToPlaylist = useCallback((playlistId: string, song: Song) =>
    edit(playlistId, (playlist) => ({ songs: Array.from(new Set([...playlist.songs, song.id])) }))
  , [edit]);

  const removeSongFromPlaylist = useCallback((playlistId: string, songId: string) =>
    edit(playlistId, (playlist) => ({ songs: playlist.songs.filter((id) => id !== songId) }))
  , [edit]);

  const updatePlaylist = useCallback((playlistId: string, updates: PlaylistUpdates) =>
    edit(playlistId, () => updates)
  , [edit]);

  const deletePlaylist = useCallback((playlistId: string) => {
    if (isOfficialPlaylist(playlistId)) return Promise.resolve(false);
    return mutate(async (items, remote) => {
      if (!items.some((item) => item.id === playlistId)) throw new Error("Playlist not found.");
      if (remote) await request(`/api/playlists/user/${encodeURIComponent(playlistId)}`, { method: "DELETE" });
      return items.filter((item) => item.id !== playlistId);
    });
  }, [mutate]);

  return (
    <PlaylistContext.Provider value={{
      playlists,
      hydrated: ready,
      authenticated,
      pending: snapshot.scope === scope && snapshot.pending,
      error: snapshot.scope === scope ? snapshot.error : "",
      refreshPlaylists,
      createPlaylist,
      addSongToPlaylist,
      removeSongFromPlaylist,
      updatePlaylist,
      deletePlaylist,
    }}>
      {children}
    </PlaylistContext.Provider>
  );
}

export function usePlaylists() {
  const context = useContext(PlaylistContext);
  if (!context) throw new Error("usePlaylists must be used inside PlaylistProvider.");
  return context;
}
