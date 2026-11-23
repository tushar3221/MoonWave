"use client";

import Link from "next/link";
import {
  Compass,
  Library,
  Disc3,
  Mic2,
  PlayCircle,
  ListMusic,
  ArrowUpRight,
  Orbit,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

const routes = [
  {
    label: "Explore",
    eyebrow: "DISCOVERY",
    description: "Discover new music",
    href: "/explore",
    icon: Compass,
    accent: "violet",
  },
  {
    label: "Library",
    eyebrow: "COLLECTION",
    description: "Your entire collection",
    href: "/library",
    icon: Library,
    accent: "cyan",
  },
  {
    label: "Albums",
    eyebrow: "CATALOG",
    description: "Browse your albums",
    href: "/album",
    icon: Disc3,
    accent: "fuchsia",
  },
  {
    label: "Artists",
    eyebrow: "CREATORS",
    description: "Explore artists",
    href: "/artist",
    icon: Mic2,
    accent: "blue",
  },
  {
    label: "Now Playing",
    eyebrow: "LISTENING SPACE",
    description: "Open listening space",
    href: "/now-playing",
    icon: PlayCircle,
    accent: "purple",
  },
  {
    label: "Playlists",
    eyebrow: "YOUR WORLDS",
    description: "Your curated worlds",
    href: "/playlists",
    icon: ListMusic,
    accent: "indigo",
  },
];

export default function RouteHub() {
  return (
    <section className="relative overflow-hidden rounded-[30px] border border-white/[0.075] bg-[#06070b] px-5 py-6 shadow-[0_30px_100px_rgba(0,0,0,0.45)] sm:px-6">
      {/* ATMOSPHERE */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-violet-600/[0.11] blur-[90px]" />
      <div className="pointer-events-none absolute -right-32 -bottom-32 h-72 w-72 rounded-full bg-cyan-500/[0.08] blur-[90px]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-[55%] -translate-x-1/2 bg-linear-to-r from-transparent via-violet-400/40 to-transparent" />

      {/* HEADER */}
      <div className="relative mb-6 flex items-end justify-between gap-5">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-500/10 text-violet-300">
              <Orbit size={15} strokeWidth={1.7} />
            </span>

            <span className="text-[9px] font-semibold uppercase tracking-[0.34em] text-violet-300/75">
              MoonWave Navigation
            </span>
          </div>

          <h2 className="text-[26px] font-bold tracking-[-0.045em] text-white sm:text-[29px]">
            Go anywhere.
          </h2>

          <p className="mt-1 text-[12px] text-zinc-500 sm:text-[13px]">
            Every MoonWave experience, one tap away.
          </p>
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,.9)]" />
          <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-zinc-600">
            SYSTEM ONLINE
          </span>
        </div>
      </div>

      {/* ROUTE GRID */}
      <div className="relative grid grid-cols-2 gap-3 md:grid-cols-3">
        {routes.map(
          (
            {
              label,
              eyebrow,
              description,
              href,
              icon: Icon,
              accent,
            },
            index,
          ) => (
            <motion.div
              key={href}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: index * 0.045,
              }}
            >
              <Link
                href={href}
                className="group relative block h-full overflow-hidden rounded-[22px] border border-white/[0.07] bg-white/[0.018] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/25 hover:bg-white/[0.045] hover:shadow-[0_18px_55px_rgba(0,0,0,0.38)]"
              >
                {/* HOVER LIGHT */}
                <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-violet-500/[0.12] via-transparent to-cyan-500/[0.035] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* TOP EDGE */}
                <div className="pointer-events-none absolute left-5 right-5 top-0 h-px bg-linear-to-r from-transparent via-violet-400/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative flex items-start justify-between">
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-[14px] border border-white/[0.09] bg-black/20 text-zinc-300 transition-all duration-300 group-hover:border-violet-400/30 group-hover:bg-violet-500/10 group-hover:text-violet-200 group-hover:shadow-[0_0_25px_rgba(139,92,246,.16)]">
                    <Icon size={20} strokeWidth={1.6} />

                    <span className="absolute -right-1 -top-1 h-1.5 w-1.5 rounded-full bg-violet-400 opacity-0 shadow-[0_0_10px_rgba(167,139,250,.9)] transition-opacity duration-300 group-hover:opacity-100" />
                  </div>

                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.5}
                    className="text-zinc-700 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300"
                  />
                </div>

                <div className="relative mt-5">
                  <div className="mb-1 text-[8px] font-semibold uppercase tracking-[0.28em] text-zinc-600 transition-colors group-hover:text-violet-300/60">
                    {eyebrow}
                  </div>

                  <div className="text-[15px] font-semibold tracking-[-0.02em] text-zinc-200 transition-colors group-hover:text-white">
                    {label}
                  </div>

                  <div className="mt-1 text-[11px] text-zinc-600 transition-colors group-hover:text-zinc-400">
                    {description}
                  </div>
                </div>

                {/* SIGNAL */}
                <div className="relative mt-4 flex items-center gap-1">
                  <span className="h-px w-5 bg-violet-400/30 transition-all duration-300 group-hover:w-8 group-hover:bg-violet-400/70" />
                  <span className="h-1 w-1 rounded-full bg-violet-400/50" />
                  <span className="h-px w-2 bg-white/10" />
                </div>
              </Link>
            </motion.div>
          ),
        )}
      </div>

      {/* FOOTER SYSTEM LINE */}
      <div className="relative mt-5 flex items-center justify-between border-t border-white/[0.05] pt-4">
        <div className="flex items-center gap-2">
          <Sparkles size={13} className="text-violet-400/70" />
          <span className="text-[8px] font-semibold uppercase tracking-[0.25em] text-zinc-700">
            Navigate the MoonWave universe
          </span>
        </div>

        <span className="text-[8px] font-mono tracking-[0.2em] text-zinc-700">
          06 NODES
        </span>
      </div>
    </section>
  );
}
