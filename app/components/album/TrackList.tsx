"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  Heart,
  Download,
  AudioLines,
} from "lucide-react";

import { albums } from "@/app/data/albums";
import { songs } from "@/app/data/songs";
import { usePlayer } from "@/app/context/AudioProvider";
import { useLibrary } from "@/app/context/LibraryProvider";

export default function TrackList() {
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

  const album = albums[0];

  const albumSongs = album.songs
    .map((id) => songs.find((song) => song.id === id))
    .filter((song): song is (typeof songs)[number] => Boolean(song));

  const totalSeconds = albumSongs.reduce(
    (total, song) => total + song.duration,
    0
  );

  const totalDuration = `${Math.floor(totalSeconds / 60)}:${String(
    totalSeconds % 60
  ).padStart(2, "0")}`;

  return (
    <section id="album-tracks" className="min-w-0 scroll-mt-28">
      <div className="mb-3 grid grid-cols-[34px_minmax(0,1fr)_65px_68px] items-center px-3 text-[9px] font-bold uppercase tracking-[0.2em] text-white/35 sm:grid-cols-[38px_minmax(0,1fr)_minmax(65px,90px)_65px_75px]">
        <span>#</span>
        <span>Title</span>
        <span className="hidden text-center sm:block">Streams</span>
        <span className="text-right">Duration</span>
        <span className="text-right">Actions</span>
      </div>

      <div className="overflow-hidden rounded-[23px] border-violet-300/25 bg-[#0b0814]/90 p-2 shadow-[0_18px_55px_rgba(0,0,0,.28)] backdrop-blur-xl">
        {albumSongs.map((song, index) => {
          const active = currentSong?.id === song.id && (song.id !== "becalive" || becaliveExperience.id === "master");
          const playing = active && isPlaying;
          const liked = likedSongs.includes(song.id);
          const downloaded = downloadedSongs.includes(song.id);

          const handlePlay = () => {
            if (active) togglePlay();
            else playSong(song);
          };

          return (
            <motion.div
              key={song.id}
              whileHover={{ x: 2 }}
              className={`grid min-h-[76px] grid-cols-[34px_minmax(0,1fr)_65px_68px] items-center gap-1 rounded-[15px] border-b border-white/[0.055] px-2 transition sm:grid-cols-[38px_minmax(0,1fr)_minmax(65px,90px)_65px_75px] sm:px-3 ${
                active
                  ? "border-violet-300/60 bg-gradient-to-r from-violet-600/30 via-fuchsia-500/10 to-transparent shadow-[0_0_22px_rgba(168,85,247,.15)]"
                  : "hover:bg-white/[0.045]"
              }`}
            >
              <button
                type="button"
                onClick={handlePlay}
                aria-label={playing ? `Pause ${song.title}` : `Play ${song.title}`}
                className="flex h-8 w-8 items-center justify-center rounded-full text-white/55 transition hover:bg-fuchsia-500/20 hover:text-fuchsia-200"
              >
                {playing ? (
                  <Pause size={16} fill="currentColor" />
                ) : active ? (
                  <Play size={16} fill="currentColor" />
                ) : (
                  <span className="text-[11px] font-bold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={handlePlay}
                className="flex min-w-0 items-center gap-2.5 text-left"
              >
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                  <Image src={song.image} alt={song.title} fill unoptimized sizes="40px" className="object-cover" />
                </div>

                <div className="min-w-0">
                  <p
                    className={`truncate text-[12px] font-bold sm:text-[13px] ${
                      active ? "text-fuchsia-200" : "text-white"
                    }`}
                  >
                    {song.title}
                  </p>
                  <p className="mt-1 truncate text-[10px] text-white/40">
                    {song.artist}
                  </p>
                </div>
              </button>

              <div className="hidden items-center justify-center sm:flex">
                {active ? (
                  <AudioLines size={18} className="text-fuchsia-300" />
                ) : (
                  <span className="text-[11px] text-white/45">
                    {song.streams}
                  </span>
                )}
              </div>

              <span className="text-right text-[11px] tabular-nums text-white/60">
                {song.durationLabel}
              </span>

              <div className="flex items-center justify-end gap-0">
                <button
                  type="button"
                  onClick={() => toggleFavorite(song.id)}
                  aria-label={liked ? `Unlike ${song.title}` : `Like ${song.title}`}
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                    liked ? "text-fuchsia-300" : "text-white/40 hover:text-white"
                  }`}
                >
                  <Heart size={16} fill={liked ? "currentColor" : "none"} />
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
                      : "text-white/40 hover:text-cyan-200"
                  }`}
                >
                  <Download size={15} />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 text-[10px] text-white/40">
        <span>{albumSongs.length} tracks in this release</span>
        <span>{totalDuration} combined playable time</span>
      </div>
    </section>
  );
}
