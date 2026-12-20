"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  Heart,
  MoreHorizontal,
  Clock3,
  Download,
} from "lucide-react";

import type { Song } from "@/app/types/song";
import { usePlayer } from "@/app/context/AudioProvider";
import { useLibrary } from "@/app/context/LibraryProvider";

interface LibrarySongListProps {
  songs: Song[];
  emptyTitle?: string;
  emptyDescription?: string;
}

export default function LibrarySongList({
  songs,
  emptyTitle = "Nothing here yet",
  emptyDescription = "Your music will appear here when it becomes available.",
}: LibrarySongListProps) {
  const {
    currentSong,
    becaliveExperience,
    isPlaying,
    playSong,
    togglePlay,
  } = usePlayer();

  const {
    isFavorite,
    toggleFavorite,
    isDownloaded,
    toggleDownload,
  } = useLibrary();

  if (songs.length === 0) {
    return (
      <div className="flex min-h-[250px] items-center justify-center rounded-[28px] border-white/[0.07] bg-white/[0.025] px-6 text-center shadow-[0_25px_80px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
        <div>
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border-white/[0.07] bg-white/[0.04]">
            <MusicIcon />
          </div>

          <h3 className="mt-5 text-xl font-bold tracking-[-0.02em] text-white">
            {emptyTitle}
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-white/35">
            {emptyDescription}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[28px] border-white/[0.07] bg-white/[0.02] shadow-[0_30px_90px_rgba(0,0,0,0.25)] backdrop-blur-2xl">
      {/* Table header */}
      <div className="hidden grid-cols-[42px_minmax(220px,1.7fr)_minmax(140px,1fr)_110px_90px] items-center gap-4 border-white/[0.06] px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.22em] text-white/25 md:grid">
        <span>#</span>
        <span>Track</span>
        <span>Album</span>
        <span>Genre</span>
        <span className="text-right">Time</span>
      </div>

      <div className="divide-y divide-white/[0.045]">
        {songs.map((song, index) => {
          const active = currentSong.id === song.id && (song.id !== "becalive" || becaliveExperience.id === "master");
          const playing = active && isPlaying;
          const liked = isFavorite(song.id);
          const downloaded = isDownloaded(song.id);

          return (
            <motion.div
              key={song.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: Math.min(index * 0.035, 0.2),
              }}
              whileHover={{ backgroundColor: "rgba(255,255,255,0.035)" }}
              className={`group relative grid items-center gap-4 px-4 py-3.5 transition md:grid-cols-[42px_minmax(220px,1.7fr)_minmax(140px,1fr)_110px_90px] md:px-5 ${
                active
                  ? "bg-violet-500/[0.045]"
                  : ""
              }`}
            >
              {/* Active glow */}
              {active && (
                <div className="pointer-events-none absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-violet-400 via-fuchsia-400 to-cyan-400" />
              )}

              {/* Number / play */}
              <button
                type="button"
                onClick={() => {
                  if (active) {
                    togglePlay();
                  } else {
                    playSong(song);
                  }
                }}
                aria-label={
                  playing
                    ? `Pause ${song.title}`
                    : `Play ${song.title}`
                }
                className="relative flex h-9 w-9 items-center justify-center rounded-lg text-white/25 transition hover:bg-white/[0.06] hover:text-white"
              >
                <span
                  className={`text-xs transition-opacity ${
                    playing || active
                      ? "opacity-0"
                      : "group-hover:opacity-0"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span
                  className={`absolute inset-0 flex items-center justify-center transition-opacity ${
                    playing || active
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-100"
                  }`}
                >
                  {playing ? (
                    <Pause
                      size={15}
                      fill="currentColor"
                    />
                  ) : (
                    <Play
                      size={15}
                      fill="currentColor"
                      className="ml-0.5"
                    />
                  )}
                </span>
              </button>

              {/* Track */}
              <button
                type="button"
                onClick={() => playSong(song)}
                className="flex min-w-0 items-center gap-3 text-left"
              >
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border-white/[0.07] bg-white/[0.04]">
                  <Image
                    src={song.image}
                    alt={song.title}
                    fill
                    sizes="48px"
                    className={`object-cover transition duration-500 ${
                      playing
                        ? "scale-105"
                        : "group-hover:scale-105"
                    }`}
                  />

                  <div className="absolute inset-0 bg-black/15" />
                </div>

                <div className="min-w-0">
                  <p
                    className={`truncate text-sm font-semibold tracking-[-0.01em] ${
                      active
                        ? "text-violet-200"
                        : "text-white"
                    }`}
                  >
                    {song.title}
                  </p>

                  <p className="mt-1 truncate text-xs text-white/35">
                    {song.artist}
                  </p>
                </div>
              </button>

              {/* Album */}
              <button
                type="button"
                onClick={() => playSong(song)}
                className="hidden min-w-0 text-left md:block"
              >
                <span className="block truncate text-xs text-white/35 transition group-hover:text-white/55">
                  {song.album}
                </span>
              </button>

              {/* Genre */}
              <span className="hidden truncate text-[10px] font-medium uppercase tracking-[0.12em] text-white/25 md:block">
                {song.genre}
              </span>

              {/* Controls */}
              <div className="ml-auto flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => toggleFavorite(song.id)}
                  aria-label={
                    liked
                      ? `Unlike ${song.title}`
                      : `Like ${song.title}`
                  }
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                    liked
                      ? "text-fuchsia-300"
                      : "text-white/20 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  <Heart
                    size={15}
                    fill={
                      liked
                        ? "currentColor"
                        : "none"
                    }
                  />
                </button>

                <button
                  type="button"
                  onClick={() => toggleDownload(song.id)}
                  aria-label={
                    downloaded
                      ? `Remove ${song.title} from downloads`
                      : `Download ${song.title}`
                  }
                  className={`hidden h-8 w-8 items-center justify-center rounded-full transition sm:flex ${
                    downloaded
                      ? "text-cyan-300"
                      : "text-white/20 hover:bg-white/[0.06] hover:text-cyan-200"
                  }`}
                >
                  <Download size={14} />
                </button>

                <span className="hidden min-w-[48px] justify-end text-right text-[11px] tabular-nums text-white/30 sm:flex">
                  <Clock3
                    size={12}
                    className="mr-1.5 mt-0.5"
                  />
                  {song.durationLabel}
                </span>

                <button
                  type="button"
                  aria-label={`More options for ${song.title}`}
                  className="hidden h-8 w-8 items-center justify-center rounded-full text-white/20 transition hover:bg-white/[0.06] hover:text-white lg:flex"
                >
                  <MoreHorizontal size={16} />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function MusicIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className="text-white/35"
    >
      <path d="M9 18V5l10-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="16" cy="16" r="3" />
    </svg>
  );
}
