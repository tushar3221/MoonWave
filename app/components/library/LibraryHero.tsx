"use client";

import { motion } from "framer-motion";
import { Disc3, Download, Heart, Music2, Sparkles, Users, ListMusic } from "lucide-react";
import { albums } from "@/app/data/albums";
import { songs } from "@/app/data/songs";
import { usePlayer } from "@/app/context/AudioProvider";
import { usePlaylists } from "@/app/context/PlaylistProvider";

export default function LibraryHero() {
  const { likedSongs, downloadedSongs } = usePlayer();
  const { playlists } = usePlaylists();

  const stats = [
    { label: "Songs", value: songs.length, icon: Music2 },
    { label: "Albums", value: albums.length, icon: Disc3 },
    { label: "Artists", value: new Set(songs.map((song) => song.artist)).size, icon: Users },
    { label: "Playlists", value: playlists.length, icon: ListMusic },
  ];

  return (
    <section className="relative isolate flex min-h-[158px] items-center overflow-hidden rounded-[25px] border border-violet-300/15 bg-[#160b29] px-6 py-6 shadow-[0_20px_70px_rgba(91,33,182,.16)] sm:px-8 lg:min-h-[158px] lg:px-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(124,58,237,.35),transparent_55%),linear-gradient(110deg,#211039,#100b1d_65%,#160b27)]" />
      <div className="pointer-events-none absolute -right-10 -top-24 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-[90px]" />

      {/* Vinyl artwork */}
      <div className="pointer-events-none absolute -right-10 top-1/2 hidden h-[290px] w-[290px] -translate-y-1/2 rounded-full border border-fuchsia-300/25 bg-[repeating-radial-gradient(circle_at_center,#100c19_0px,#21142c_2px,#0b0912_4px,#21142c_6px)] shadow-[0_0_45px_rgba(217,70,239,.35)] lg:block">
        <div className="absolute inset-[29%] rounded-full border border-fuchsia-300/30 bg-[radial-gradient(circle,#d946ef,#7c3aed_48%,#24113d_75%)] shadow-[0_0_35px_rgba(168,85,247,.8)]" />
        <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black" />
        <div className="absolute inset-0 rounded-full border-[3px] border-fuchsia-300/50 shadow-[0_0_24px_rgba(217,70,239,.7)]" />
      </div>

      <div className="relative z-10 grid w-full gap-5 lg:grid-cols-[minmax(230px,1.2fr)_minmax(360px,1.5fr)_100px] lg:items-center">
        <div>
          <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.25em] text-violet-200/70">
            <Sparkles size={13} />
            Your music space
          </div>
          <h1 className="mt-1 text-4xl font-black tracking-[-0.055em] text-white sm:text-5xl">
            Library
          </h1>
          <p className="mt-2 max-w-sm text-xs leading-5 text-white/65">
            All your songs, albums, artists, playlists, and downloads — organized in one place.
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                whileHover={{ y: -3 }}
                className="rounded-[17px] border border-white/10 bg-white/[0.07] px-3 py-3 backdrop-blur-xl"
              >
                <div className="flex items-center gap-2">
                  <Icon size={16} className="text-violet-200" />
                  <span className="text-lg font-bold tabular-nums text-white">
                    {stat.value}
                  </span>
                </div>
                <p className="mt-1 text-[10px] text-white/55">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
        <div className="hidden lg:block" />
      </div>
    </section>
  );
}
