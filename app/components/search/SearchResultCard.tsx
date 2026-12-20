"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { motion } from "framer-motion";

import type { Song } from "@/app/types/song";
import { usePlayer } from "@/app/context/AudioProvider";
import { useSearchContext } from "./SearchProvider";

interface Props {
  song: Song;
}

export default function SearchResultCard({ song }: Props) {
  const { playSong } = usePlayer();
  const { closeSearch, saveHistory, setQuery } = useSearchContext();

  const handleClick = async () => {
    saveHistory(song.title);
    setQuery("");
    closeSearch();
    await playSong(song);
  };

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.008 }}
      whileTap={{ scale: 0.985 }}
      onClick={handleClick}
      className="group flex w-full items-center gap-4 rounded-2xl px-3.5 py-2.5 text-left transition-all duration-200 hover:border-violet-300/25 hover:bg-gradient-to-r hover:from-violet-600/15 hover:to-cyan-500/10"
    >
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.5)]">
        <Image
          unoptimized
          src={song.image || "/covers/becalive-official.png"}
          alt={song.title}
          fill
          sizes="56px"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-bold text-white transition group-hover:text-cyan-200 sm:text-[15px]">
          {song.title}
        </h3>
        <p className="mt-0.5 truncate text-xs font-medium text-violet-200/65">
          {song.artist}
        </p>
      </div>

      <span className="hidden rounded-full bg-white/[0.03] px-2.5 py-1 text-[11px] text-violet-200/65 md:inline-block">
        {song.album}
      </span>

      <span className="text-xs font-medium tabular-nums text-violet-200/55">
        {song.durationLabel}
      </span>

      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-violet-300/35 bg-violet-500/15 text-white transition group-hover:border-cyan-300/70 group-hover:bg-violet-600 group-hover:shadow-[0_0_18px_rgba(139,92,246,0.55)]">
        <Play size={15} fill="currentColor" className="ml-0.5" />
      </div>
    </motion.button>
  );
}
