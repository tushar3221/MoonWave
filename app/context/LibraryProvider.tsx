"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  loadDownloads,
  loadLibrary,
  saveDownloads,
  saveLibrary,
} from "../utils/libraryStorage";

interface LibraryContextType {
  library: string[];
  downloadedSongs: string[];
  loading: boolean;
  isFavorite: (id: string) => boolean;
  addFavorite: (id: string) => void;
  removeFavorite: (id: string) => void;
  toggleFavorite: (id: string) => void;
  isDownloaded: (id: string) => boolean;
  toggleDownload: (id: string) => void;
  refreshLibrary: () => Promise<void>;
}

const LibraryContext = createContext<LibraryContextType | null>(null);

async function fetchLibrarySnapshot(): Promise<{
  authenticated: boolean;
  favoriteSongIds: string[];
  downloadedSongIds: string[];
}> {
  try {
    const response = await fetch("/api/library", { cache: "no-store" });
    if (response.ok) {
      const data = await response.json();
      if (data.success && Array.isArray(data.favoriteSongIds)) {
        const favoriteSongIds = data.favoriteSongIds;
        const downloadedSongIds = Array.isArray(data.downloadedSongIds)
          ? data.downloadedSongIds
          : [];
        saveLibrary(favoriteSongIds);
        saveDownloads(downloadedSongIds);
        return {
          authenticated: true,
          favoriteSongIds,
          downloadedSongIds,
        };
      }
    }
  } catch {
    // Fall back to local storage when offline or unauthenticated
  }

  return {
    authenticated: false,
    favoriteSongIds: loadLibrary(),
    downloadedSongIds: loadDownloads(),
  };
}

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [library, setLibrary] = useState<string[]>([]);
  const [downloadedSongs, setDownloadedSongs] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  const refreshLibrary = useCallback(async () => {
    setLoading(true);
    const snapshot = await fetchLibrarySnapshot();
    setAuthenticated(snapshot.authenticated);
    setLibrary(snapshot.favoriteSongIds);
    setDownloadedSongs(snapshot.downloadedSongIds);
    setLoading(false);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function hydrateLibrary() {
      const snapshot = await fetchLibrarySnapshot();
      if (cancelled) return;
      setAuthenticated(snapshot.authenticated);
      setLibrary(snapshot.favoriteSongIds);
      setDownloadedSongs(snapshot.downloadedSongIds);
      setLoading(false);
    }

    void hydrateLibrary();

    return () => {
      cancelled = true;
    };
  }, []);

  const syncAction = useCallback(
    async (
      songId: string,
      action: "addFavorite" | "removeFavorite" | "addDownload" | "removeDownload"
    ) => {
      if (!authenticated) return;
      try {
        const response = await fetch("/api/library", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ songId, action }),
        });
        if (response.ok) {
          const data = await response.json();
          if (data.success && Array.isArray(data.favoriteSongIds)) {
            const nextDownloads = Array.isArray(data.downloadedSongIds)
              ? data.downloadedSongIds
              : [];
            setLibrary(data.favoriteSongIds);
            setDownloadedSongs(nextDownloads);
            saveLibrary(data.favoriteSongIds);
            saveDownloads(nextDownloads);
          }
        }
      } catch (error) {
        console.error("Library sync error:", error);
      }
    },
    [authenticated]
  );

  const isFavorite = useCallback(
    (id: string) => library.includes(id),
    [library]
  );

  const addFavorite = useCallback(
    (id: string) => {
      setLibrary((old) => {
        if (old.includes(id)) return old;
        const next = [...old, id];
        saveLibrary(next);
        return next;
      });
      void syncAction(id, "addFavorite");
    },
    [syncAction]
  );

  const removeFavorite = useCallback(
    (id: string) => {
      setLibrary((old) => {
        const next = old.filter((songId) => songId !== id);
        saveLibrary(next);
        return next;
      });
      void syncAction(id, "removeFavorite");
    },
    [syncAction]
  );

  const toggleFavorite = useCallback(
    (id: string) => {
      if (library.includes(id)) {
        removeFavorite(id);
      } else {
        addFavorite(id);
      }
    },
    [library, addFavorite, removeFavorite]
  );

  const isDownloaded = useCallback(
    (id: string) => downloadedSongs.includes(id),
    [downloadedSongs]
  );

  const toggleDownload = useCallback(
    (id: string) => {
      const exists = downloadedSongs.includes(id);
      setDownloadedSongs((old) => {
        const next = exists
          ? old.filter((songId) => songId !== id)
          : [...old, id];
        saveDownloads(next);
        return next;
      });
      void syncAction(id, exists ? "removeDownload" : "addDownload");
    },
    [downloadedSongs, syncAction]
  );

  return (
    <LibraryContext.Provider
      value={{
        library,
        downloadedSongs,
        loading,
        isFavorite,
        addFavorite,
        removeFavorite,
        toggleFavorite,
        isDownloaded,
        toggleDownload,
        refreshLibrary,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const context = useContext(LibraryContext);

  if (!context) {
    throw new Error("useLibrary must be used inside LibraryProvider.");
  }

  return context;
}
