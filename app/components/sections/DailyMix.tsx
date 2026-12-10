"use client";

import Link from "next/link";
import { ArrowRight, Compass, Disc3, Flame, Headphones, Heart, Play, Radio, Sparkles } from "lucide-react";
import { usePlayer } from "@/app/context/AudioProvider";

const UNIVERSE_CARDS = [
  { title: "AI DJ", sub: "Your Personal DJ", icon: Headphones, tone: "from-[#1e1042] via-[#120b29] to-[#080614]", ring: "border-violet-400/25", idx: 0 },
  { title: "Spatial Audio", sub: "Feel the Depth", icon: Radio, tone: "from-[#0b2542] via-[#0c1229] to-[#080614]", ring: "border-cyan-400/25", idx: 1 },
  { title: "Mood", sub: "Every Emotion", icon: Heart, tone: "from-[#3b1d14] via-[#1c0e18] to-[#080614]", ring: "border-amber-400/25", idx: 2 },
  { title: "Genres", sub: "Explore Vibes", icon: Disc3, tone: "from-[#2d1047] via-[#150a28] to-[#080614]", ring: "border-fuchsia-400/25", idx: 3 },
  { title: "Activities", sub: "Music for You", icon: Flame, tone: "from-[#0c273b] via-[#0b1326] to-[#080614]", ring: "border-sky-400/25", idx: 4 },
  { title: "New Releases", sub: "Fresh Drops", icon: Sparkles, tone: "from-[#17184a] via-[#0e0c29] to-[#080614]", ring: "border-indigo-400/25", idx: 5 },
];

const WORLD_CARDS = [
  { title: "Moon Vibes", sub: "Your mood. Our music.", tone: "from-[#3b156e] via-[#190b38] to-[#080614]", idx: 0 },
  { title: "Chill Zone", sub: "Relax. Breathe. Listen.", tone: "from-[#5c2511] via-[#261014] to-[#080614]", idx: 1 },
  { title: "Focus Flow", sub: "Deep Work. Deep Sound.", tone: "from-[#0d3554] via-[#0b152b] to-[#080614]", idx: 2 },
  { title: "Late Night", sub: "Music for dreamers.", tone: "from-[#2e1259] via-[#140a2b] to-[#080614]", idx: 3 },
];

const JOURNEY_STAGES = [
  { label: "Enter", sub: "the Atmosphere" },
  { label: "Rise", sub: "Feel the Energy" },
  { label: "Peak", sub: "Reach the High" },
  { label: "Drift", sub: "Slow Down" },
  { label: "Outro", sub: "Return to Silence" },
];

export default function DailyMix() {
  const { songs, playSong } = usePlayer();
  const list = songs ?? [];
  const playAt = (i: number) => list.length && playSong(list[i % list.length]);

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-base font-extrabold text-white sm:text-lg">
              <Sparkles size={17} className="text-cyan-300" /> Your Sound Universe
            </h2>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
              Discover Music Through Experiences
            </p>
          </div>
          <Link href="/explore" className="inline-flex items-center gap-1 text-xs font-semibold text-white/75 hover:text-cyan-300">
            Explore All <ArrowRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
          {UNIVERSE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.title}
                type="button"
                onClick={() => playAt(card.idx)}
                className={`group flex h-[92px] flex-col justify-between rounded-2xl border ${card.ring} bg-gradient-to-br ${card.tone} p-3.5 text-left transition hover:-translate-y-0.5 hover:border-cyan-300/45`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-white">{card.title}</p>
                    <p className="truncate text-[11px] text-white/65">{card.sub}</p>
                  </div>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/40 text-cyan-200">
                    <Icon size={13} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-base font-extrabold text-white sm:text-lg">
              <Compass size={17} className="text-violet-300" /> Made for Your World
            </h2>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
              Personalized Listening Environments
            </p>
          </div>
          <Link href="/playlists" className="inline-flex items-center gap-1 text-xs font-semibold text-white/75 hover:text-violet-300">
            View All <ArrowRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
          {WORLD_CARDS.map((card) => (
            <div
              key={card.title}
              onClick={() => playAt(card.idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && playAt(card.idx)}
              className={`group flex h-[124px] cursor-pointer items-end justify-between rounded-2xl border border-white/12 bg-gradient-to-br ${card.tone} p-4 transition hover:-translate-y-0.5 hover:border-violet-300/45`}
            >
              <div className="min-w-0 pr-3">
                <h3 className="truncate text-lg font-extrabold text-white">{card.title}</h3>
                <p className="truncate text-xs text-white/70">{card.sub}</p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/45 text-white transition group-hover:bg-[#8B5CF6]">
                <Play size={15} fill="currentColor" />
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-violet-300" />
          <h2 className="text-base font-extrabold text-white sm:text-lg">The Sonic Journey</h2>
          <span className="rounded-full border-violet-300/35 bg-violet-500/20 px-2.5 py-0.5 text-[10px] font-bold text-violet-200">
            Signature
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border-violet-400/20 bg-gradient-to-r from-[#170933] via-[#100926] to-[#0a1329] p-4 lg:col-span-9">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {JOURNEY_STAGES.map((st, idx) => (
                <button
                  key={st.label}
                  type="button"
                  onClick={() => playAt(idx)}
                  className="rounded-xl bg-black/25 px-3 py-2.5 text-center transition hover:border-cyan-300/45"
                >
                  <p className="text-xs font-bold text-white">{st.label}</p>
                  <p className="mt-0.5 text-[10px] text-white/60">{st.sub}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-2xl bg-[#0c0a1d]/85 p-4 lg:col-span-3">
            <p className="text-xs font-bold text-white">Let the music take you on a journey...</p>
            <button
              type="button"
              onClick={() => playAt(0)}
              className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] px-4 py-2 text-xs font-bold text-white"
            >
              Start Journey →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
