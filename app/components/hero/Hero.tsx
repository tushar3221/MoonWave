"use client";

import { motion } from "framer-motion";
import { Box, Play, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePlayer } from "@/app/context/AudioProvider";

export default function Hero() {
  const { currentSong, playSong } = usePlayer();
  const song = currentSong;

  if (!song) return null;

  return (
    <motion.section
      key={song.id}
      initial={{ opacity: 0.75 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="mw-dynamic-hero relative isolate w-full overflow-hidden rounded-3xl border border-violet-400/25 bg-[#080512] shadow-[0_20px_70px_rgba(0,0,0,.5)]"
    >
      {/* Dynamic artwork atmosphere */}
      <div className="absolute inset-0 -z-20">
        <img
          src={song.image}
          alt=""
          className="h-full w-full scale-110 object-cover opacity-40 blur-[35px]"
        />
      </div>

      {/* Dynamic artwork background */}
      <div className="absolute inset-0 -z-10">
        <img
          src={song.image}
          alt=""
          className="h-full w-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#080512] via-[#080512]/85 to-[#080512]/30" />
        <div className="absolute inset-0 bg-linear-to-t from-[#080512]/80 via-transparent to-violet-950/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 grid min-h-70 grid-cols-1 items-center gap-5 px-6 py-7 sm:min-h-77.5 sm:px-8 md:grid-cols-[1fr_190px] md:gap-8 lg:min-h-85 lg:grid-cols-[1fr_220px] lg:px-10">
        <div className="flex min-w-0 flex-col justify-center">
          <div className="mb-4 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[.34em] text-cyan-200 sm:text-[10px]">
            <Sparkles size={13} />
            Featured experience
          </div>

          <motion.h1
            key={song.id + "-title"}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-full wrap-break-word text-4xl font-black italic leading-[1.02] tracking-[-.065em] text-white drop-shadow-[0_0_22px_rgba(192,132,252,.45)] sm:text-5xl lg:text-6xl"
          >
            {song.title}
          </motion.h1>

          <motion.p
            key={song.id + "-artist"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-2 truncate text-lg font-bold text-white sm:text-xl"
          >
            {song.artist}
          </motion.p>

          <p className="mt-3 max-w-120 text-xs leading-6 text-white/70 sm:text-sm">
            Discover sound, atmosphere and emotion. Every track becomes a
            journey, every moment a new experience.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => playSong(song)}
              className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-fuchsia-500 to-blue-500 px-5 py-3 text-xs font-bold text-white shadow-[0_0_25px_rgba(168,85,247,.4)] transition hover:scale-105"
            >
              <Play size={15} fill="currentColor" />
              Play Track
            </button>

            <Link
              href="/album"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/35 px-4 py-3 text-xs font-semibold text-white backdrop-blur-xl transition hover:bg-white/10"
            >
              <Box size={15} />
              Explore Album
            </Link>
          </div>
        </div>

        {/* Dynamic album cover */}
        <motion.div
          key={song.id + "-artwork"}
          initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto hidden aspect-square w-full max-w-42.5 overflow-hidden rounded-[20px] border border-fuchsia-200/60 shadow-[0_0_38px_rgba(217,70,239,.32)] sm:block md:max-w-47.5 lg:max-w-55"
        >
          <img
            src={song.image}
            alt={`${song.album} artwork`}
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-3 right-5 text-[9px] font-bold uppercase tracking-[.3em] text-white/30">
        MoonWave · Beyond Sound
      </div>
    </motion.section>

);
}
