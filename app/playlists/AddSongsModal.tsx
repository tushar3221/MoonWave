"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";

import { songs as fallbackSongs } from "@/app/data/songs";
import { useCatalogue } from "@/app/context/CatalogueProvider";
import type { Song } from "@/app/types/song";

interface Props {
  open: boolean;
  onClose: () => void;
  onSelect: (song: Song) => void;
  existingSongIds?: string[];
}

export default function AddSongsModal({
  open,
  onClose,
  onSelect,
  existingSongIds = [],
}: Props) {
  if (!open) return null;

  return (
    <AddSongsModalBody
      onClose={onClose}
      onSelect={onSelect}
      existingSongIds={existingSongIds}
    />
  );
}

function AddSongsModalBody({
  onClose,
  onSelect,
  existingSongIds = [],
}: Omit<Props, "open">) {
  const { songs: catalogueSongs } = useCatalogue();
  const [query, setQuery] = useState("");

  const availableSongs = catalogueSongs.length > 0 ? catalogueSongs : fallbackSongs;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const filteredSongs = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return availableSongs;
    return availableSongs.filter(
      (song) =>
        song.title.toLowerCase().includes(trimmed) ||
        song.artist.toLowerCase().includes(trimmed) ||
        song.album.toLowerCase().includes(trimmed)
    );
  }, [availableSongs, query]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl border-violet-300/20 bg-gradient-to-b from-[#0d0a1c] via-[#080712] to-[#05050a] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.75),0_0_40px_rgba(124,58,237,0.16)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-violet-300/75">
              MoonWave Catalogue
            </p>
            <h2 className="mt-1 text-2xl font-black tracking-tight text-white sm:text-3xl">
              Add Songs
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Choose a track to add to this playlist.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.04] text-zinc-300 transition hover:border-violet-300/40 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="relative mt-5">
          <Search
            size={16}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by title, artist, or album..."
            className="w-full rounded-2xl bg-white/[0.04] py-2.5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-violet-400/50 focus:bg-white/[0.06]"
          />
        </div>

        <div className="mt-5 max-h-[400px] space-y-2.5 overflow-y-auto pr-1">
          {filteredSongs.length === 0 ? (
            <div className="rounded-2xl bg-white/[0.02] py-10 text-center text-sm text-zinc-400">
              No matching tracks found.
            </div>
          ) : (
            filteredSongs.map((song) => {
              const alreadyAdded = existingSongIds.includes(song.id);

              return (
                <button
                  key={song.id}
                  type="button"
                  onClick={() => {
                    onSelect(song);
                    onClose();
                  }}
                  className="flex w-full items-center justify-between gap-4 rounded-2xl bg-white/[0.02] p-3 text-left transition hover:border-violet-400/50 hover:bg-violet-500/10"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl"><Image src={song.image} alt={song.title} fill unoptimized sizes="56px" className="object-cover" /></span>

                    <div className="min-w-0">
                      <h3 className="truncate font-bold text-white">
                        {song.title}
                      </h3>
                      <p className="truncate text-sm text-zinc-400">
                        {song.artist} · {song.album}
                      </p>
                    </div>
                  </div>

                  {alreadyAdded && (
                    <span className="shrink-0 rounded-full border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium text-cyan-200">
                      In Playlist
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-white/[0.06] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-white/[0.12]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
