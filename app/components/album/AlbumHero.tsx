
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Play,
  Shuffle,
  Heart,
  Download,
  CheckCircle,
  Music2,
  Clock3,
  Headphones,
  CalendarDays,
} from "lucide-react";

import { albums } from "@/app/data/albums";
import { songs } from "@/app/data/songs";
import { usePlayer } from "@/app/context/AudioProvider";

export default function AlbumHero() {
  const { playPlaylist } = usePlayer();

  const album = albums[0];

  const albumSongs = album.songs
    .map((id) => songs.find((song) => song.id === id))
    .filter(
      (song): song is (typeof songs)[number] => Boolean(song)
    );

  const totalSeconds = albumSongs.reduce(
    (total, song) => total + song.duration,
    0
  );

  const totalDuration = `${Math.floor(totalSeconds / 60)}:${String(
    totalSeconds % 60
  ).padStart(2, "0")}`;

  const playAlbum = () => {
    if (albumSongs.length) {
      playPlaylist(albumSongs);
    }
  };

  const shuffleAlbum = () => {
    if (!albumSongs.length) return;

    const shuffled = [...albumSongs].sort(
      () => Math.random() - 0.5
    );

    playPlaylist(shuffled);
  };

  const stats = [
    {
      icon: Headphones,
      value: albumSongs[0]?.streams ?? "—",
      label: "Lead track streams",
    },
    {
      icon: Music2,
      value: String(albumSongs.length),
      label: "Tracks",
    },
    {
      icon: Clock3,
      value: totalDuration,
      label: "Playable duration",
    },
    {
      icon: CalendarDays,
      value: String(album.year),
      label: "Released",
    },
  ];

  return (
    <section className="relative isolate min-h-[430px] overflow-hidden rounded-[28px] border border-violet-400/25 bg-[#080514] shadow-[0_24px_80px_rgba(0,0,0,.48)]">

      {/* Cosmic background */}
      <div
        className="absolute inset-0 -z-30 bg-cover bg-[center_45%] opacity-65"
        style={{
          backgroundImage:
            "url('/now-playing/moonwave-cosmic-stage-v1.png')",
        }}
      />

      <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(9,5,22,.94)_0%,rgba(10,5,25,.88)_43%,rgba(9,5,23,.72)_100%)]" />

      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_76%_35%,rgba(147,51,234,.30),transparent_38%)]" />

      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-[#080514]/90 to-transparent" />

      {/* Main composition */}
      <div className="relative grid min-h-[430px] items-center gap-7 p-5 sm:p-7 lg:grid-cols-[300px_minmax(0,1fr)_155px] lg:gap-7 lg:px-8 lg:py-7 xl:grid-cols-[310px_minmax(0,1fr)_165px] xl:gap-8">

        {/* Album artwork */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto w-full max-w-[310px] lg:mx-0"
        >
          {/* Vinyl behind the cover */}
          <div className="absolute left-[58%] top-1/2 aspect-square w-[94%] -translate-y-1/2 rounded-full border border-white/15 bg-[repeating-radial-gradient(circle,#21152d_0px,#21152d_2px,#090611_3px,#090611_5px)] shadow-[0_0_45px_rgba(168,85,247,.35)]" />

          <div className="absolute left-[58%] top-1/2 z-[1] aspect-square w-[34%] -translate-y-1/2 rounded-full border border-fuchsia-300/40 bg-[radial-gradient(circle,#c084fc_0%,#7e22ce_55%,#160923_100%)] shadow-[0_0_25px_rgba(192,132,252,.55)]" />

          <div className="relative z-[2] aspect-square overflow-hidden rounded-[24px] border border-white/30 shadow-[0_20px_55px_rgba(0,0,0,.55),0_0_30px_rgba(168,85,247,.22)]">
            <Image
              src={album.cover}
              alt={`${album.title} album artwork`}
              fill
              priority
              sizes="(min-width: 1280px) 310px, (min-width: 1024px) 300px, 80vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-white/10" />
          </div>
        </motion.div>

        {/* Album information */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative z-10 min-w-0 lg:pl-1"
        >
          <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.32em] text-fuchsia-200">
            <span className="h-2.5 w-2.5 rounded-full bg-fuchsia-500 shadow-[0_0_12px_#d946ef]" />

            Album

            <span className="text-white/30">•</span>

            {album.year}
          </div>

          <h1 className="text-5xl font-black leading-[.98] tracking-[-0.06em] text-white sm:text-6xl xl:text-[64px]">
            {album.title}
          </h1>

          <div className="mt-3 flex items-center gap-2">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              {album.artist}
            </h2>

            <CheckCircle
              size={19}
              className="fill-sky-500 text-sky-500"
            />
          </div>

          {/* Genres */}
          <div className="mt-3 flex flex-wrap gap-2">
            {[album.genre, "Pop", "Electronic"].map(
              (genre, index) => (
                <span
                  key={`${genre}-${index}`}
                  className={`rounded-full border px-3.5 py-1.5 text-[10px] font-semibold ${
                    index === 0
                      ? "border-fuchsia-400/60 bg-fuchsia-500/20 text-white shadow-[0_0_16px_rgba(217,70,239,.16)]"
                      : "border-white/20 bg-black/20 text-white/75"
                  }`}
                >
                  {genre}
                </span>
              )
            )}
          </div>

          <p className="mt-4 max-w-[450px] text-sm leading-6 text-white/70">
            A cinematic listening experience crafted to unfold
            with depth, motion, and emotion.
          </p>

          {/* Album controls */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <motion.button
              type="button"
              whileHover={{ scale: 1.035 }}
              whileTap={{ scale: 0.97 }}
              onClick={playAlbum}
              className="flex h-11 items-center gap-2 rounded-full border border-fuchsia-200/60 bg-gradient-to-r from-fuchsia-500 to-violet-600 px-6 text-sm font-bold text-white shadow-[0_0_25px_rgba(168,85,247,.38)] transition hover:brightness-110"
            >
              <Play size={17} fill="currentColor" />
              Play Album
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.035 }}
              whileTap={{ scale: 0.97 }}
              onClick={shuffleAlbum}
              className="flex h-11 items-center gap-2 rounded-full border border-white/25 bg-black/25 px-5 text-sm font-semibold text-white transition hover:border-fuchsia-300/60 hover:bg-fuchsia-500/10"
            >
              <Shuffle size={16} />
              Shuffle
            </motion.button>

            <button
              type="button"
              aria-label="Like album"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white/80 transition hover:border-fuchsia-300 hover:text-fuchsia-200"
            >
              <Heart size={18} />
            </button>

            <button
              type="button"
              aria-label="Download album"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white/80 transition hover:border-fuchsia-300 hover:text-fuchsia-200"
            >
              <Download size={17} />
            </button>
          </div>
        </motion.div>

        {/* Compact statistics */}
        <div className="relative z-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-5 sm:grid-cols-4 lg:grid-cols-1 lg:gap-5 lg:border-l lg:border-t-0 lg:py-2 lg:pl-5">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="flex items-center gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-fuchsia-300/35 bg-fuchsia-500/10 text-fuchsia-200">
                  <Icon size={18} />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-base font-extrabold text-white">
                    {stat.value}
                  </p>

                  <p className="text-[10px] leading-4 text-white/45">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
