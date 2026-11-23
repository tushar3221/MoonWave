"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight, Flame, Play } from "lucide-react";
import { songs } from "@/app/data/songs";
import type { Song } from "@/app/types/song";

interface Props {
  onSelectSong: (song: Song) => void;
}

export default function TrendingSection({ onSelectSong }: Props) {
  const trending = songs.slice(0, 8);
  if (!trending.length) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between">
        <div>
          <div className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.22em] text-fuchsia-300">
            <Flame size={14} /> Most loved on MoonWave
          </div>
          <h2 className="flex items-center gap-1 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            Trending now <ChevronRight size={21} className="text-white/40" />
          </h2>
        </div>
        <span className="hidden text-xs text-white/35 sm:block">Discover what's moving</span>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {trending.map((song, index) => (
          <motion.button
            key={song.id}
            type="button"
            onClick={() => onSelectSong(song)}
            whileHover={{ y: -3 }}
            whileTap={{ scale: .98 }}
            className="group flex w-[245px] shrink-0 items-center gap-3 rounded-2xl border border-white/[.09] bg-[#101019]/90 p-2.5 text-left transition hover:border-violet-400/40 hover:bg-[#171324] sm:w-[280px]"
          >
            <div className="relative h-[58px] w-[58px] shrink-0 overflow-hidden rounded-xl">
              <Image src={song.image} alt={song.title} fill sizes="58px" className="object-cover transition duration-500 group-hover:scale-110" />
            </div>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-bold text-white">{song.title}</span>
              <span className="mt-1 block truncate text-xs text-white/45">{song.artist}</span>
            </span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[.06] text-white transition group-hover:border-violet-300 group-hover:bg-violet-500">
              <Play size={14} fill="currentColor" />
            </span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
