"use client";

import UniversalHeader from "@/app/components/layout/UniversalHeader";

import Image from "next/image";
import "./playlists-reference.css";
import { getBecaliveAudioExperience } from "../player/becaliveAudioExperiences";
import {
  FolderOpen,
  LayoutGrid,
  Heart,
  Footprints,
  Layers,
  Headphones,
  Moon,
  Target,
  Zap,
  Flower2,
  Dumbbell,
  Plane,
  PartyPopper,
  BedDouble,
  BookOpen,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ListMusic,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";

import { useSearchContext } from "../components/search/SearchProvider";
import { usePlayer } from "../context/AudioProvider";
import { usePlaylists, isOfficialPlaylist } from "../context/PlaylistProvider";
import type { BecalveExperienceId } from "../player/sonicEngine";

type FilterCategory = "All" | "Mood" | "Activity" | "Genre" | "Theme";

const FILTER_TABS: FilterCategory[] = [
  "All",
  "Mood",
  "Activity",
  "Genre",
  "Theme",
];

interface LuxuryPlaylistCard {
  id: string;
  title: string;
  subtitle: string;
  tracksLabel: string;
  category: Exclude<FilterCategory, "All">;
  mode: BecalveExperienceId;
  image: string;
  href: string;
}

const FEATURED_PLAYLISTS: LuxuryPlaylistCard[] = [
  {
    id: "deep-focus",
    title: "Deep Focus",
    subtitle: "Clear horizon · Unbroken flow",
    tracksLabel: getBecaliveAudioExperience("instrumental").label,
    category: "Activity",
    mode: "instrumental",
    image: "/moonwave/assets/playlists-premium/card-01.webp",
    href: "/experience/instrumental",
  },
  {
    id: "beyond-reality",
    title: "Beyond Reality",
    subtitle: "Immersive spatial depth",
    tracksLabel: getBecaliveAudioExperience("spatial-8d").label,
    category: "Theme",
    mode: "spatial-8d",
    image: "/moonwave/assets/playlists-premium/card-02.webp",
    href: "/experience/spatial-8d",
  },
  {
    id: "the-feeling",
    title: "The Feeling",
    subtitle: "Human warmth · Emotional resonance",
    tracksLabel: getBecaliveAudioExperience("vocal").label,
    category: "Mood",
    mode: "vocal",
    image: "/moonwave/assets/playlists-premium/card-03.webp",
    href: "/experience/vocal",
  },
];

const FILTER_ICONS = {
  All: LayoutGrid,
  Mood: Heart,
  Activity: Footprints,
  Genre: Layers,
  Theme: Sparkles,
};

const VIBES = [
  { label: "Chill", icon: Moon, mode: "remix" },
  { label: "Focus", icon: Target, mode: "instrumental" },
  { label: "Energy", icon: Zap, mode: "spatial-8d" },
  { label: "Relax", icon: Flower2, mode: "atmospheric" },
  { label: "Workout", icon: Dumbbell, mode: "instrumental" },
  { label: "Travel", icon: Plane, mode: "moonwave-signature" },
  { label: "Party", icon: PartyPopper, mode: "spatial-8d" },
  { label: "Sleep", icon: BedDouble, mode: "remix" },
  { label: "Study", icon: BookOpen, mode: "live" },
  { label: "Humanity", icon: Heart, mode: "moonwave-signature" },
] as const;

export default function PlaylistsPage() {
  const { openSearch } = useSearchContext();
  const {
    songs,
    currentSong,
    isPlaying,
    playSong,
    playPlaylist,
    queue,
    togglePlay,
    becaliveExperience,
  } = usePlayer();
  const {
    playlists, hydrated, pending, error, refreshPlaylists, createPlaylist,
  } = usePlaylists();
  const userPlaylists = playlists.filter((pl) => !isOfficialPlaylist(pl.id));
  const officialPlaylists = playlists.filter((pl) => isOfficialPlaylist(pl.id));
  const [newName, setNewName] = useState("");
  const [createAt, setCreateAt] = useState<"header" | "personal" | null>(null);
  const [createMessage, setCreateMessage] = useState("");

  const [selectedFilter, setSelectedFilter] = useState<FilterCategory>("All");
  

  const becaliveSong = useMemo(() => {
    return (
      songs.find(
        (s) =>
          s.id === "becalive" ||
          s.title?.toLowerCase().includes("becalive") ||
          s.album?.toLowerCase().includes("becalive")
      ) ?? null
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

  const visiblePlaylists = useMemo(() => {
    const base =
      selectedFilter === "All"
        ? FEATURED_PLAYLISTS
        : FEATURED_PLAYLISTS.filter((item) => item.category === selectedFilter);
    return base;
  }, [selectedFilter]);

  const handlePlayPlaylistCard = (card: LuxuryPlaylistCard) => {
    if (!becaliveSong) return;
    if (
      currentSong?.id === becaliveSong.id &&
      becaliveExperience.id === card.mode
    ) {
      void togglePlay();
    } else {
      void playSong(becaliveSong, card.mode);
    }
  };

  const createForm = (
      <form
        id="mw-create-playlist"
        onSubmit={async (event) => {
          event.preventDefault();
          setCreateMessage("");
          if (await createPlaylist(newName)) {
            setNewName("");
            setCreateAt(null);
            setCreateMessage("Playlist created.");
            requestAnimationFrame(() => document.getElementById("moonwave-personal-playlists")?.scrollIntoView({ behavior: "smooth", block: "start" }));
          }
        }}
        className="relative z-10 flex flex-wrap items-center gap-2 rounded-2xl border border-[#d5b57a]/25 bg-[#100b20]/90 px-3 py-2.5"
      >
        <label htmlFor="moonwave-new-playlist" className="text-xs font-semibold text-white/90">Playlist name</label>
        <input
          id="moonwave-new-playlist"
          value={newName}
          onChange={(event) => setNewName(event.target.value)}
          placeholder="Give your playlist a name"
          required
          maxLength={80}
          className="w-full min-w-0 basis-full rounded-xl border border-white/15 bg-[#090619] px-3 py-2 text-sm text-white sm:w-auto sm:flex-1 sm:basis-0"
        />
        <button
          type="submit"
          disabled={!hydrated || pending || !newName.trim()}
          className="rounded-full border border-[#d5b57a]/40 bg-[#d5b57a]/15 px-4 py-2 text-xs font-bold text-[#f2d29a] disabled:opacity-40"
        >
          {pending ? "Creating..." : "Create"}
        </button>
        <button
          type="button"
          disabled={pending}
          onClick={() => setCreateAt(null)}
          className="rounded-full border border-white/15 px-3 py-2 text-xs font-semibold text-white/75 disabled:opacity-40"
        >
          Cancel
        </button>
        {!hydrated && !error && <p role="status" className="w-full text-xs text-violet-200/75">Loading playlists...</p>}
        {error && <div role="alert" className="flex w-full flex-wrap items-center gap-2 text-xs text-rose-300">
          {error}
          {!hydrated && <button type="button" onClick={() => void refreshPlaylists()} className="underline">Retry</button>}
        </div>}
      </form>
  );

  return (
    <div className="mw-playlists-premium relative flex min-h-dvh w-full overflow-x-hidden bg-[#04030f] text-white">
      {/* Unified Cosmic Backdrop */}
      

      {/* Full-Bleed Main Content (Zero Left/Right Gutter Gaps, Zero Box Outlines) */}
      <main className="mw-playlists-main relative z-10 min-w-0 flex-1 overflow-y-auto px-0 pb-36 pt-4">
<div className="mw-playlists-background pointer-events-none absolute inset-x-0 top-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage: "url('/moonwave/assets/playlists-premium/hero.webp')",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_16%,rgba(124,58,237,0.24),transparent_54%),radial-gradient(circle_at_84%_74%,rgba(6,182,212,0.16),transparent_56%)]" />
        <div className="absolute inset-0 bg-[#04030f]/60" />
      </div>

        <div className="mw-playlists-stage w-full max-w-full px-4 sm:px-6 lg:px-8">
          {/* Top Search & Utility Bar */}
          <UniversalHeader />

          {/* Luxury Header & Filter Pills */}
          <section className="mw-playlists-heading space-y-4 pt-1">
            <div className="mw-playlists-intro flex flex-col items-start gap-4">
              <div>
                <div className="mb-1 inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.26em] text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>CURATED PLAYLISTS</span>
                </div>
                <h1 className="text-3xl font-black tracking-tight text-white sm:text-[40px]">
                  Discover <span>Playlists</span>
                </h1>
                <p className="mt-1 text-sm font-semibold text-violet-100/90">
                  Curated sounds. Extraordinary experiences.
                </p>
                <p className="mt-0.5 max-w-2xl text-xs leading-relaxed text-violet-200/65 sm:text-sm">
                  Explore eight BECALIVE experiences for every feeling,
                  every journey, and every moment.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  aria-expanded={createAt === "header"}
                  aria-controls={createAt === "header" ? "mw-create-playlist" : undefined}
                  disabled={pending}
                  onClick={() => { setCreateAt((open) => open === "header" ? null : "header"); setCreateMessage(""); }}
                  className="inline-flex items-center justify-center rounded-full border border-[#d5b57a]/40 bg-[#d5b57a]/10 px-4 py-2.5 text-xs font-semibold text-[#f2d29a] transition hover:bg-[#d5b57a]/20 disabled:opacity-40"
                >
                  + Create Playlist
                </button>
                <button
                  type="button"
                  onClick={() => document.getElementById("moonwave-personal-playlists")?.scrollIntoView({ behavior: "smooth", block: "start" })}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white/90 hover:border-[#d5b57a]/40"
                >
                  <ListMusic size={15} /> Your Playlists
                </button>
              </div>
            </div>

            {createAt === "header" && createForm}

            <div className="mw-playlists-filters flex flex-wrap items-center gap-2.5 pt-1">
              {FILTER_TABS.map((tab) => {
                const active = selectedFilter === tab;
                const FilterIcon = FILTER_ICONS[tab];
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSelectedFilter(tab)}
                    aria-pressed={active}
                    className={`h-9 rounded-full px-5 text-xs font-semibold transition ${
                      active
                        ? "bg-gradient-to-r from-[#8b5cf6] via-[#6366f1] to-[#22d3ee] text-white shadow-[0_8px_24px_rgba(124,58,237,0.5)]"
                        : "bg-[#0e0a2a]/80 text-violet-200/75 hover:bg-white/12 hover:text-white"
                    }`}
                  >
                    <FilterIcon size={16} />
                    {tab}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Featured Playlists Grid (Borderless, Filled with Fitted Cosmic Artwork) */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                <Sparkles size={21} />
                Featured Playlists
              </h2>
              <Link
                href="/experiences"
                className="mw-playlists-view-all"
              >
                All Experiences <ArrowRight size={14} />
              </Link>
            </div>

            <div className="mw-playlists-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {visiblePlaylists.length === 0 && (
                <p className="mw-playlists-empty">
                  No featured collections in this category yet.
                </p>
              )}
              {visiblePlaylists.map((card) => {
                const isCardActive =
                  becaliveExperience.id === card.mode &&
                  isPlaying &&
                  becaliveSong &&
                  currentSong?.id === becaliveSong.id;

                return (
                  <div
                    key={card.id}
                    className="mw-playlists-card group relative flex flex-col justify-between overflow-hidden rounded-[22px] bg-[#08051c] p-5 shadow-[0_18px_50px_rgba(0,0,0,0.62)] transition duration-300 hover:shadow-[0_24px_58px_rgba(124,58,237,0.36)]"
                  >
                    <Image
                      unoptimized
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="pointer-events-none object-cover object-center opacity-100"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(6,4,20,0.24), transparent 40%, rgba(4,2,14,0.88) 100%)",
                      }}
                    />

                    <Link
                      href={card.href}
                      prefetch
                      aria-label={`Open ${card.title}`}
                      className="absolute inset-0 z-10 rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#f2d29a]"
                    />

                    <div className="pointer-events-none relative z-20 flex items-center justify-between">
                      <span className="rounded-full bg-black/50 px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-200 backdrop-blur-md">
                        {card.category}
                      </span>
                      <span className="rounded-full bg-black/50 px-2.5 py-0.5 text-[10px] font-semibold text-violet-100/85 backdrop-blur-md">
                        <Headphones size={12} />
                        {card.tracksLabel}
                      </span>
                    </div>

                    <div className="pointer-events-none relative z-20 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate text-lg font-black tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] sm:text-xl">
                          {card.title}
                        </h3>
                        <p className="mt-0.5 truncate text-xs italic text-violet-100/80 drop-shadow">
                          {card.subtitle}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handlePlayPlaylistCard(card);
                        }}
                        aria-label={
                          isCardActive ? `Pause ${card.title}` : `Play ${card.title}`
                        }
                        className="pointer-events-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#22d3ee] text-white shadow-[0_10px_26px_rgba(124,58,237,0.5)] transition hover:scale-105"
                      >
                        {isCardActive ? (
                          <Pause className="h-4 w-4 fill-current" />
                        ) : (
                          <Play className="ml-0.5 h-4 w-4 fill-current" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="mw-playlists-vibes">
            <div className="mw-playlists-section-heading">
              <Sparkles size={23} />
              <div>
                <h2>Explore by Vibe</h2>
                <p>Find an experience for your state of mind.</p>
              </div>
            </div>
            <div className="mw-playlists-vibe-grid">
              {VIBES.map(({ label, icon: Icon, mode }) => (
                <Link
                  key={label}
                  href={`/experience/${mode}`}
                  className="mw-playlists-vibe"
                >
                  <Icon size={25} />
                  <span>{label}</span>
                </Link>
              ))}
            </div>
          </section>

          {FEATURED_PLAYLISTS.some(card =>
            getBecaliveAudioExperience(card.mode).status !== "ready"
          ) && (
            <p className="mw-playlists-preview">
              Preview mode · Experiences currently use the BECALIVE master.
            </p>
          )}

          {/* Personal playlists and official collections are separate. */}
          {([
            { key: "personal", title: "Your Playlists", items: userPlaylists, official: false },
            { key: "official", title: "Official Collections", items: officialPlaylists, official: true },
          ] as const).map((group) => {
            if (group.official && group.items.length === 0) return null;

            return (
              <section
                key={group.key}
                id={group.official ? undefined : "moonwave-personal-playlists"}
                className={`mw-playlists-collection space-y-3 pt-2 scroll-mt-28 ${group.official ? "mw-playlists-official" : ""}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {group.official ? <Sparkles className="h-4 w-4 text-[#f2d29a]" /> : <ListMusic className="h-4 w-4 text-cyan-300" />}
                    <h2 className="text-base font-extrabold tracking-tight text-white sm:text-lg">{group.title}</h2>
                    <span className="rounded-full bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-violet-200/80">
                      {group.items.length}
                    </span>
                  </div>
                  {!group.official && (
                    <button
                      type="button"
                      aria-expanded={createAt === "personal"}
                      aria-controls={createAt === "personal" ? "mw-create-playlist" : undefined}
                      disabled={pending}
                      onClick={() => { setCreateAt((open) => open === "personal" ? null : "personal"); setCreateMessage(""); }}
                      className="inline-flex items-center justify-center rounded-full border border-[#d5b57a]/40 bg-[#d5b57a]/10 px-4 py-2.5 text-xs font-semibold text-[#f2d29a] transition hover:bg-[#d5b57a]/20 disabled:opacity-40"
                    >
                      + Create Playlist
                    </button>
                  )}
                </div>

                {!group.official && createAt === "personal" && createForm}
                {!group.official && createMessage && <p role="status" className="text-xs text-emerald-200">{createMessage}</p>}
                {!group.official && !createAt && error && (
                  <div role="alert" className="flex flex-wrap items-center gap-2 text-xs text-rose-300">
                    {error}
                    {!hydrated && <button type="button" onClick={() => void refreshPlaylists()} className="underline">Retry</button>}
                  </div>
                )}
                {!group.official && !hydrated && !error && <p role="status" className="text-xs text-violet-200/75">Loading your playlists...</p>}
                {!group.official && hydrated && group.items.length === 0 && createAt !== "personal" && (
                  <div className="mw-playlists-empty-state">
                    <FolderOpen size={44} aria-hidden="true" />
                    <h3>No personal playlists yet</h3>
                    <p>Create one to start your collection.</p>
                    <button type="button" disabled={pending} onClick={() => { setCreateAt("personal"); setCreateMessage(""); }}>Create Your First Playlist <ArrowRight size={15} /></button>
                  </div>
                )}

                {group.items.length > 0 && (
              <div className={group.official ? "grid grid-cols-1 gap-3" : "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"}>
                {group.items.map((pl, idx) => {
                  const tracks = pl.songs.flatMap(id => {
                    const track = songs.find(song => song.id === id);
                    return track ? [track] : [];
                  });

                  const active =
                    tracks.length > 0 &&
                    queue.length === tracks.length &&
                    queue.every((song, i) => song.id === tracks[i].id) &&
                    tracks.some(song => song.id === currentSong?.id) &&
                    becaliveExperience.id === "master";

                  return (
                    <div key={pl.id} className="relative min-w-0">
                  <Link
                    href={`/playlists/${encodeURIComponent(pl.id)}`}
                    prefetch
                    className="group relative flex min-h-[142px] flex-col justify-between gap-2 overflow-hidden rounded-2xl bg-[#09061d] p-4 shadow-[0_14px_36px_rgba(0,0,0,0.5)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_46px_rgba(124,58,237,0.34)]"
                  >
                    <Image
                      unoptimized
                      src={group.official ? "/moonwave/assets/playlists-premium/card-02.webp" : `/moonwave/assets/modes/mode-${String((idx % 8) + 1).padStart(2, "0")}.png`}
                      alt={pl.title}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw"
                      className="pointer-events-none object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-90"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(5,3,18,0.45) 0%, rgba(4,3,15,0.92) 100%)",
                      }}
                    />
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="rounded-full bg-black/50 px-2.5 py-0.5 text-[10px] font-bold text-cyan-200">
                        {pl.songs.length} {pl.songs.length === 1 ? "Track" : "Tracks"}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-white/75 transition group-hover:translate-x-0.5 group-hover:text-cyan-200" />
                    </div>
                    <div className="relative z-10 pr-12">
                      <p title={pl.title} className="line-clamp-2 break-words text-sm font-extrabold leading-tight text-white">
                        {pl.title}
                      </p>
                      <p className="truncate text-[11px] text-violet-200/70">
                        {pl.creator || "MoonWave"}
                      </p>
                      <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#f2d29a]">{isOfficialPlaylist(pl.id) ? "Official collection" : "Manage playlist"} <ArrowRight size={12} /></span>
                    </div>
                  </Link>

                  <button
                    type="button"
                    disabled={!tracks.length}
                    aria-label={`${active && isPlaying ? "Pause" : "Play"} ${pl.title}`}
                    onClick={() => {
                      if (active) void togglePlay();
                      else playPlaylist(tracks);
                    }}
                    className="absolute bottom-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 text-white shadow-lg transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    {active && isPlaying ? (
                      <Pause size={17} fill="currentColor" />
                    ) : (
                      <Play size={17} fill="currentColor" />
                    )}
                  </button>
                    </div>
                  );
                })}
              </div>
                )}
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}
