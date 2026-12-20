"use client";

import Image from "next/image";
import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, Search, Sparkles, X, Waves } from "lucide-react";

import { useSearchContext } from "./SearchProvider";
import { usePlayer } from "../../context/AudioProvider";
import type { BecalveExperience } from "../../player/sonicEngine";
import SearchResults from "./SearchResults";
import SearchEmpty from "./SearchEmpty";

const QUICK_PICKS = [
  "BECALIVE",
  "8D Audio",
  "Instrumental",
  "BECALIVE Signature",
] as const;

export default function SearchModal() {
  const {
    open,
    closeSearch,
    query,
    setQuery,
    results,
    saveHistory,
  } = useSearchContext();

  const {
    songs,
    currentSong,
    becaliveExperience,
    isPlaying,
    togglePlay,
    playSong,
    becaliveExperiences,
  } = usePlayer();

  const featuredTrack = useMemo(() => {
    return (
      songs.find(
        (song) =>
          song.id === "becalive" ||
          song.title?.toLowerCase().includes("becalive")
      ) ?? null
    );
  }, [songs]);

  const trimmed = query.trim();
  const normalizedQuery = trimmed.toLowerCase();

  const experienceResults = useMemo(() => {
    if (!normalizedQuery) return [];

    return becaliveExperiences.filter((experience) => {
      const searchableText = [
        "becalive",
        experience.id,
        experience.label,
        experience.shortLabel,
        experience.tagline,
        experience.focus,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  }, [becaliveExperiences, normalizedQuery]);

  const selectExperience = async (experience: BecalveExperience) => {
    saveHistory(`BECALIVE · ${experience.label}`);

    setQuery("");
    closeSearch();

    if (featuredTrack) {
      if (currentSong?.id === featuredTrack.id && becaliveExperience.id === experience.id) {
        if (!isPlaying) void togglePlay();
      } else {
        await playSong(featuredTrack, experience.id);
      }
    }
  };

  const resultCount = results.length + experienceResults.length;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeSearch}
          className="fixed inset-0 z-[200] flex items-start justify-center overflow-y-auto bg-[#03020c]/45 px-4 pb-24 pt-14 backdrop-blur-md sm:px-6 sm:pt-16"
        >
          <div className="pointer-events-none fixed inset-0 overflow-hidden">
            <div
              className="absolute left-1/2 top-8 h-[460px] w-[720px] -translate-x-1/2 rounded-full blur-[160px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(139,92,246,0.22) 0%, rgba(34,211,238,0.12) 55%, transparent 78%)",
              }}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Discover MoonWave"
            onClick={(event) => event.stopPropagation()}
            className="relative z-10 w-full max-w-[720px] overflow-hidden rounded-[28px] border border-white/10 bg-[#090817]/90 shadow-[0_32px_120px_rgba(0,0,0,0.8),0_0_60px_rgba(139,92,246,0.18),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-3xl"
          >
            <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/65 to-transparent" />

            {/* Header */}
            <div className="flex items-center justify-between gap-4 px-6 pb-4 pt-6">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-violet-300/30 bg-gradient-to-br from-violet-500/20 via-[#120d2e] to-cyan-400/15 shadow-[0_0_24px_rgba(139,92,246,0.28)]">
                  <Sparkles className="h-4 w-4 text-violet-300" />
                </div>

                <div>
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-base font-black tracking-tight text-white sm:text-lg">
                      Discover MoonWave
                    </h2>

                  </div>

                  <p className="mt-0.5 text-xs text-violet-200/60">
                    One creation. Eight experiences.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/65 transition hover:border-cyan-300/45 hover:bg-white/[0.09] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Search input */}
            <div className="space-y-3.5 px-6 pb-5">
              <div className="flex h-12 items-center gap-3 rounded-full border border-white/15 bg-white/[0.035] px-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition focus-within:border-white/30">
                <Search className="h-4 w-4 shrink-0 text-violet-200/75" />

                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Find your next experience..."
                  aria-label="Search MoonWave"
                  data-moonwave-search-input
                  className="min-w-0 flex-1 bg-transparent text-sm font-medium text-white placeholder-white/50 outline-none focus-visible:outline-none"
                />

                <span className="shrink-0 rounded-lg border border-white/12 bg-white/[0.05] px-2.5 py-1 text-[10px] font-bold tracking-wider text-violet-100/80">
                  ⌘ K
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-[10px] font-extrabold uppercase tracking-[0.22em] text-violet-200/50">
                  QUICK:
                </span>

                {QUICK_PICKS.map((pick) => {
                  const selected =
                    normalizedQuery === pick.toLowerCase();

                  return (
                    <button
                      key={pick}
                      type="button"
                      onClick={() => setQuery(pick)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        selected
                          ? "border border-cyan-300/50 bg-gradient-to-r from-violet-600/40 to-cyan-500/25 text-white shadow-[0_0_18px_rgba(139,92,246,0.3)]"
                          : "border border-white/12 bg-[#110c2b]/80 text-violet-100/80 hover:border-violet-300/40 hover:bg-violet-500/20 hover:text-white"
                      }`}
                    >
                      {pick}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Results */}
            <div className="border-t border-white/10 bg-[#050410]/70 px-6 py-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,0.85)]" />

                  <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-violet-100/85">
                    {trimmed
                      ? `DISCOVERY RESULTS (${resultCount})`
                      : "FEATURED CREATION"}
                  </span>
                </div>

                <span className="text-[11px] text-white/45">
                  Press ESC to close
                </span>
              </div>

              {trimmed ? (
                <div className="max-h-[390px] space-y-4 overflow-y-auto pr-1">
                  {experienceResults.length > 0 && (
                    <section>
                      <div className="mb-2 flex items-center gap-2 px-2">
                        <Waves className="h-3.5 w-3.5 text-cyan-300" />
                        <h3 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-cyan-200/80">
                          BECALIVE · Listening Experiences
                        </h3>
                      </div>

                      <div className="flex flex-col gap-1">
                        {experienceResults.map((experience) => (
                          <motion.button
                            key={experience.id}
                            type="button"
                            whileHover={{ scale: 1.008 }}
                            whileTap={{ scale: 0.985 }}
                            onClick={() => void selectExperience(experience)}
                            aria-label={`Play BECALIVE in ${experience.label} mode`}
                            className="group flex w-full items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-3 text-left transition hover:border-violet-300/30 hover:bg-gradient-to-r hover:from-violet-600/15 hover:to-cyan-500/10"
                          >
                            <span
                              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-xs font-black"
                              style={{
                                color: experience.accent,
                                borderColor: `${experience.accent}55`,
                                backgroundColor: `${experience.accent}12`,
                              }}
                            >
                              {String(experience.number).padStart(2, "0")}
                            </span>

                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-sm font-bold text-white transition group-hover:text-cyan-200">
                                {experience.label}
                              </span>
                              <span className="mt-0.5 block truncate text-xs text-violet-200/60">
                                {experience.tagline}
                              </span>
                            </span>

                            <span className="hidden shrink-0 text-[10px] font-semibold uppercase tracking-wider text-violet-200/50 sm:block">
                              {experience.focus}
                            </span>

                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-violet-300/25 bg-violet-500/15 text-white transition group-hover:border-cyan-300/60 group-hover:bg-violet-600">
                              <Play className="h-3 w-3 fill-current" />
                            </span>
                          </motion.button>
                        ))}
                      </div>
                    </section>
                  )}

                  {results.length > 0 && (
                    <section>
                      {experienceResults.length > 0 && (
                        <div className="mb-2 px-2">
                          <h3 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-violet-200/65">
                            Music Catalogue
                          </h3>
                        </div>
                      )}

                      <SearchResults />
                    </section>
                  )}

                  {resultCount === 0 && <SearchEmpty />}
                </div>
              ) : featuredTrack ? (
                <button
                  type="button"
                  onClick={() => {
                    void playSong(featuredTrack);
                    closeSearch();
                  }}
                  className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0b0820]/85 px-4 py-3 text-left transition hover:border-cyan-300/40 hover:bg-[#120d30]"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.5)]">
                      <Image
                        unoptimized
                        src={featuredTrack.image || "/covers/becalive-official.png"}
                        alt={featuredTrack.title}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-black tracking-tight text-white">
                        {featuredTrack.title}
                      </p>
                      <p className="truncate text-xs text-violet-200/65">
                        {featuredTrack.artist}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3.5">
                    <span className="rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-violet-200/80">
                      BECALIVE
                    </span>

                    <span className="text-xs font-medium text-white/55">
                      {featuredTrack.durationLabel}
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-500/25 text-white transition group-hover:bg-gradient-to-r group-hover:from-violet-500 group-hover:to-cyan-400">
                      <Play className="h-3.5 w-3.5 fill-current" />
                    </span>
                  </div>
                </button>
              ) : (
                <SearchEmpty />
              )}
            </div>

            {!trimmed && (
              <section className="border-t border-white/[0.07] px-4 py-4 sm:px-6">
                <div className="mb-3 flex items-center gap-2">
                  <Waves className="h-4 w-4 text-cyan-300" />
                  <h3 className="text-sm font-semibold text-white">
                    Eight Sonic Dimensions
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {becaliveExperiences.map((experience) => (
                    <button
                      key={experience.id}
                      type="button"
                      onClick={() => void selectExperience(experience)}
                      className="group flex min-w-0 items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2.5 text-left transition hover:border-violet-300/35 hover:bg-violet-500/10"
                    >
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[11px] font-semibold"
                        style={{
                          color: experience.accent,
                          backgroundColor: `${experience.accent}15`,
                        }}
                      >
                        {String(experience.number).padStart(2, "0")}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-semibold text-white">
                          {experience.label}
                        </span>
                        <span className="mt-0.5 block text-[10px] text-violet-200/60">
                          {experience.focus}
                        </span>
                      </span>

                      <Play className="h-3 w-3 shrink-0 text-violet-200/60 transition group-hover:text-white" />
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#060512]/90 px-6 py-3.5 text-[10px]">
              <span className="font-extrabold uppercase tracking-[0.24em] text-white/55">
                MOONWAVE · MUSIC BEYOND MUSIC
              </span>
              <span className="text-white/40">
                Select a track or experience to begin
              </span>
            </div>

            <div className="pointer-events-none absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-violet-400/55 to-transparent" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
