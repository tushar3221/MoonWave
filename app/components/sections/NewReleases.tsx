"use client";

import Image from "next/image";
import { ChevronRight, Play } from "lucide-react";
import { motion } from "framer-motion";
import { songs } from "@/app/data/songs";
import type { Song } from "@/app/types/song";

interface Props { onSelectSong:(song:Song)=>void; }

export default function NewReleases({onSelectSong}:Props) {
  const releases=songs.slice(0,8);
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <div><div className="flex items-center gap-1.5"><h2 className="text-xl font-extrabold tracking-tight text-white sm:text-[22px]">New releases</h2><ChevronRight size={20} className="text-white/50"/></div><p className="mt-1 text-xs text-white/40">Fresh sounds entering your universe</p></div>
        <span className="hidden rounded-full border border-white/10 px-3 py-1.5 text-[10px] font-semibold text-white/45 sm:block">Discover more ↗</span>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none sm:gap-4">
        {releases.map((song,index)=>(
          <motion.button key={`${song.id}-${index}`} type="button" onClick={()=>onSelectSong(song)} whileHover={{y:-5}} whileTap={{scale:.98}} className="group relative w-[155px] shrink-0 overflow-hidden rounded-[19px] border border-white/[.08] bg-[#100d1c] p-2 text-left transition hover:border-fuchsia-300/35 hover:shadow-[0_15px_35px_rgba(168,85,247,.16)] sm:w-[178px]">
            <div className="relative aspect-square overflow-hidden rounded-[14px] bg-black/40"><Image src={song.image} alt={song.title} fill sizes="180px" className="object-cover transition duration-700 group-hover:scale-110"/><div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-white/[.04]"/><span className="absolute left-2.5 top-2.5 rounded-full border border-white/15 bg-black/45 px-2 py-1 text-[8px] font-bold uppercase tracking-[.18em] text-white/80 backdrop-blur">New</span><span className="absolute bottom-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-white text-black opacity-0 shadow-xl transition group-hover:scale-105 group-hover:opacity-100"><Play size={14} fill="currentColor"/></span></div>
            <b className="mt-2.5 block truncate px-1 text-[12px] font-bold text-white">{song.title}</b><span className="mt-1 block truncate px-1 pb-1 text-[10px] text-white/45">{song.artist} · {song.year}</span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
