"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePlayer } from "@/app/context/AudioProvider";
import { BECALIVE_AUDIO_EXPERIENCES } from "@/app/player/becaliveAudioExperiences";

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
    selectBecalveExperience,
  } = usePlayer();

  const experience = BECALIVE_AUDIO_EXPERIENCES.find(
    (item) => item.id === mode
  );

  useEffect(() => {
    if (experience) {
      selectBecalveExperience(experience.id);
    }
  }, [experience, selectBecalveExperience]);

  if (!experience) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#05040c] px-6 text-white">
        <div className="max-w-md text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-violet-300">
            MOONWAVE
          </p>
          <h1 className="mt-4 text-3xl font-bold">Experience not found</h1>
          <p className="mt-3 text-sm text-violet-200/65">
            This experience does not exist or its address is invalid.
          </p>
          <Link
            href="/experiences"
            className="mt-7 inline-flex rounded-full border border-violet-300/30 bg-violet-500/15 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-500/30"
          >
            Return to Planet Stage
          </Link>
        </div>
      </main>
    );
  }

  const isBecaliveActive = currentSong?.id === "becalive";
  const isCurrentExperience = becaliveExperience.id === experience.id;

  const handlePlay = () => {
    if (isBecaliveActive) {
      if (!isPlaying) togglePlay();
      return;
    }

    const song = songs.find((item) => item.id === "becalive");

    if (song) {
      void playSong(song);
    }
  };

  const canPlay = isBecaliveActive || songs.some(
    (song) => song.id === "becalive"
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#05040c] px-5 pb-40 pt-10 text-[#f6f4ff] sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-600/15 blur-[120px]"
      />

      <div className="relative mx-auto max-w-5xl">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-violet-300/15 pb-6">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-cyan-300/75">
              MOONWAVE · MUSIC BEYOND MUSIC
            </p>
            <p className="mt-2 text-sm text-violet-200/60">
              BECALIVE · Planet Stage
            </p>
          </div>

          <Link
            href="/experiences"
            className="rounded-full border border-violet-300/25 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-violet-100 transition hover:border-cyan-300/50 hover:bg-violet-500/15"
          >
            ← All Experiences
          </Link>
        </header>

        <section className="relative mt-12 overflow-hidden rounded-[32px] border border-violet-300/20 bg-gradient-to-br from-[#17102e]/95 via-[#0b0920]/95 to-[#05040c] p-7 shadow-[0_25px_100px_rgba(0,0,0,0.45)] sm:p-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-cyan-300/10" />
          <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-violet-300/15" />

          <div className="relative">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-200">
                World {String(experience.number).padStart(2, "0")}
              </span>

              <span className="rounded-full border border-violet-300/20 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-violet-200/70">
                {experience.status === "ready" ? "Audio ready" : "Audio placeholder"}
              </span>
            </div>

            <p className="mt-9 text-xs font-bold uppercase tracking-[0.35em] text-violet-300/70">
              BECALIVE EXPERIENCE
            </p>

            <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight text-white sm:text-6xl">
              {experience.label}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-violet-100/75 sm:text-lg">
              {experience.tagline}
            </p>

            <div className="mt-9 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300/60">
                  Audio focus
                </p>
                <p className="mt-2 text-sm font-semibold text-white">
                  {experience.focus}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300/60">
                  Experience status
                </p>
                <p className="mt-2 text-sm font-semibold text-white">
                  {experience.status === "ready"
                    ? "Dedicated audio available"
                    : "Using the BECALIVE reference recording"}
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handlePlay}
                disabled={!canPlay}
                className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-600 px-7 py-3.5 text-sm font-bold text-white shadow-[0_0_30px_rgba(139,92,246,0.25)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isBecaliveActive && isPlaying
                  ? "BECALIVE Playing"
                  : isBecaliveActive
                    ? "Resume BECALIVE"
                    : "Play BECALIVE"}
              </button>

              <Link
                href="/now-playing"
                className="rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-violet-100 transition hover:bg-white/[0.09]"
              >
                Open Now Playing
              </Link>
            </div>

            {!canPlay && (
              <p className="mt-4 text-xs text-amber-200/75">
                BECALIVE is not currently available in the catalogue.
              </p>
            )}

            {experience.status !== "ready" && (
              <p className="mt-7 max-w-2xl text-xs leading-6 text-violet-200/50">
                This experience is not yet backed by its own audio file.
                The current BECALIVE reference recording will play until
                the dedicated version is added. Selecting this experience
                does not independently change Sonic Engine processing.
              </p>
            )}

            {isCurrentExperience && (
              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300/65">
                Selected experience
              </p>
            )}
          </div>
        </section>

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 text-xs text-violet-200/45">
          <span>One song. Different ways to experience it.</span>
          <Link
            href="/becalive"
            className="transition hover:text-cyan-200"
          >
            Explore the BECALIVE Universe →
          </Link>
        </footer>
      </div>
    </main>
  );
}
