"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronRight,
  Disc3,
  Waves,
} from "lucide-react";

const genres = [
  { name: "Pop", number: "01", description: "Bright sounds", image: "/images/quick-picks/feel-good.jpg" },
  { name: "Hip-Hop", number: "02", description: "Rhythm & flow", image: "/covers/neon.jpg" },
  { name: "Electronic", number: "03", description: "Future frequency", image: "/hero/world-night-city.jpg" },
  { name: "Rock", number: "04", description: "Raw energy", image: "/covers/eclipse.jpg" },
  { name: "Jazz", number: "05", description: "Late-night soul", image: "/hero/world-sunset.jpg" },
  { name: "Lo-Fi", number: "06", description: "Slow frequencies", image: "/categories/lofi.jpg" },
  { name: "Ambient", number: "07", description: "Deep atmosphere", image: "/covers/dream-state.jpg" },
  { name: "Workout", number: "08", description: "High intensity", image: "/images/quick-picks/workout.jpg" },
  { name: "Focus", number: "09", description: "Deep concentration", image: "/images/quick-picks/focus-flow.jpg" },
  { name: "Sleep", number: "10", description: "Drift away", image: "/categories/chill.jpg" },
  { name: "Classical", number: "11", description: "Timeless composition", image: "/covers/awaken.jpg" },
  { name: "Trending", number: "12", description: "What's moving now", image: "/categories/top100.jpg" },
];

const bars = [18, 28, 42, 24, 36, 52, 30, 44, 20, 34];

export default function GenreGrid() {
  return (
    <section className="space-y-7 pb-24">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/10">
              <Waves size={14} className="text-cyan-300" />
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/30">
              Explore by sound
            </span>
          </div>

          <button type="button" className="group flex items-center gap-2">
            <h2 className="text-[1.9rem] font-black tracking-[-0.045em] text-white sm:text-[2.15rem]">
              Browse genres
            </h2>
            <ChevronRight
              size={25}
              strokeWidth={2.5}
              className="text-white/25 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white"
            />
          </button>

          <p className="mt-1 text-sm font-medium text-white/35">
            Find the frequency that fits your moment
          </p>
        </div>

        <button
          type="button"
          className="group hidden items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.025] px-4 py-2.5 text-xs font-semibold text-white/40 transition-all duration-300 hover:border-white/[0.14] hover:bg-white/[0.06] hover:text-white sm:flex"
        >
          Explore all
          <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {genres.map((genre) => (
          <motion.button
            key={genre.name}
            type="button"
            whileHover={{ y: -6, scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="group relative h-[190px] overflow-hidden rounded-[26px] border border-white/[0.09] bg-[#100d19] text-left shadow-[0_18px_55px_rgba(0,0,0,0.25)] transition-all duration-300 hover:border-violet-300/30 hover:shadow-[0_28px_80px_rgba(124,58,237,0.18)]"
          >
            <img
              src={genre.image}
              alt={`${genre.name} music atmosphere`}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/10" />
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/15 via-transparent to-cyan-400/10 opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

            <span className="absolute -bottom-5 -right-2 select-none text-[92px] font-black leading-none tracking-[-0.08em] text-white/[0.12] transition-all duration-500 group-hover:scale-105 group-hover:text-white/[0.2]">
              {genre.name.charAt(0)}
            </span>

            <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
              <span className="text-[9px] font-bold tracking-[0.22em] text-white/65">
                {genre.number}
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white/75 backdrop-blur-md transition-all duration-300 group-hover:border-white/30 group-hover:bg-violet-500/50 group-hover:text-white">
                <ArrowUpRight size={14} />
              </span>
            </div>

            <div className="absolute inset-x-5 bottom-5">
              <h3 className="text-[1.45rem] font-black tracking-[-0.035em] text-white">
                {genre.name}
              </h3>
              <p className="mt-1 text-[11px] font-medium text-white/65">
                {genre.description}
              </p>

              <div className="mt-3 flex h-5 items-end gap-[3px] opacity-60 transition-opacity duration-300 group-hover:opacity-100">
                {bars.map((height, index) => (
                  <span
                    key={index}
                    className="w-[2px] rounded-full bg-white"
                    style={{
                      height: `${Math.max(5, height - ((index + Number(genre.number)) % 4) * 4)}%`,
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/[0.12] to-transparent opacity-60" />
          </motion.button>
        ))}
      </div>

      <div className="flex items-center justify-center gap-3 pt-3 text-white/20">
        <Disc3 size={14} />
        <span className="text-[9px] font-bold uppercase tracking-[0.3em]">
          MoonWave discovery engine
        </span>
        <span className="h-1 w-1 rounded-full bg-cyan-400/60" />
        <span className="text-[9px] font-bold uppercase tracking-[0.3em]">
          12 sound worlds
        </span>
      </div>
    </section>
  );
}
