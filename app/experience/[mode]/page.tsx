"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Play, Pause, Headphones } from "lucide-react";
import { usePlayer } from "@/app/context/AudioProvider";
import { BECALIVE_AUDIO_EXPERIENCES } from "@/app/player/becaliveAudioExperiences";

const artwork: Record<string, string> = {
  "spatial-8d": "spatial-8d.png",
  instrumental: "instrumental.png",
  vocal: "vocal.png",
  atmospheric: "atmosphere.png",
  remix: "remix.png",
  live: "live.png",
  "moonwave-signature": "signature.png",
  original: "orignal.png",
};

interface Props {
  mode?: string;
}

export default function MoonWaveSubPage({ mode }: Props) {
  const {
    songs,
    currentSong,
    isPlaying,
    togglePlay,
    playSong,
    becaliveExperience,
  } = usePlayer();

  const experience = BECALIVE_AUDIO_EXPERIENCES.find(
    (item) => item.id === mode
  );

  if (!experience) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-[#080611] p-8 text-white">
        <div className="text-center">
          <h1 className="font-serif text-3xl text-[#e8d2a1]">
            Experience not found
          </h1>
          <Link href="/experiences" className="mt-6 inline-block text-white/70">
            Return to Planet Stage
          </Link>
        </div>
      </main>
    );
  }

  const song = songs.find((item) => item.id === "becalive");
  const active =
    currentSong?.id === "becalive" &&
    becaliveExperience.id === experience.id;

  const playing = active && isPlaying;
  const cover = `/moonwave/experiences/${artwork[experience.id]}`;

  const handlePlay = () => {
    if (active) {
      togglePlay();
      return;
    }
    if (song) void playSong(song, experience.id);
  };

  return (
    <main className="relative isolate min-h-dvh overflow-hidden bg-[#080611] px-5 pb-48 pt-7 text-white sm:px-10 lg:px-14">

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <Image
          src={cover}
          alt=""
          fill
          sizes="100vw"
          className="scale-110 object-cover opacity-30 blur-[65px]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080611] via-[#080611]/70 to-[#080611]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080611] via-transparent to-[#080611]/50" />
      </div>

      <header className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
        <div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#d6bb80]">
            MoonWave
          </p>
          <p className="mt-2 text-sm tracking-widest text-white/50">
            Planet Stage
          </p>
        </div>

        <Link
          href="/experiences"
          className="inline-flex items-center gap-2 rounded-full border border-[#d6bb80]/25 bg-black/20 px-5 py-3 text-xs text-[#ead6ae] transition hover:bg-white/10"
        >
          <ArrowLeft size={15} />
          All Experiences
        </Link>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-12 py-12 lg:grid-cols-[1fr_0.85fr] lg:gap-16 lg:py-16">

        <div className="order-2 lg:order-1">
          <p className="text-xs uppercase tracking-[0.3em] text-[#d6bb80]">
            Dimension {String(experience.number).padStart(2, "0")} / 08
          </p>

          <p className="mt-7 text-xs uppercase tracking-[0.35em] text-white/50">
            BECALIVE
          </p>

          <h1 className="mt-3 font-serif text-4xl font-normal leading-tight text-[#f0d9a8] sm:text-5xl xl:text-6xl">
            {experience.label}
          </h1>

          <p className="mt-4 text-sm italic tracking-wide text-[#e2c996]/75">
            A Creation for Humanity
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65">
            {experience.tagline}
          </p>

          <div className="mt-8 flex items-center gap-4">
            <Headphones size={24} className="text-[#d6bb80]" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                Listening dimension
              </p>
              <p className="mt-1 text-sm text-[#ead6ae]">
                {experience.focus}
              </p>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handlePlay}
              disabled={!active && !song}
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#a8894d] via-[#ead5a2] to-[#c4a36a] px-7 py-4 text-sm font-semibold text-[#17101c] shadow-[0_0_35px_rgba(212,175,100,0.2)] transition hover:brightness-110 disabled:opacity-40"
            >
              {playing ? <Pause size={18} /> : <Play size={18} fill="currentColor" />}
              {playing ? "Pause Experience" : active ? "Resume Experience" : "Play Experience"}
            </button>

            <Link
              href="/now-playing"
              className="inline-flex items-center gap-2 rounded-full border border-[#d6bb80]/25 bg-white/[0.04] px-6 py-4 text-sm text-[#ead6ae] transition hover:bg-white/10"
            >
              Now Playing
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <p role="status" className="mt-5 text-xs tracking-wide text-white/45">
            {!active && !song
              ? "BECALIVE is currently unavailable."
              : playing
                ? "Currently playing"
                : experience.status === "ready"
                  ? "Dedicated audio edition"
                  : "Reference recording"}
          </p>
        </div>

        <div className="order-1 flex justify-center lg:order-2">
          <div className="relative aspect-square w-full max-w-[410px] rounded-full border border-[#d6bb80]/35 p-3 shadow-[0_0_80px_rgba(190,145,85,0.15)]">
            <div className="absolute -inset-3 rounded-full border border-[#d6bb80]/10" />
            <div className="relative h-full w-full overflow-hidden rounded-full">
              <Image
                src={cover}
                alt={experience.label}
                fill
                priority
                sizes="(max-width: 768px) 80vw, 410px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-[#d6bb80]/15 pt-6">
        <p className="font-serif text-sm italic text-[#d6bb80]/70">
          One creation. Eight dimensions.
        </p>

        <Link href="/becalive" className="text-xs tracking-wide text-[#ead6ae]/75 hover:text-white">
          Discover BECALIVE →
        </Link>
      </footer>
    </main>
  );
}
