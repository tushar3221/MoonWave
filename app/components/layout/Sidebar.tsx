"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  AudioWaveform,
  Compass,
  Disc3,
  Download,
  Heart,
  House,
  Library,
  ListMusic,
  Mic2,
  PlayCircle,
  Plus,
  Radio,
  Sparkles,
} from "lucide-react";

import { songs } from "@/app/data/songs";

const navigation = [{ name: "Home", href: "/", icon: House }];

const hubItems = [
  { label: "Explore", sub: "Discovery", href: "/explore", Icon: Compass, tone: "violet" },
  { label: "Library", sub: "Collection", href: "/library", Icon: Library, tone: "cyan" },
  { label: "Albums", sub: "Catalog", href: "/album", Icon: Disc3, tone: "fuchsia" },
  { label: "Artists", sub: "Creators", href: "/artist", Icon: Mic2, tone: "blue" },
  { label: "Now Playing", sub: "Listening", href: "/now-playing", Icon: PlayCircle, tone: "purple" },
  { label: "Playlists", sub: "Your Worlds", href: "/playlists", Icon: ListMusic, tone: "amber" },
];

const playlists = [
  { name: "Nebula Dreams", songs: 42, image: songs[0]?.image },
  { name: "Stellar Lounge", songs: 67, image: songs[1]?.image },
  { name: "Core Pulse", songs: 58, image: songs[2]?.image },
  { name: "Deep Focus", songs: 31, image: songs[3]?.image },
];

interface SidebarProps {
  activePage?: string;
}

export default function Sidebar({ activePage }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="hidden h-screen w-[306px] shrink-0 overflow-y-auto overflow-x-hidden border-r border-white/[0.055] bg-[#03040a] lg:block">
      <div className="flex min-h-full flex-col px-[18px] pb-28 pt-4">

        {/* BRAND */}
        <div className="mb-4 flex items-center">
          <Link
            href="/"
            aria-label="MoonWave Home"
            className="group flex min-w-0 items-center gap-4"
          >
            <div className="relative flex h-[56px] w-[56px] shrink-0 items-center justify-center overflow-hidden rounded-[17px] border border-fuchsia-300/30 bg-gradient-to-br from-fuchsia-500 via-violet-600 to-purple-800 shadow-[0_0_30px_rgba(168,85,247,.38)] transition group-hover:scale-[1.04]">
              <span className="absolute inset-0 bg-white/10" />
              <Sparkles className="relative h-8 w-8 text-white" strokeWidth={1.8} />
            </div>

            <div className="min-w-0">
              <h1 className="text-[25px] font-black leading-none tracking-[-0.055em] text-white">
                MoonWave
              </h1>
              <p className="mt-2 text-[8px] font-bold uppercase tracking-[0.42em] text-violet-300/75">
                Beyond Sound
              </p>
            </div>
          </Link>
        </div>

        {/* HOME */}
        <nav className="mb-3">
          {navigation.map(({ name, href, icon: Icon }) => {
            const active = activePage
              ? activePage === name
              : pathname === href;

            return (
              <Link
                key={name}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`group flex h-[48px] w-full items-center gap-4 rounded-[15px] px-5 transition-all duration-300 ${
                  active
                    ? "text-white"
                    : "text-white/65 hover:bg-white/[0.045] hover:text-white"
                }`}
              >
                <Icon size={24} strokeWidth={1.8} />
                <span className="text-[15px] font-semibold">Home</span>
              </Link>
            );
          })}
        </nav>

        {/* COMPLETE NAVIGATION HUB */}
        <section className="group/hub relative mt-1 shrink-0 overflow-hidden rounded-[26px] border border-violet-300/[0.16] bg-gradient-to-b from-[#0b0a17] via-[#070811] to-[#04050a] p-2.5 shadow-[0_24px_70px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.05)]">
          <div className="pointer-events-none absolute -left-12 -top-14 h-36 w-36 rounded-full bg-violet-500/[0.14] blur-3xl transition-all duration-700 group-hover/hub:bg-violet-500/[0.20]" />
          <div className="pointer-events-none absolute -right-12 top-20 h-32 w-32 rounded-full bg-cyan-500/[0.07] blur-3xl" />
          <div className="pointer-events-none absolute -bottom-14 -right-10 h-32 w-32 rounded-full bg-fuchsia-500/[0.11] blur-3xl" />
          <div className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-violet-300/40 to-transparent" />

          {/* HUB HEADER */}
          <div className="relative mb-3 flex items-center justify-between rounded-[18px] border border-white/[0.055] bg-white/[0.018] px-2.5 py-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-400/25 bg-violet-500/[0.08] shadow-[0_0_22px_rgba(139,92,246,0.12)]">
                <Compass className="h-4 w-4 text-violet-300" strokeWidth={1.7} />
              </div>

              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-violet-200/65">
                  MoonWave
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-white/80">
                  Navigation Hub
                </p>
              </div>
            </div>

            <span className="rounded-full border border-violet-400/20 bg-violet-500/[0.07] px-2 py-1 text-[7px] font-semibold uppercase tracking-[0.18em] text-violet-200/70">
              LIVE
            </span>
          </div>

          <div className="relative mb-3 h-px bg-gradient-to-r from-violet-400/30 via-white/[0.06] to-transparent" />

          {/* SIX NAVIGATION CARDS */}
          <div className="relative grid grid-cols-2 gap-2">
            {hubItems.map(({ label, sub, href, Icon, tone }) => {
              const active = pathname === href;

              const toneStyle =
                tone === "violet"
                  ? "border-violet-400/25 text-violet-300"
                  : tone === "cyan"
                    ? "border-cyan-400/25 text-cyan-300"
                    : tone === "fuchsia"
                      ? "border-fuchsia-400/25 text-fuchsia-300"
                      : tone === "blue"
                        ? "border-blue-400/25 text-blue-300"
                        : tone === "purple"
                          ? "border-purple-400/25 text-purple-300"
                          : "border-amber-400/25 text-amber-300";

              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative min-h-[76px] overflow-hidden rounded-[17px] border px-2.5 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-300/35 hover:bg-white/[0.055] hover:shadow-[0_12px_34px_rgba(139,92,246,0.15)] ${
                    active
                      ? "border-violet-300/40 bg-gradient-to-br from-violet-500/20 to-fuchsia-500/[0.07]"
                      : "border-white/[0.075] bg-gradient-to-br from-white/[0.035] via-white/[0.012] to-transparent"
                  }`}
                >
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.025] via-transparent to-violet-500/[0.035] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className={`relative mb-2 flex h-9 w-9 items-center justify-center rounded-xl border bg-black/25 shadow-[0_0_18px_rgba(139,92,246,0.07)] ${toneStyle}`}>
                    <Icon className="h-4 w-4" strokeWidth={1.7} />
                  </div>

                  <div className="relative flex items-end justify-between gap-1">
                    <div className="min-w-0">
                      <p className="truncate text-[10px] font-semibold text-white/85 group-hover:text-white">
                        {label}
                      </p>
                      <p className="mt-0.5 truncate text-[7px] font-medium uppercase tracking-[0.15em] text-white/30">
                        {sub}
                      </p>
                    </div>

                    <ArrowUpRight className="h-3 w-3 shrink-0 text-white/20 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-200/80" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* HUB STATUS */}
          <div className="relative mt-3 flex items-center justify-between border-t border-white/[0.055] pt-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,0.8)]" />
              <span className="text-[7px] font-medium uppercase tracking-[0.2em] text-white/30">
                System Online
              </span>
            </div>

            <span className="text-[7px] font-medium uppercase tracking-[0.16em] text-white/20">
              06 Nodes
            </span>
          </div>
        </section>

        {/* YOUR LIBRARY */}
        <section className="mt-4 border-t border-white/[0.065] pt-4">
          <div className="mb-2 flex items-center justify-between px-2">
            <span className="text-[12px] font-medium text-zinc-300">
              Your Library
            </span>

            <button
              type="button"
              aria-label="Add to library"
              className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-white/[0.05] hover:text-white"
            >
              <Plus size={18} strokeWidth={1.7} />
            </button>
          </div>

          <div className="space-y-0.5">
            <CollectionButton icon={<Heart size={22} strokeWidth={1.7} />} label="Favorites" />
            <CollectionButton icon={<Radio size={22} strokeWidth={1.7} />} label="Spatial Tracks" />
            <CollectionButton icon={<Download size={22} strokeWidth={1.7} />} label="Downloads" />
          </div>
        </section>

        {/* PLAYLISTS */}
        <section className="mt-3 border-t border-white/[0.065] pt-3">
          <div className="mb-2 flex items-center justify-between px-2">
            <span className="text-[12px] font-medium text-zinc-300">
              Playlists
            </span>

            <button
              type="button"
              aria-label="Create playlist"
              className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-white/[0.05] hover:text-white"
            >
              <Plus size={18} strokeWidth={1.7} />
            </button>
          </div>

          <div className="space-y-0.5">
            {playlists.map((playlist) => (
              <Link
                key={playlist.name}
                href="/playlists"
                className="group flex items-center gap-3 rounded-xl px-2 py-1 transition duration-300 hover:bg-white/[0.035]"
              >
                <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-[10px] border border-white/[0.08] bg-white/5">
                  {playlist.image ? (
                    <img
                      src={playlist.image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <ListMusic size={19} className="text-white/80" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/10" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13px] font-medium leading-tight text-zinc-300 group-hover:text-white">
                    {playlist.name}
                  </div>
                  <div className="mt-1 text-[10px] leading-none text-zinc-600">
                    {playlist.songs} songs
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </aside>
  );
}

function CollectionButton({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      className="group flex h-10 w-full items-center gap-5 rounded-xl px-2 text-left transition duration-300 hover:bg-white/[0.035]"
    >
      <span className="flex w-7 shrink-0 items-center justify-center text-zinc-400 transition group-hover:text-violet-300">
        {icon}
      </span>

      <span className="text-[15px] font-medium text-zinc-400 transition group-hover:text-white">
        {label}
      </span>
    </button>
  );
}
