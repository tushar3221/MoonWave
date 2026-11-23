"use client";

import Image from "next/image";
import { ChevronRight, Play } from "lucide-react";
import { motion } from "framer-motion";
import { songs } from "@/app/data/songs";
import type { Song } from "@/app/types/song";

interface Props { onSelectSong:(song:Song)=>void; }

export default function ListenAgain({onSelectSong}:Props) {
  const items=songs.concat(songs).slice(0,8);
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-1.5"><h2 className="text-xl font-extrabold tracking-tight text-white sm:text-[22px]">Listen again</h2><ChevronRight size={20} className="text-white/50"/></div>
        <span className="text-[10px] font-semibold text-white/35">Your listening history</span>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none sm:gap-4">
        {items.map((song,index)=>(
          <motion.button key={`${song.id}-${index}`} type="button" onClick={()=>onSelectSong(song)} whileHover={{y:-3}} whileTap={{scale:.98}} className="group flex min-w-[245px] flex-1 items-center gap-3 rounded-[18px] border border-white/[.07] bg-white/[.035] p-2.5 text-left transition hover:border-violet-300/25 hover:bg-white/[.07] sm:min-w-[275px]">
            <span className="relative h-[58px] w-[58px] shrink-0 overflow-hidden rounded-xl"><Image src={song.image} alt={song.title} fill sizes="58px" className="object-cover transition duration-500 group-hover:scale-110"/></span>
            <span className="min-w-0 flex-1"><b className="block truncate text-[13px] font-bold text-white">{song.title}</b><small className="mt-1 block truncate text-xs text-white/45">{song.artist}</small></span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-violet-300/30 bg-violet-500/10 text-white opacity-70 transition group-hover:bg-violet-500 group-hover:opacity-100"><Play size={14} fill="currentColor"/></span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
