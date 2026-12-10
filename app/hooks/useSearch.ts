"use client";

import { useEffect, useMemo, useState } from "react";

import { songs as fallbackSongs } from "@/app/data/songs";
import { searchSongs } from "@/app/utils/searchSongs";
import { useCatalogue } from "@/app/context/CatalogueProvider";
import type { Song } from "@/app/types/song";

export function useSearch() {
  const { songs: dbSongs } = useCatalogue();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  const catalogSongs = useMemo(() => {
    const combined = [...dbSongs, ...fallbackSongs];
    const seen = new Set<string>();
    return combined.filter((song) => {
      if (!song?.id || seen.has(song.id)) return false;
      seen.add(song.id);
      return true;
    });
  }, [dbSongs]);

  const results: Song[] = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      return catalogSongs;
    }
    const matched = searchSongs(catalogSongs, trimmed);
    if (matched.length > 0) return matched;
    const q = trimmed.toLowerCase();
    return catalogSongs.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.artist.toLowerCase().includes(q) ||
        s.album.toLowerCase().includes(q) ||
        (s.genre || "").toLowerCase().includes(q)
    );
  }, [catalogSongs, query]);

  const openSearch = () => setOpen(true);
  const closeSearch = () => setOpen(false);

  const saveHistory = (text: string) => {
    const value = text.trim();
    if (!value) return;
    setHistory((old) => [value, ...old.filter((item) => item !== value)].slice(0, 10));
  };

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return {
    query,
    setQuery,
    open,
    openSearch,
    closeSearch,
    results,
    history,
    saveHistory,
  };
}
