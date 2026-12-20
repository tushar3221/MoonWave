"use client";

import Image from "next/image";
import { Check, Headphones } from "lucide-react";
import { usePlayer } from "@/app/context/AudioProvider";
import type { BecalvePlaybackId } from "@/app/player/sonicEngine";
import { BECALIVE_AUDIO_EXPERIENCES } from "@/app/player/becaliveAudioExperiences";

interface Props {
  variant?: "grid" | "compact";
}

const ARTWORK: Record<string, { tag: string; image: string }> = {
  "spatial-8d": { tag: "8D", image: "/moonwave/experiences/spatial-8d.png" },
  instrumental: { tag: "SCORE", image: "/moonwave/experiences/instrumental.png" },
  vocal: { tag: "VOICE", image: "/moonwave/experiences/vocal.png" },
  atmospheric: { tag: "FX", image: "/moonwave/experiences/atmosphere.png" },
  remix: { tag: "SLOW", image: "/moonwave/experiences/remix.png" },
  live: { tag: "PIANO", image: "/moonwave/experiences/live.png" },
  "moonwave-signature": { tag: "SIGNATURE", image: "/moonwave/experiences/signature.png" },
  original: { tag: "8D SCORE", image: "/moonwave/experiences/orignal.png" },
};

export default function BecaliveExperienceSelector({ variant = "grid" }: Props) {
  const {
    songs,
    currentSong,
    becaliveExperience,
    playSong,
    isPlaying,
    togglePlay,
  } = usePlayer();

  const selectExperience = (id: BecalvePlaybackId) => {
    const song = songs.find((item) => item.id === "becalive");
    if (!song) return;
    if (currentSong?.id === song.id && becaliveExperience.id === id) {
      if (!isPlaying) void togglePlay();
    } else {
      void playSong(song, id);
    }
  };

  if (variant === "compact") {
    return (
      <section className="w-full rounded-2xl border border-violet-300/15 bg-[#09051d]/75 p-3 backdrop-blur-xl">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-cyan-300/75">
              BECALIVE EXPERIENCES
            </p>
            <p className="mt-1 text-sm font-bold text-white">
              {becaliveExperience.label}
            </p>
          </div>
          <Headphones size={17} className="text-cyan-300" />
        </div>

        <div className="flex flex-wrap gap-2">
          {[{ id: "master" as const, shortLabel: "Original", tagline: "The original BECALIVE master." }, ...BECALIVE_AUDIO_EXPERIENCES].map((experience) => {
            const active = becaliveExperience.id === experience.id;

            return (
              <button
                key={experience.id}
                type="button"
                onClick={() => selectExperience(experience.id)}
                aria-pressed={active}
                title={experience.tagline}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-[11px] font-semibold transition ${
                  active
                    ? "border-cyan-300/60 bg-cyan-400/15 text-cyan-100"
                    : "border-white/10 bg-white/[0.035] text-violet-100/75 hover:border-violet-300/40 hover:text-white"
                }`}
              >
                {active && <Check size={12} />}
                {experience.shortLabel}
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-[10px] text-violet-200/55">
          Original master and eight dedicated audio versions.
        </p>
      </section>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-8">
      {BECALIVE_AUDIO_EXPERIENCES.map((experience) => {
        const active = becaliveExperience.id === experience.id;
        const artwork = ARTWORK[experience.id];

        return (
          <button
            key={experience.id}
            type="button"
            onClick={() => selectExperience(experience.id)}
            aria-pressed={active}
            title={experience.tagline}
            className="group flex flex-col items-center text-center"
          >
            <div
              className={`relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full shadow-[0_12px_32px_rgba(0,0,0,0.55)] transition duration-300 group-hover:scale-105 sm:h-28 sm:w-28 ${
                active
                  ? "ring-2 ring-cyan-300 shadow-[0_0_32px_rgba(34,211,238,0.5)]"
                  : "ring-1 ring-white/15"
              }`}
            >
              <Image
                unoptimized
                src={artwork.image}
                alt={experience.label}
                fill
                sizes="112px"
                className="rounded-full object-cover"
              />
              <div className="absolute inset-0 rounded-full bg-black/40" />
              <span className="relative z-10 text-[10px] font-black uppercase tracking-wider text-cyan-100">
                {artwork.tag}
              </span>
              {active && (
                <span className="absolute right-2 top-2 z-20 flex h-5 w-5 items-center justify-center rounded-full bg-cyan-300 text-[#050412]">
                  <Check size={12} />
                </span>
              )}
            </div>

            <span className={`mt-3 text-xs font-bold sm:text-sm ${active ? "text-cyan-200" : "text-violet-100/85"}`}>
              {experience.label}
            </span>
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-violet-200/45">
              {experience.status === "ready" ? "Ready" : "Placeholder"}
            </span>
          </button>
        );
      })}
    </div>
  );
}
