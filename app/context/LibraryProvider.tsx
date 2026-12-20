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

import { useAuth } from "./AuthContext";

import {
  loadDownloads,
  loadLibrary,
  saveDownloads,
  saveLibrary,
  loadFavoriteExperiences,
  saveFavoriteExperiences,
} from "../utils/libraryStorage";

type LibraryAction =
  | "addFavorite"
  | "removeFavorite"
  | "addDownload"
  | "removeDownload"
  | "addExperience"
  | "removeExperience";

type Snapshot = {
  favoriteSongIds: string[];
  downloadedSongIds: string[];
  favoriteExperienceIds: string[];
};

interface LibraryContextType {
  library: string[];
  downloadedSongs: string[];
  favoriteExperienceIds: string[];
  loading: boolean;
  error: string;
  isFavorite: (id: string) => boolean;
  addFavorite: (id: string) => void;
  removeFavorite: (id: string) => void;
  toggleFavorite: (id: string) => void;
  isDownloaded: (id: string) => boolean;
  toggleDownload: (id: string) => void;
  toggleExperienceFavorite: (id: string) => void;
  refreshLibrary: () => Promise<void>;
}

const LibraryContext =
  createContext<LibraryContextType | null>(null);

const EMPTY: Snapshot = {
  favoriteSongIds: [],
  downloadedSongIds: [],
  favoriteExperienceIds: [],
};

function normalize(data: Partial<Snapshot>): Snapshot {
  return {
    favoriteSongIds: data.favoriteSongIds ?? [],
    downloadedSongIds: data.downloadedSongIds ?? [],
    favoriteExperienceIds: data.favoriteExperienceIds ?? [],
  };
}

export function LibraryProvider({
  children,
}: {
  children: ReactNode;
}) {
  const { user, loading: authLoading } = useAuth();

  const scope = authLoading
    ? "loading"
    : user
      ? `user:${user.id}`
      : "guest";

  const [state, setState] = useState<{
    scope: string;
    data: Snapshot;
  }>({ scope: "", data: EMPTY });

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);

  const generation = useRef(0);
  const pending = useRef(false);

  const refreshLibrary = useCallback(async () => {
    const request = ++generation.current;

    setBusy(true);
    setError("");

    if (scope === "loading") return;

    try {
      let data: Snapshot;

      if (scope === "guest") {
        data = {
          favoriteSongIds: loadLibrary(),
          downloadedSongIds: loadDownloads(),
          favoriteExperienceIds: loadFavoriteExperiences(),
        };
      } else {
        const response = await fetch("/api/library", {
          cache: "no-store",
          credentials: "same-origin",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error("Unable to load your library.");
        }

        data = normalize(result);
      }

      if (generation.current === request) {
        setState({ scope, data });
      }
    } catch (err) {
      if (generation.current === request) {
        setState({ scope, data: EMPTY });
        setError(
          err instanceof Error
            ? err.message
            : "Library unavailable."
        );
      }
    } finally {
      if (generation.current === request) {
        setBusy(false);
      }
    }
  }, [scope]);

  useEffect(() => {
    let cancelled = false;
    const requestGeneration = generation;

    void Promise.resolve().then(() => {
      if (!cancelled) void refreshLibrary();
    });

    return () => {
      cancelled = true;
      requestGeneration.current++;
    };
  }, [refreshLibrary]);

  const data = state.scope === scope
    ? state.data
    : EMPTY;

  const loading =
    authLoading || busy || state.scope !== scope;

  const applyAction = useCallback(
    async (id: string, action: LibraryAction) => {
      if (loading || pending.current) return;

      const request = generation.current;

      pending.current = true;
      setError("");

      try {
        let next: Snapshot;

        if (scope === "guest") {
          const field =
            action === "addExperience" ||
            action === "removeExperience"
              ? "favoriteExperienceIds"
              : action === "addDownload" ||
                  action === "removeDownload"
                ? "downloadedSongIds"
                : "favoriteSongIds";

          const current = data[field];

          next = {
            ...data,
            [field]: action.startsWith("add")
              ? [...new Set([...current, id])]
              : current.filter(item => item !== id),
          };

          saveLibrary(next.favoriteSongIds);
          saveDownloads(next.downloadedSongIds);
          saveFavoriteExperiences(
            next.favoriteExperienceIds
          );
        } else {
          const response = await fetch("/api/library", {
            method: "POST",
            credentials: "same-origin",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              songId: id,
              action,
            }),
          });

          const result = await response.json();

          if (!response.ok || !result.success) {
            throw new Error(
              result.message || "Unable to save library."
            );
          }

          next = normalize(result);
        }

        if (generation.current === request) {
          setState({ scope, data: next });
        }
      } catch (err) {
        if (generation.current === request) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to save library."
          );
        }
      } finally {
        pending.current = false;
      }
    },
    [data, loading, scope]
  );

  const isFavorite = useCallback(
    (id: string) => data.favoriteSongIds.includes(id),
    [data.favoriteSongIds]
  );

  const isDownloaded = useCallback(
    (id: string) => data.downloadedSongIds.includes(id),
    [data.downloadedSongIds]
  );

  const addFavorite = (id: string) =>
    void applyAction(id, "addFavorite");

  const removeFavorite = (id: string) =>
    void applyAction(id, "removeFavorite");

  const toggleFavorite = (id: string) =>
    void applyAction(
      id,
      isFavorite(id) ? "removeFavorite" : "addFavorite"
    );

  const toggleDownload = (id: string) =>
    void applyAction(
      id,
      isDownloaded(id) ? "removeDownload" : "addDownload"
    );

  const toggleExperienceFavorite = (id: string) =>
    void applyAction(
      id,
      data.favoriteExperienceIds.includes(id)
        ? "removeExperience"
        : "addExperience"
    );

  return (
    <LibraryContext.Provider
      value={{
        library: data.favoriteSongIds,
        downloadedSongs: data.downloadedSongIds,
        favoriteExperienceIds: data.favoriteExperienceIds,
        loading,
        error,
        isFavorite,
        addFavorite,
        removeFavorite,
        toggleFavorite,
        isDownloaded,
        toggleDownload,
        toggleExperienceFavorite,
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
    throw new Error(
      "useLibrary must be used inside LibraryProvider."
    );
  }

  return context;
}
