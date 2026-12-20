"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  Heart,
  Download,
  Clock3,
  ChevronRight,
} from "lucide-react";

import { songs } from "@/app/data/songs";
import { artists } from "@/app/data/artists";
import { usePlayer } from "@/app/context/AudioProvider";
import { useLibrary } from "@/app/context/LibraryProvider";

export default function PopularSongs() {
  const {
    currentSong,
    becaliveExperience,
    isPlaying,
    playSong,
    togglePlay,
  } = usePlayer();

  const {
    library: likedSongs,
    downloadedSongs,
    toggleFavorite,
    toggleDownload,
  } = useLibrary();

  const artist = artists[0];

  const artistSongs = artist.songs
    .map((id) => songs.find((song) => song.id === id))
    .filter(Boolean) as typeof songs;

  const popularSongs = artistSongs.slice(0, 6);

  return (
    <section className="space-y-7">
      <div className="flex items-end justify-between gap-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-violet-300/60">
            MoonWave catalog
          </p>

          <div className="mt-2 flex items-center gap-2">
            <h2 className="text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl">
              Popular Songs
            </h2>

            <ChevronRight
              size={22}
              className="text-white/25"
            />
          </div>
        </div>

        <span className="text-xs font-semibold text-white/25">
          {popularSongs.length} tracks
        </span>
      </div>

      <div className="space-y-2">
        {popularSongs.map((song, index) => {
          const active = currentSong?.id === song.id && (song.id !== "becalive" || becaliveExperience.id === "master");
          const liked = likedSongs.includes(song.id);
          const downloaded = downloadedSongs.includes(song.id);

          const handlePlay = () => {
            if (active) {
              togglePlay();
            } else {
              playSong(song);
            }
          };

          return (
            <motion.div
              key={song.id}
              whileHover={{ x: 3 }}
              className={`group rounded-2xl border transition ${
                active
                  ? "border-violet-500/30 bg-violet-500/[0.08]"
                  : "border-white/[0.07] bg-white/[0.025] hover:border-white/10 hover:bg-white/[0.045]"
              }`}
            >
              <div className="grid min-h-[82px] grid-cols-[42px_56px_1fr_auto] items-center gap-3 px-3 py-3 sm:grid-cols-[48px_64px_1fr_auto] sm:px-4">

                {/* Number / Play */}
                <button
                  type="button"
                  onClick={handlePlay}
                  aria-label={`Play ${song.title}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-white/30 transition hover:bg-white/10 hover:text-white"
                >
                  {active && isPlaying ? (
                    <Pause
                      size={17}
                      fill="currentColor"
                      className="text-violet-300"
                    />
                  ) : (
                    <>
                      <span className="text-sm font-bold group-hover:hidden">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <Play
                        size={16}
                        fill="currentColor"
                        className="hidden group-hover:block"
                      />
                    </>
                  )}
                </button>

                {/* Artwork */}
                <button
                  type="button"
                  onClick={handlePlay}
                  className="relative h-14 w-14 overflow-hidden rounded-xl sm:h-16 sm:w-16"
                >
                  <Image
                    src={song.image}
                    alt={song.title}
                    fill
                    sizes="64px"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-black/10" />
                </button>

                {/* Info */}
                <button
                  type="button"
                  onClick={handlePlay}
                  className="min-w-0 text-left"
                >
                  <h3
                    className={`truncate text-sm font-bold sm:text-base ${
                      active
                        ? "text-violet-200"
                        : "text-white"
                    }`}
                  >
                    {song.title}
                  </h3>

                  <p className="mt-1 truncate text-xs text-white/35 sm:text-sm">
                    {song.artist}
                  </p>

                  <p className="mt-1 truncate text-[9px] font-semibold uppercase tracking-[0.15em] text-white/20">
                    {song.album}
                  </p>
                </button>

                {/* Controls */}
                <div className="flex items-center gap-1">

                  <button
                    type="button"
                    onClick={() => toggleFavorite(song.id)}
                    aria-label={
                      liked
                        ? `Unlike ${song.title}`
                        : `Like ${song.title}`
                    }
                    className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
                      liked
                        ? "text-fuchsia-300"
                        : "text-white/25 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    <Heart
                      size={16}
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
                    className={`hidden h-9 w-9 items-center justify-center rounded-full transition sm:flex ${
                      downloaded
                        ? "text-cyan-300"
                        : "text-white/20 hover:bg-white/[0.06] hover:text-cyan-200"
                    }`}
                  >
                    <Download size={15} />
                  </button>

                  <span className="hidden min-w-[52px] items-center justify-end gap-1 text-right text-[11px] tabular-nums text-white/25 md:flex">
                    <Clock3 size={12} />
                    {song.durationLabel}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
