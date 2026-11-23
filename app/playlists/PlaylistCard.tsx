"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface PlaylistCardProps {
  id: string;
  name: string;
  description: string;
  cover: string;
  songs: number;
  creator: string;
}

export default function PlaylistCard({
  id,
  name,
  description,
  cover,
  songs,
}: PlaylistCardProps) {
  return (
    <Link href={`/playlists/${id}`} className="block min-w-0">
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="group relative h-[306px] overflow-hidden rounded-[25px] border border-violet-300/25 bg-[#0a0b17] shadow-[0_12px_35px_rgba(0,0,0,.28)] transition-colors hover:border-fuchsia-400/60"
      >
        <Image
          src={cover}
          alt={`${name} playlist cover`}
          fill
          sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
        />

        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,5,14,.05)_0%,rgba(3,5,14,.08)_35%,rgba(3,5,14,.82)_70%,rgba(3,5,14,.98)_100%)]" />

        <div className="absolute inset-x-5 top-5 flex items-center justify-between">
          <span className="rounded-full border border-white/15 bg-black/45 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-white/90 backdrop-blur-xl">
            Playlist
          </span>
          <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1.5 text-xs font-medium text-white/90 backdrop-blur-xl">
            {songs} tracks
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5">
          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <h2 className="truncate text-[27px] font-bold leading-tight tracking-[-0.04em] text-white">
                {name}
              </h2>
              <p className="mt-1 text-sm text-fuchsia-100/90">MoonWave</p>
            </div>
            <span className="mb-1 shrink-0 text-2xl leading-none text-white/90 transition group-hover:text-fuchsia-300">
              ···
            </span>
          </div>

          <div className="mt-2 h-px bg-white/25" />

          <p className="mt-2 line-clamp-2 min-h-[36px] text-[13px] leading-[1.4] text-white/90">
            {description}
          </p>

          <div className="mt-2 flex items-center justify-between border-t border-white/20 pt-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/80">
              {songs} Songs
            </span>
            <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-cyan-300 transition group-hover:text-cyan-200">
              Open Collection <ArrowRight size={17} />
            </span>
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
