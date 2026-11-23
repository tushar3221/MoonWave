"use client";

import Image from "next/image";
import { Plus, Shuffle } from "lucide-react";

interface PlaylistHeaderProps {
  onCreate: () => void;
}

export default function PlaylistHeader({ onCreate }: PlaylistHeaderProps) {
  return (
    <section className="relative h-[290px] overflow-hidden rounded-[32px] border border-violet-400/35 bg-[#09051a] shadow-[0_18px_65px_rgba(94,35,180,.20)]">
      <Image
        src="/playlists/moonwave-playlists-hero-v1.png"
        alt=""
        fill
        priority
        sizes="(min-width: 1024px) calc(100vw - 370px), 100vw"
        className="object-cover object-center"
      />

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,5,29,.96)_0%,rgba(12,5,29,.86)_34%,rgba(12,5,29,.22)_62%,rgba(12,5,29,.02)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(192,75,255,.38),transparent_38%)]" />
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#090511]/45 to-transparent" />

      <div className="relative z-10 flex h-full max-w-[650px] flex-col justify-center px-8 sm:px-12">
        <p className="text-[12px] font-bold uppercase tracking-[0.32em] text-violet-300">
          Your Collection
        </p>

        <h1 className="mt-3 text-[clamp(2.8rem,4vw,3.7rem)] font-black leading-[1.02] tracking-[-0.055em] text-white">
          Your Playlists
        </h1>

        <p className="mt-3 max-w-[490px] text-[15px] leading-[1.55] text-white/85">
          Organize the sounds you keep close into beautiful collections
          built for every mood, moment, and journey.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onCreate}
            className="inline-flex h-[49px] items-center gap-3 rounded-full border border-fuchsia-300/60 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-purple-600 px-7 text-sm font-bold text-white shadow-[0_0_28px_rgba(192,75,255,.48)] transition hover:scale-[1.025]"
          >
            <Plus size={22} />
            New Playlist
          </button>

          <button
            type="button"
            className="inline-flex h-[49px] items-center gap-3 rounded-full border border-violet-300/70 bg-[#09051a]/55 px-7 text-sm font-bold text-white backdrop-blur-xl transition hover:bg-violet-500/20"
          >
            <Shuffle size={19} />
            Smart Playlist
          </button>
        </div>
      </div>

      <div className="absolute bottom-5 right-8 hidden items-center gap-2 sm:flex">
        <span className="h-1.5 w-3 rounded-full bg-white/35" />
        <span className="h-1.5 w-8 rounded-full bg-fuchsia-400 shadow-[0_0_12px_rgba(217,70,239,.9)]" />
        <span className="h-1.5 w-3 rounded-full bg-white/45" />
        <span className="h-1.5 w-3 rounded-full bg-white/45" />
      </div>
    </section>
  );
}
