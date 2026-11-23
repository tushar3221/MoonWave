"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play, Sparkles } from "lucide-react";

import type { Song } from "@/app/types/song";
import { usePlayer } from "@/app/context/AudioProvider";
import { useSearchContext } from "./SearchProvider";

const VIOLET = "#8B5CF6";
const CYAN = "#06B6D4";

interface Props {
  song: Song;
}

export default function SearchResultCard({ song }: Props) {
  const { playSong, currentSong, isPlaying } = usePlayer();

  const {
    closeSearch,
    saveHistory,
    setQuery,
  } = useSearchContext();

  const active = currentSong?.id === song.id;

  const handleClick = async () => {
    saveHistory(song.title);
    setQuery("");
    closeSearch();

    await playSong(song);
  };

  return (
    <motion.button
      type="button"
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.985 }}
      onClick={handleClick}
      className="
        group relative flex w-full items-center gap-3
        overflow-hidden rounded-2xl border border-transparent
        p-3 text-left
        transition-all duration-200
        hover:border-white/[0.08]
        hover:bg-white/[0.045]
      "
    >
      {/* Hover atmosphere */}
      <div
        className="
          pointer-events-none absolute -left-16 top-1/2
          h-24 w-24 -translate-y-1/2 rounded-full
          opacity-0 blur-3xl transition-opacity duration-300
          group-hover:opacity-20
        "
        style={{ background: VIOLET }}
      />

      {/* Artwork */}
      <div className="relative shrink-0">
        <div
          className="pointer-events-none absolute -inset-1 rounded-[14px] opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-30"
          style={{ background: VIOLET }}
        />

        <div className="relative h-14 w-14 overflow-hidden rounded-xl border border-white/[0.10]">
          <Image
            src={song.image}
            alt={song.title}
            fill
            sizes="56px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>

        {active && (
          <span
            className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full border border-black"
            style={{ background: CYAN }}
          >
            <Sparkles size={8} className="text-black" />
          </span>
        )}
      </div>

      {/* Song identity */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h3
            className={`truncate text-[13px] font-semibold ${
              active ? "text-white" : "text-white/90"
            }`}
          >
            {song.title}
          </h3>

          {active && isPlaying && (
            <span
              className="shrink-0 text-[8px] font-bold uppercase tracking-[0.18em]"
              style={{ color: CYAN }}
            >
              Playing
            </span>
          )}
        </div>

        <p className="mt-0.5 truncate text-[11px] text-white/45">
          {song.artist}
        </p>

        <div className="mt-1 flex min-w-0 items-center gap-1.5 text-[9px] text-white/25">
          <span className="truncate">{song.album}</span>
          <span>•</span>
          <span className="shrink-0">{song.genre}</span>
        </div>
      </div>

      {/* Duration */}
      <span className="hidden shrink-0 text-[9px] tabular-nums text-white/25 sm:block">
        {formatDuration(song.duration)}
      </span>

      {/* Play orb */}
      <div
        className="
          flex h-9 w-9 shrink-0 items-center justify-center
          rounded-full border border-white/[0.08]
          bg-white/[0.035] text-white/45
          opacity-0 transition-all duration-200
          group-hover:opacity-100
        "
        style={{
          borderColor: active ? `${CYAN}45` : undefined,
          color: active ? CYAN : undefined,
          background: active ? `${CYAN}0d` : undefined,
        }}
      >
        <Play
          size={14}
          fill="currentColor"
          className="translate-x-[1px]"
        />
      </div>
    </motion.button>
  );
}

function formatDuration(seconds: number) {
  const safe = Math.max(0, Math.floor(seconds || 0));
  const minutes = Math.floor(safe / 60);
  const remaining = safe % 60;

  return `${minutes}:${remaining.toString().padStart(2, "0")}`;
}
