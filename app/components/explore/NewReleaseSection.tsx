"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronRight,
  Disc3,
  Play,
  Sparkles,
} from "lucide-react";

import { songs } from "@/app/data/songs";
import type { Song } from "@/app/types/song";

interface Props {
  onSelectSong: (song: Song) => void;
}

export default function NewReleaseSection({
  onSelectSong,
}: Props) {
  const releases = songs.slice(0, 3);

  return (
    <section className="space-y-6">
      {/* HEADER */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/10">
              <Sparkles size={14} className="text-cyan-300" />
            </span>

            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/30">
              Fresh arrivals
            </span>
          </div>

          <button
            type="button"
            className="group flex items-center gap-2"
          >
            <h2 className="text-[1.9rem] font-black tracking-[-0.045em] text-white sm:text-[2.15rem]">
              New releases
            </h2>

            <ChevronRight
              size={25}
              strokeWidth={2.5}
              className="text-white/25 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white"
            />
          </button>

          <p className="mt-1 text-sm font-medium text-white/35">
            Fresh music worth discovering
          </p>
        </div>

        <button
          type="button"
          className="group hidden items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.025] px-4 py-2.5 text-xs font-semibold text-white/40 transition-all duration-300 hover:border-white/[0.14] hover:bg-white/[0.06] hover:text-white sm:flex"
        >
          View all
          <ArrowUpRight
            size={14}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </button>
      </div>

      {/* RELEASE GRID */}
      <div className="grid gap-4 lg:grid-cols-3">
        {releases.map((song, index) => (
          <motion.button
            key={`${song.id}-${index}`}
            type="button"
            onClick={() => onSelectSong(song)}
            whileHover={{
              y: -6,
            }}
            whileTap={{
              scale: 0.985,
            }}
            transition={{
              duration: 0.25,
              ease: "easeOut",
            }}
            className="group relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-white/[0.025] text-left shadow-[0_18px_60px_rgba(0,0,0,0.2)] transition-all duration-300 hover:border-white/[0.14] hover:bg-white/[0.045] hover:shadow-[0_28px_85px_rgba(0,0,0,0.36)]"
          >
            {/* ARTWORK */}
            <div className="relative aspect-[1.55] overflow-hidden">
              <Image
                src={song.image}
                alt={song.title}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />

              {/* TOP META */}
              <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                <span className="rounded-full border border-white/10 bg-black/35 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-white/75 backdrop-blur-xl">
                  New release
                </span>

                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-black/30 text-white/55 backdrop-blur-xl">
                  <Disc3 size={14} />
                </span>
              </div>

              {/* PLAY */}
              <span className="absolute bottom-4 right-4 flex h-12 w-12 translate-y-2 items-center justify-center rounded-full bg-white text-black opacity-0 shadow-[0_14px_40px_rgba(0,0,0,0.45)] transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <Play
                  size={17}
                  fill="currentColor"
                  className="ml-0.5"
                />
              </span>

              {/* ACCENT GLOW */}
              <div className="absolute -bottom-10 left-1/3 h-28 w-28 rounded-full bg-violet-500/20 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
            </div>

            {/* INFORMATION */}
            <div className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="truncate text-[19px] font-black tracking-[-0.025em] text-white">
                    {song.title}
                  </h3>

                  <p className="mt-1.5 truncate text-[13px] font-medium text-white/45">
                    {song.artist}
                  </p>
                </div>

                <span className="shrink-0 rounded-full border border-violet-400/15 bg-violet-400/10 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.18em] text-violet-200/70">
                  Fresh
                </span>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/25">
                  2026
                </span>

                <span className="h-px flex-1 bg-white/[0.07]" />

                <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-cyan-300/60">
                  MoonWave
                </span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
