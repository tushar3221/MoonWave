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
          <div className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.22em] text-cyan-300/85">
            <Flame size={14} className="text-violet-300" /> Most loved on MoonWave
          </div>
          <h2 className="flex items-center gap-1 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            Trending now <ChevronRight size={21} className="text-white/40" />
          </h2>
        </div>
        <span className="hidden text-xs text-white/35 sm:block">Discover what&apos;s moving</span>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {trending.map((song) => (
          <motion.button
            key={song.id}
            type="button"
            onClick={() => onSelectSong(song)}
            whileHover={{ y: -3 }}
            whileTap={{ scale: .98 }}
            className="group flex w-[245px] shrink-0 items-center gap-3 rounded-2xl border-white/[.09] bg-[#0b0818]/90 p-2.5 text-left backdrop-blur-xl transition hover:border-cyan-300/35 hover:bg-[#130e26]"
          >
            <div className="relative h-[58px] w-[58px] shrink-0 overflow-hidden rounded-xl">
              <Image src={song.image} alt={song.title} fill sizes="58px" className="object-cover transition duration-500 group-hover:scale-110" />
            </div>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-bold text-white">{song.title}</span>
              <span className="mt-1 block truncate text-xs text-white/45">{song.artist}</span>
            </span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[.06] text-white transition group-hover:border-cyan-300/60 group-hover:bg-gradient-to-r group-hover:from-[#8B5CF6] group-hover:to-[#06B6D4]">
              <Play size={14} fill="currentColor" />
            </span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
