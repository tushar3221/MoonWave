"use client";

import { motion } from "framer-motion";
import {
  Disc3,
  Music2,
  Calendar,
  Mic2,
  AudioLines,
  Globe,
} from "lucide-react";

const credits = [
  {
    icon: Mic2,
    label: "Artist",
    value: "Moon Gupta",
    detail: "Primary artist",
    glow: "from-red-500 to-pink-500",
  },
  {
    icon: Disc3,
    label: "Producer",
    value: "Music2030 Studios",
    detail: "Production",
    glow: "from-violet-500 to-fuchsia-500",
  },
  {
    icon: Music2,
    label: "Genre",
    value: "Cinematic Pop",
    detail: "Primary genre",
    glow: "from-cyan-500 to-blue-500",
  },
  {
    icon: Calendar,
    label: "Released",
    value: "2026",
    detail: "Release year",
    glow: "from-amber-500 to-orange-500",
  },
  {
    icon: AudioLines,
    label: "Audio",
    value: "Dolby Atmos • Lossless",
    detail: "Premium audio",
    glow: "from-emerald-500 to-green-600",
  },
  {
    icon: Globe,
    label: "Label",
    value: "Music2030",
    detail: "Record label",
    glow: "from-indigo-500 to-violet-600",
  },
];

export default function AlbumCredits() {
  return (
    <section className="space-y-7">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-violet-300/60">
          Behind the sound
        </p>

        <h2 className="mt-2 text-4xl font-black tracking-[-0.045em] text-white sm:text-5xl">
          Credits
        </h2>

        <p className="mt-2 text-sm text-white/35 sm:text-base">
          Album information and production details.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {credits.map((credit, index) => {
          const Icon = credit.icon;

          return (
            <motion.article
              key={credit.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.05,
              }}
              whileHover={{
                y: -5,
              }}
              className="group relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-white/[0.035] p-5 shadow-[0_25px_80px_rgba(0,0,0,.28)] backdrop-blur-2xl"
            >
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-violet-500/10 blur-3xl opacity-0 transition duration-500 group-hover:opacity-100" />

              <div className="relative flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${credit.glow} shadow-lg`}
                >
                  <Icon size={22} className="text-white" />
                </div>

                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/30">
                    {credit.label}
                  </p>

                  <h3 className="mt-2 truncate text-lg font-bold text-white sm:text-xl">
                    {credit.value}
                  </h3>

                  <p className="mt-1 text-xs text-white/25">
                    {credit.detail}
                  </p>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
