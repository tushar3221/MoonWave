"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Globe2, Headphones, Play, Radio, Sparkles, Waves } from "lucide-react";
import { songs } from "@/app/data/songs";
import { usePlayer } from "@/app/context/AudioProvider";

const modes = [
  { icon: Radio, title: "Trending", sub: "What's hot now", tone: "from-fuchsia-500/25 to-pink-500/5" },
  { icon: Sparkles, title: "New Releases", sub: "Fresh from artists", tone: "from-violet-500/25 to-indigo-500/5" },
  { icon: Globe2, title: "Spatial Audio", sub: "Immersive 360°", tone: "from-cyan-500/25 to-blue-500/5" },
  { icon: Headphones, title: "AI DJ", sub: "Personalized for you", tone: "from-purple-500/25 to-fuchsia-500/5" },
  { icon: Waves, title: "Moods", sub: "Match your vibe", tone: "from-orange-500/20 to-amber-500/5" },
  { icon: Radio, title: "Charts", sub: "Global sound", tone: "from-sky-500/25 to-cyan-500/5" },
];

export default function ExploreHero() {
  const { playSong } = usePlayer();
  const featured = songs[0];

  return (
    <section className="space-y-5">
      <div className="relative isolate min-h-[330px] overflow-hidden rounded-[26px] border border-violet-400/20 bg-[#090716] shadow-[0_25px_90px_rgba(80,30,180,.16)] sm:min-h-[360px] lg:min-h-[390px]">
        <Image
          src="/hero/earth-world-journey.jpg"
          alt="A cinematic journey across the world of music"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1200px"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070611] via-[#090716]/85 to-[#090716]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080611]/75 via-transparent to-black/10" />
        <div className="absolute -left-20 bottom-[-150px] h-72 w-72 rounded-full bg-fuchsia-600/20 blur-[100px]" />

        <div className="relative z-10 flex min-h-[330px] flex-col justify-between p-6 sm:min-h-[360px] sm:p-8 lg:min-h-[390px] lg:p-9">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.28em] text-violet-200 sm:text-[11px]">
            <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400 shadow-[0_0_12px_#d946ef]" />
            Explore MoonWave
          </div>

          <div className="max-w-[540px]">
            <p className="mb-3 text-xs font-semibold tracking-[.16em] text-cyan-200/80">A UNIVERSE OF SOUND</p>
            <h1 className="text-[clamp(2.5rem,5vw,4.8rem)] font-black leading-[.96] tracking-[-.065em] text-white">
              Discover new<br />
              music <span className="bg-gradient-to-r from-fuchsia-300 via-violet-300 to-cyan-200 bg-clip-text text-transparent">worlds.</span>
            </h1>
            <p className="mt-4 max-w-[430px] text-sm leading-6 text-white/70 sm:text-[15px]">
              Explore genres, moods, artists, and immersive sound experiences from around the globe.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => featured && playSong(featured)}
                className="inline-flex h-12 items-center gap-3 rounded-full bg-gradient-to-r from-fuchsia-600 to-violet-600 px-5 text-sm font-bold text-white shadow-[0_10px_35px_rgba(168,85,247,.35)] transition hover:-translate-y-0.5 hover:brightness-110"
              >
                <Play size={16} fill="currentColor" /> Start exploring <ArrowRight size={16} />
              </button>
              <span className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-black/25 px-5 text-sm font-semibold text-white/85 backdrop-blur-md">
                <Waves size={17} /> Beyond sound
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {[0,1,2,3,4].map((n) => (
              <span key={n} className={`h-1.5 rounded-full ${n === 0 ? "w-7 bg-fuchsia-300 shadow-[0_0_12px_#e879f9]" : "w-1.5 bg-white/40"}`} />
            ))}
          </div>
        </div>

        <div className="absolute right-5 top-5 hidden rounded-2xl border border-white/20 bg-black/25 p-3 backdrop-blur-xl sm:block lg:right-7 lg:top-7">
          <div className="flex items-center gap-3 py-1">
            <Headphones className="text-violet-200" size={20} />
            <div><p className="text-sm font-bold text-white">100M+</p><p className="text-[10px] text-white/55">Songs</p></div>
          </div>
          <div className="my-2 h-px bg-white/10" />
          <div className="flex items-center gap-3 py-1">
            <Globe2 className="text-cyan-200" size={20} />
            <div><p className="text-sm font-bold text-white">Global</p><p className="text-[10px] text-white/55">Sound worlds</p></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
        {modes.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              whileHover={{ y: -3 }}
              className={`flex min-w-0 items-center gap-3 rounded-2xl border border-white/[.09] bg-gradient-to-br ${item.tone} px-3 py-3.5 backdrop-blur-xl sm:px-3.5`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/30 text-violet-100">
                <Icon size={19} />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-xs font-bold text-white">{item.title}</span>
                <span className="mt-1 block truncate text-[10px] text-white/50">{item.sub}</span>
              </span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
