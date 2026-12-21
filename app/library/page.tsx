"use client";
import { QueueAdd } from "@/app/components/player/EditionQueue";


import {
  BECALIVE_AUDIO_EXPERIENCES,
  BECALIVE_DURATIONS,
} from "../player/becaliveAudioExperiences";
import UniversalHeader from "@/app/components/layout/UniversalHeader";

import Image from "next/image";
import "./library-reference.css";
import { useEffect, useMemo, useState } from "react";
import {
  Heart,
  LayoutGrid,
  List,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";

import { useSearchContext } from "../components/search/SearchProvider";
import { usePlayer } from "../context/AudioProvider";
import { useLibrary } from "../context/LibraryProvider";
import { usePlaylists, isOfficialPlaylist } from "../context/PlaylistProvider";
import Link from "next/link";
import type { BecalveExperienceId } from "../player/sonicEngine";

interface LibraryModeCard {
  id: BecalveExperienceId;
  num: string;
  title: string;
  subtitle: string;
  category: "spatial" | "performance" | "core";
  image: string;
  duration: string;
}

const LIBRARY_MODE_ART: LibraryModeCard[] = [
  {
    id: "original",
    num: "01",
    title: "8D Instrumental",
    subtitle: "Spatial Instrumental",
    category: "core",
    image: "/moonwave/assets/library-premium/card-01.webp",
    duration: "5:53",
  },
  {
    id: "spatial-8d",
    num: "02",
    title: "8D Audio",
    subtitle: "Immersive 360°",
    category: "spatial",
    image: "/moonwave/assets/library-premium/card-02.webp",
    duration: "5:53",
  },
  {
    id: "instrumental",
    num: "03",
    title: "Instrumental",
    subtitle: "Pure Instrumental",
    category: "core",
    image: "/moonwave/assets/library-premium/card-03.webp",
    duration: "5:53",
  },
  {
    id: "live",
    num: "04",
    title: "Piano-Led Instrumental",
    subtitle: "Piano-Led Arrangement",
    category: "performance",
    image: "/moonwave/assets/library-premium/card-04.webp",
    duration: "6:12",
  },
  {
    id: "remix",
    num: "05",
    title: "Slowed + Reverb",
    subtitle: "Slow Motion & Reverb",
    category: "performance",
    image: "/moonwave/assets/library-premium/card-05.webp",
    duration: "5:38",
  },
  {
    id: "vocal",
    num: "06",
    title: "Vocal Boost",
    subtitle: "Vocal Clarity",
    category: "performance",
    image: "/moonwave/assets/library-premium/card-06.webp",
    duration: "5:53",
  },
  {
    id: "atmospheric",
    num: "07",
    title: "Atmosphere",
    subtitle: "FX Boost",
    category: "spatial",
    image: "/moonwave/assets/library-premium/card-07.webp",
    duration: "6:18",
  },
  {
    id: "moonwave-signature",
    num: "08",
    title: "BECALIVE Signature",
    subtitle: "Human Nature",
    category: "core",
    image: "/moonwave/assets/library-premium/card-08.webp",
    duration: "5:53",
  },
];

const LIBRARY_MODE_CARDS: LibraryModeCard[] =
  BECALIVE_AUDIO_EXPERIENCES.map((edition) => {
    const existing = LIBRARY_MODE_ART.find(
      (card) => card.id === edition.id
    );

    if (!existing) {
      throw new Error(
        `Missing Library artwork: ${edition.id}`
      );
    }

    const seconds = Math.floor(
      BECALIVE_DURATIONS[edition.id]
    );

    const duration =
      `${Math.floor(seconds / 60)}:` +
      String(seconds % 60).padStart(2, "0");

    return {
      ...existing,
      num: String(edition.number).padStart(2, "0"),
      title: edition.label,
      subtitle: edition.focus,
      duration,
    };
  });


import {
  Layers as LibraryLayers,
  AudioWaveform as LibraryWaveform,
  Music2 as LibraryMusic,
  Crown as LibraryCrown,
  ChevronDown as LibraryChevron,
} from "lucide-react";

type ModeFilter = "all" | "favorites" | "spatial" | "performance" | "instrumental" | "signature";

export default function LibraryPage() {
  const [savedExpanded, setSavedExpanded] = useState(true);
  const [targetPlaylist, setTargetPlaylist] = useState("");
  const [showPlaylistPicker, setShowPlaylistPicker] = useState(false);
  const [playlistMessage, setPlaylistMessage] = useState("");
  const {
    playlists, hydrated: playlistsReady, pending: playlistsPending,
    error: playlistError, refreshPlaylists, addSongToPlaylist,
  } = usePlaylists();
  const personalPlaylists = playlists.filter((pl) => !isOfficialPlaylist(pl.id));
  const { openSearch } = useSearchContext();
  const {
    songs,
    currentSong,
    isPlaying,
    playSong,
    togglePlay,
    becaliveExperience,
  } = usePlayer();
  const {
    isFavorite,
    toggleFavorite,
    favoriteExperienceIds: savedModes,
    toggleExperienceFavorite: toggleSavedMode,
    loading: libraryLoading,
    error: libraryError,
  } = useLibrary();

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filter, setFilter] = useState<ModeFilter>("all");


  const becaliveSong = useMemo(() => {
    return (
      songs.find((s) => s.id === "becalive") ?? null
    );
  }, [songs]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openSearch]);



  const visibleModes = useMemo(() => {
    if (filter === "favorites") {
      return LIBRARY_MODE_CARDS.filter((m) => savedModes.includes(m.id));
    }
    if (filter === "spatial") {
      return LIBRARY_MODE_CARDS.filter((m) =>
        m.id === "spatial-8d" || m.id === "original"
      );
    }
    if (filter === "performance") {
      return LIBRARY_MODE_CARDS.filter((m) =>
        m.id === "vocal" || m.id === "live"
      );
    }
    if (filter === "instrumental") {
      return LIBRARY_MODE_CARDS.filter((m) =>
        m.id === "instrumental" || m.id === "original"
      );
    }
    if (filter === "signature") {
      return LIBRARY_MODE_CARDS.filter((m) =>
        m.id === "moonwave-signature"
      );
    }
    return LIBRARY_MODE_CARDS;
  }, [filter, savedModes]);

  const savedTracks = useMemo(() => {
    return songs.filter((s) => isFavorite(s.id));
  }, [songs, isFavorite]);

  const handlePlayMode = (modeId: BecalveExperienceId) => {
    if (!becaliveSong) return;
    if (currentSong?.id === becaliveSong.id && becaliveExperience.id === modeId) {
      void togglePlay();
    } else {
      void playSong(becaliveSong, modeId);
    }
  };

  return (
    <div className="mw-library-premium relative flex min-h-dvh w-full overflow-x-hidden bg-[#04030f] text-white">
      {/* Unified Cosmic Backdrop */}
      <div className="mw-library-background pointer-events-none absolute inset-x-0 top-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage: "url('/moonwave/assets/library-premium/hero.webp')",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(124,58,237,0.24),transparent_54%),radial-gradient(circle_at_84%_72%,rgba(6,182,212,0.16),transparent_56%)]" />
        <div className="absolute inset-0 bg-[#04030f]/60" />
      </div>

      {/* Full-Bleed Main Stage (Zero Left/Right Gutter Gaps, Zero Box Outlines) */}
      <main className="mw-library-main relative z-10 min-w-0 flex-1 overflow-y-auto px-0 pb-36 pt-4">
        <div className="mw-library-stage w-full max-w-full px-4 sm:px-6 lg:px-8">
          {/* Top Search & Utility Bar */}
          <UniversalHeader />

          {/* Header & Filter Controls */}
          <section className="mw-library-heading flex flex-col gap-4 pt-1">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="min-w-0">
              <div className="mb-1 inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.26em] text-cyan-300/90">
                <Sparkles className="h-3.5 w-3.5" />
                <span>YOUR MUSIC LIBRARY</span>
              </div>
              <h1 className="text-3xl font-black tracking-tight text-white sm:text-[38px]">
                Your <span>BECALIVE</span> Collection
              </h1>
              <p className="mt-1 text-xs text-violet-200/70 sm:text-[13.5px]">
                Your saved experiences, favorite dimensions, and curated transmissions
              </p>
              </div>
              <Link
                href="/playlists"
                className="inline-flex shrink-0 items-center justify-center rounded-full border border-[#d5b57a]/40 bg-[#d5b57a]/10 px-4 py-2 text-xs font-semibold text-[#f2d29a] transition hover:bg-[#d5b57a]/20"
              >
                + Create Playlist
              </Link>
            </div>

            <div className="mw-library-filters flex flex-wrap items-center gap-2">
              {(
                [
                  { id: "all", label: "All Modes", icon: LayoutGrid },
                  { id: "favorites", label: "Favorites", icon: Heart },
                  { id: "spatial", label: "Spatial", icon: LibraryLayers },
                  { id: "performance", label: "Vocal & Live", icon: LibraryWaveform },
                  { id: "instrumental", label: "Instrumental", icon: LibraryMusic },
                  { id: "signature", label: "Signature", icon: LibraryCrown },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    aria-pressed={active}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      active
                        ? "bg-gradient-to-r from-[#8b5cf6] to-[#22d3ee] text-white shadow-[0_6px_22px_rgba(124,58,237,0.45)]"
                        : "bg-[#0e0a2a]/80 text-violet-200/75 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <tab.icon size={15} aria-hidden="true" />
                    {tab.label}
                  </button>
                );
              })}

              <div className="mw-library-view ml-auto flex items-center rounded-full bg-[#0e0a2a]/85 p-1">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                  className={`flex h-7 w-7 items-center justify-center rounded-full transition ${
                    viewMode === "grid"
                      ? "bg-violet-600 text-white shadow-[0_0_14px_rgba(139,92,246,0.5)]"
                      : "text-violet-200/65 hover:text-white"
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  aria-label="List view"
                  className={`flex h-7 w-7 items-center justify-center rounded-full transition ${
                    viewMode === "list"
                      ? "bg-violet-600 text-white shadow-[0_0_14px_rgba(139,92,246,0.5)]"
                      : "text-violet-200/65 hover:text-white"
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </section>

          {/* Original Master — one compact track row */}
          <section className="mw-library-master relative z-10 rounded-2xl border border-[#d5b57a]/20 bg-[#100b20]/85 px-3 py-2.5 sm:px-4">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/10 sm:h-14 sm:w-14">
                  <Image
                    src="/covers/becalive-official.png"
                    alt="BECALIVE official cover"
                    fill
                    sizes="56px"
                    unoptimized
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-bold text-white sm:text-base">BECALIVE</h2>
                  <p className="text-xs text-violet-200/75">Original Master</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={!becaliveSong}
                  onClick={() => {
                    if (!becaliveSong) return;
                    if (currentSong?.id === becaliveSong.id && becaliveExperience.id === "master") void togglePlay();
                    else void playSong(becaliveSong);
                  }}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-violet-600 px-3 py-2 text-xs font-semibold text-white disabled:opacity-40"
                >
                  {currentSong?.id === becaliveSong?.id && becaliveExperience.id === "master" && isPlaying
                    ? <><Pause size={14} /> Pause</>
                    : <><Play size={14} /> Play</>}
                </button>
                <button
                  type="button"
                  disabled={!becaliveSong || libraryLoading}
                  aria-pressed={Boolean(becaliveSong && isFavorite(becaliveSong.id))}
                  onClick={() => { if (becaliveSong) toggleFavorite(becaliveSong.id); }}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#d5b57a]/40 bg-[#d5b57a]/10 px-3 py-2 text-xs font-semibold text-[#f2d29a] hover:bg-[#d5b57a]/20 disabled:opacity-40"
                >
                  <Heart size={14} fill={becaliveSong && isFavorite(becaliveSong.id) ? "currentColor" : "none"} />
                  {becaliveSong && isFavorite(becaliveSong.id) ? "Remove from Library" : "Add to Library"}
                </button>
                <button
                  type="button"
                  disabled={!becaliveSong}
                  aria-expanded={showPlaylistPicker}
                  aria-controls="mw-master-playlist-picker"
                  onClick={() => { setShowPlaylistPicker((open) => !open); setPlaylistMessage(""); }}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-white/90 transition hover:border-cyan-300/50 disabled:opacity-40"
                >
                  + Add to Playlist
                </button>
              </div>
            </div>
            <div id="mw-master-playlist-picker" hidden={!showPlaylistPicker}>
              {showPlaylistPicker && (
                <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-white/10 pt-2">
                  {personalPlaylists.length > 0 ? (
                    <>
                      <select
                        aria-label="Choose a personal playlist"
                        value={targetPlaylist}
                        onChange={(event) => { setTargetPlaylist(event.target.value); setPlaylistMessage(""); }}
                        className="min-w-0 max-w-full rounded-xl border border-white/15 bg-[#100b20] px-3 py-2 text-xs text-white"
                      >
                        <option value="">Choose playlist</option>
                        {personalPlaylists.map((pl) => <option key={pl.id} value={pl.id}>{pl.title}</option>)}
                      </select>
                      <button
                        type="button"
                        disabled={!becaliveSong || !playlistsReady || playlistsPending || !personalPlaylists.some((pl) => pl.id === targetPlaylist) || personalPlaylists.some((pl) => pl.id === targetPlaylist && becaliveSong && pl.songs.includes(becaliveSong.id))}
                        onClick={async () => {
                          if (!becaliveSong || !targetPlaylist) return;
                          setPlaylistMessage("");
                          if (await addSongToPlaylist(targetPlaylist, becaliveSong)) setPlaylistMessage("Added to playlist.");
                        }}
                        className="rounded-full border border-[#d5b57a]/40 bg-[#d5b57a]/10 px-3 py-2 text-xs font-semibold text-[#f2d29a] disabled:opacity-40"
                      >
                        {personalPlaylists.some((pl) => pl.id === targetPlaylist && becaliveSong && pl.songs.includes(becaliveSong.id)) ? "Already added" : "Add"}
                      </button>
                    </>
                  ) : playlistsReady ? (
                    <p className="text-xs text-violet-200/75">
                      No personal playlists yet. <Link href="/playlists" className="font-semibold text-[#f2d29a] underline">Create one</Link>.
                    </p>
                  ) : !playlistError ? (
                    <span role="status" className="text-xs text-violet-200/70">Loading playlists...</span>
                  ) : null}
                  <p role="status" className="text-xs text-emerald-200">{playlistMessage}</p>
                </div>
              )}
            </div>
            {showPlaylistPicker && playlistError && (
              <div role="alert" className="mt-2 flex flex-wrap items-center gap-2 text-xs text-rose-300">
                {playlistError}
                {!playlistsReady && <button type="button" onClick={() => void refreshPlaylists()} className="underline">Retry</button>}
              </div>
            )}
          </section>

          {/* 8 BECALIVE Experience Cards (Grid or List, Borderless, Filled with mode-01..08.png) */}
          {visibleModes.length === 0 ? (
            <section className="rounded-[24px] bg-[#0a0720]/80 p-10 text-center shadow-[0_18px_50px_rgba(0,0,0,0.55)] backdrop-blur-2xl">
              <p className="text-sm font-bold text-white">
                No favorite modes selected yet
              </p>
              <p className="mt-1 text-xs text-violet-200/65">
                Use Add to Library on any BECALIVE edition to save it here.
              </p>
              <button
                type="button"
                onClick={() => setFilter("all")}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#22d3ee] px-5 py-2 text-xs font-bold text-white shadow-[0_8px_24px_rgba(124,58,237,0.45)]"
              >
                Show All 8 Dimensions
              </button>
            </section>
          ) : viewMode === "grid" ? (
            <section className="mw-library-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {visibleModes.map((mode) => {
                const isSelected = becaliveExperience.id === mode.id;
                const isModePlaying =
                  isSelected &&
                  isPlaying &&
                  becaliveSong &&
                  currentSong?.id === becaliveSong.id;
                const liked = savedModes.includes(mode.id);

                return (
                  <div
                    key={mode.id}
                    className={`mw-library-card group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] bg-[#08051c] p-5 transition duration-300 ${
                      isSelected
                        ? "shadow-[0_20px_50px_rgba(34,211,238,0.32),0_0_36px_rgba(139,92,246,0.42)]"
                        : "shadow-[0_16px_42px_rgba(0,0,0,0.58)] hover:shadow-[0_22px_50px_rgba(124,58,237,0.34)]"
                    }`}
                  >
                    <Image
                      unoptimized
                      src={mode.image}
                      alt={mode.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="mw-library-art pointer-events-none object-cover object-center opacity-100 transition duration-500 group-hover:opacity-100"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(5,3,18,0.22) 0%, transparent 35%, rgba(4,3,15,0.82) 100%)",
                      }}
                    />

                    <button
                      type="button"
                      disabled={!becaliveSong}
                      onClick={() => handlePlayMode(mode.id)}
                      aria-label={`${isModePlaying ? "Pause" : "Play"} ${mode.title}`}
                      className="relative z-10 flex min-h-0 w-full flex-1 flex-col justify-between gap-2 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2d29a] disabled:opacity-50"
                      style={{ background: "transparent", border: 0, padding: 0, boxShadow: "none" }}
                    >
                    <span className="flex w-full items-center justify-between gap-2">
                      <span className="rounded-full bg-black/45 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-violet-100/90 backdrop-blur-md">
                        {isSelected ? "ACTIVE · " + mode.num : mode.num}
                      </span>

                      <span className="flex items-center gap-2">
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-full text-white backdrop-blur-md transition group-hover:scale-105 ${
                            isSelected
                              ? "bg-gradient-to-r from-violet-500 to-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.55)]"
                              : "bg-black/50 group-hover:bg-violet-600"
                          }`}
                        >
                          {isModePlaying ? (
                            <Pause className="h-3.5 w-3.5 fill-current" />
                          ) : (
                            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                          )}
                        </span>
                      </span>
                    </span>

                    <span className="block w-full text-left">
                      <span className="block text-lg font-extrabold tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] sm:text-xl">
                        {mode.title}
                      </span>
                      <span className="mt-0.5 block text-xs italic text-violet-100/85 drop-shadow">
                        {mode.subtitle}
                      </span>
                    </span>
                    </button>
                    <div className="relative z-10">
                      <QueueAdd song={becaliveSong} edition={mode.id} />
                      <button
                        type="button"
                        disabled={libraryLoading}
                        aria-pressed={liked}
                        aria-label={liked ? `Remove ${mode.title} from Library` : `Add ${mode.title} to Library`}
                        onClick={() => toggleSavedMode(mode.id)}
                        className={`mt-2 inline-flex min-h-8 max-w-full items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold backdrop-blur-md transition disabled:opacity-40 ${liked ? "border-[#f2d29a]/65 bg-black/80 text-[#f2d29a]" : "border-white/25 bg-black/75 text-white hover:border-[#f2d29a]"}`}
                      >
                        <Heart size={13} className="shrink-0" fill={liked ? "#f2d29a" : "none"} />
                        {liked ? "Remove" : "Add to Library"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </section>
          ) : (
            <section className="space-y-2.5">
              {visibleModes.map((mode) => {
                const isSelected = becaliveExperience.id === mode.id;
                const liked = savedModes.includes(mode.id);
                return (
                  <div
                    key={mode.id}
                    className={`group flex flex-wrap cursor-pointer items-center justify-between gap-3 rounded-2xl bg-[#0a0720]/80 p-3 backdrop-blur-xl transition hover:bg-[#130e36]/90 ${
                      isSelected
                        ? "shadow-[0_0_28px_rgba(34,211,238,0.28)]"
                        : "shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
                    }`}
                  >
                    <button
                      type="button"
                      disabled={!becaliveSong}
                      onClick={() => handlePlayMode(mode.id)}
                      aria-label={`${isSelected && isPlaying && currentSong?.id === becaliveSong?.id ? "Pause" : "Play"} ${mode.title}`}
                      className="flex min-w-0 flex-1 items-center gap-3.5 rounded-xl text-left disabled:opacity-40"
                      style={{ background: "transparent", border: 0, padding: 0, boxShadow: "none" }}
                    >
                      <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl">
                        <Image
                          unoptimized
                          src={mode.image}
                          alt={mode.title}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </span>
                      <span className="min-w-0 flex-1 text-left">
                        <span className="flex items-center gap-2">
                          <span className="text-[11px] font-bold text-cyan-300">
                            {mode.num}
                          </span>
                          <span className="truncate text-sm font-extrabold text-white">
                            {mode.title}
                          </span>
                        </span>
                        <span className="block truncate text-xs text-violet-200/70">
                          {mode.subtitle}
                        </span>
                      </span>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-600/80 text-white transition group-hover:bg-violet-500">
                        {isSelected && isPlaying && currentSong?.id === becaliveSong?.id ? (
                          <Pause className="h-3.5 w-3.5 fill-current" />
                        ) : (
                          <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                        )}
                      </span>
                    </button>

                    <div className="flex items-center gap-3">
                      <QueueAdd song={becaliveSong} edition={mode.id} />
                      <button
                        type="button"
                        onClick={() => toggleSavedMode(mode.id)}
                        disabled={libraryLoading}
                        aria-pressed={liked}
                        aria-label={liked ? `Remove ${mode.title} from Library` : `Add ${mode.title} to Library`}
                        className="flex min-h-9 shrink-0 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-2.5 text-xs font-semibold text-white/90 hover:bg-white/15 disabled:opacity-40"
                      >
                        <Heart
                          className="h-3.5 w-3.5"
                          fill={liked ? "#f2d29a" : "none"}
                          color={liked ? "#f2d29a" : "currentColor"}
                        />
                        {liked ? "Remove" : "Add to Library"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </section>
          )}

          {libraryError && (
            <p role="alert" className="text-sm text-rose-300">
              {libraryError}
            </p>
          )}

          {libraryLoading && (
            <p role="status" className="text-xs text-violet-200/65">
              Loading your library...
            </p>
          )}

          {/* Saved Transmissions & Tracks (Frameless Rows) */}
          {!libraryLoading && savedTracks.length === 0 && (
            <section className="mw-library-saved space-y-3 pt-2">
              <div className="mw-library-transmission-copy"><div className="mw-library-transmission-icon"><LibraryLayers size={23} /></div><div>
              <h2 className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                Saved Transmissions
              </h2>
              <p className="text-xs text-violet-200/65">
                Save your favorite songs to build your personal library.
              </p></div></div>
            </section>
          )}

          {savedTracks.length > 0 && (
            <section className="mw-library-saved space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <div className="mw-library-transmission-copy">
                  <div className="mw-library-transmission-icon">
                    <LibraryWaveform size={25} />
                  </div>
                  <div>
                  <h2 className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                    Saved Transmissions
                  </h2>
                  <p className="text-xs text-violet-200/65">
                    Instant playback across your MoonWave library
                  </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSavedExpanded(v => !v)}
                  aria-expanded={savedExpanded}
                  aria-controls="library-saved-tracks"
                  className="mw-library-saved-toggle"
                >
                  {savedTracks.length} {savedTracks.length === 1 ? "Track" : "Tracks"}
                  <LibraryChevron
                    size={14}
                    className={savedExpanded ? "rotate-180" : ""}
                  />
                </button>
              </div>

              <div
                id="library-saved-tracks"
                hidden={!savedExpanded}
                className={savedExpanded ? "grid grid-cols-1 gap-2.5 md:grid-cols-2" : "hidden"}
              >
                {savedTracks.map((song) => {
                  const active = currentSong?.id === song.id && (song.id !== "becalive" || becaliveExperience.id === "master");
                  const songLiked = isFavorite(song.id);
                  return (
                    <div
                      key={song.id}
                      onClick={() => {
                        if (active) void togglePlay();
                        else void playSong(song);
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                          e.preventDefault();
                          if (active) void togglePlay();
                          else void playSong(song);
                        }
                      }}
                      className={`group flex flex-wrap cursor-pointer items-center justify-between gap-3 rounded-2xl bg-[#09061d]/85 p-3 backdrop-blur-xl transition hover:bg-[#130e36] ${
                        active
                          ? "shadow-[0_0_26px_rgba(139,92,246,0.35)]"
                          : "shadow-[0_10px_24px_rgba(0,0,0,0.4)]"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl">
                          <Image
                            unoptimized
                            src={song.image || "/covers/becalive-official.png"}
                            alt={song.title}
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-extrabold text-white sm:text-sm">
                            {song.title}
                          </p>
                          <p className="truncate text-[11px] text-violet-200/65">
                            {song.artist}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(song.id);
                          }}
                          disabled={libraryLoading}
                          aria-label={`Remove ${song.title} from Library`}
                          className="flex min-h-9 shrink-0 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-2.5 text-xs font-semibold text-white/90 transition hover:bg-white/15 disabled:opacity-40"
                        >
                          <Heart
                            className="h-3.5 w-3.5"
                            fill={songLiked ? "#f2d29a" : "none"}
                            color={songLiked ? "#f2d29a" : "currentColor"}
                          />
                          Remove
                        </button>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition group-hover:bg-violet-500">
                          {active && isPlaying ? (
                            <Pause className="h-3.5 w-3.5 fill-current" />
                          ) : (
                            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                          )}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
