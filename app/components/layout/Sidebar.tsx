"use client";

import Link from "next/link";
import { useMoonWaveNavigation } from "@/app/context/NavigationContext";
import {
  Album,
  ArrowRight,
  Compass,
  Heart,
  Home,
  Info,
  Library,
  ListMusic,
  Mic2,
  PlayCircle,
  Sparkles,
  AudioWaveform,
} from "lucide-react";

type SidebarProps = {
  activePage?: string;
};

const NAV_ITEMS = [
  { name: "Home", href: "/", icon: Home },
  { name: "Explore", href: "/explore", icon: Compass },
  { name: "Library", href: "/library", icon: Library },
  { name: "Albums", href: "/album", icon: Album },
  { name: "Artists", href: "/artist", icon: Mic2 },
  { name: "Playlists", href: "/playlists", icon: ListMusic },
  { name: "BECALIVE", href: "/becalive", icon: Sparkles },
  { name: "Sonic Journey", href: "/sonic-journey", icon: AudioWaveform },
  { name: "Now Playing", href: "/now-playing", icon: PlayCircle },
  { name: "Our Message", href: "/our-message", icon: Heart },
  { name: "About", href: "/about", icon: Info },
];

export default function Sidebar({ activePage }: SidebarProps) {
  const { current } = useMoonWaveNavigation();

  const activeHref: Record<string, string> = {
    home: "/",
    explore: "/explore",
    library: "/library",
    album: "/album",
    artist: "/artist",
    playlists: "/playlists",
    "playlist-detail": "/playlists",
    becalive: "/becalive",
    "sonic-journey": "/sonic-journey",
    "now-playing": "/now-playing",
    "our-message": "/our-message",
    about: "/about",
  };

  const currentHref = activeHref[current.view];

  return (
    <aside
      aria-label="MoonWave Navigation"
      className="sticky top-0 z-30 flex h-dvh w-[264px] shrink-0 flex-col justify-between overflow-y-auto border-r border-violet-300/20 bg-[#050412]/95 px-3.5 py-4 pb-36 text-[#f4f1ff] backdrop-blur-3xl"
    >
      <div className="pointer-events-none absolute -left-16 top-20 h-64 w-64 rounded-full bg-[#8B5CF6]/16 blur-[120px]" />
      <div className="pointer-events-none absolute -right-12 bottom-24 h-56 w-56 rounded-full bg-[#06B6D4]/12 blur-[120px]" />

      <div className="relative space-y-3.5">
        {/* Top Sidebar Brand Header */}
        <Link
          href="/"
          prefetch
          aria-label="MoonWave Home"
          className="group flex items-center gap-3 px-2 py-1.5 transition hover:opacity-95"
        >
          <img
            src="/moonwave/assets/sidebar-logo.png"
            alt="MoonWave Logo"
            className="h-9 w-auto max-w-[68px] shrink-0 object-contain drop-shadow-[0_0_20px_rgba(139,92,246,0.5)] transition duration-300 group-hover:scale-105"
          />
          <div className="min-w-0 flex-1 leading-tight">
            <div className="truncate bg-gradient-to-r from-white via-violet-100 to-cyan-200 bg-clip-text text-[16px] font-black tracking-tight text-transparent">
              MoonWave
            </div>
            <div className="mt-0.5 truncate text-[7px] font-bold uppercase tracking-[0.26em] text-cyan-200/75">
              MUSIC BEYOND MUSIC
            </div>
          </div>
        </Link>

        <nav className="space-y-0.5" aria-label="Primary Navigation">
          {NAV_ITEMS.map(({ name, href, icon: Icon }) => {
            const active = activePage
              ? activePage.toLowerCase() === name.toLowerCase()
              : currentHref === href;

            return (
              <Link
                key={href}
                href={href}
                prefetch
                aria-current={active ? "page" : undefined}
                className={`group flex h-9 items-center justify-between rounded-xl px-3 text-[13px] font-semibold transition-all duration-200 ${
                  active
                    ? "border border-violet-300/40 bg-gradient-to-r from-[#8B5CF6]/45 via-[#6D28D9]/25 to-cyan-500/10 text-white shadow-[0_0_24px_rgba(139,92,246,0.3)]"
                    : "border border-transparent text-violet-200/70 hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Icon
                    size={15}
                    className={
                      active
                        ? "text-cyan-300"
                        : "text-violet-300/70 transition group-hover:text-cyan-300"
                    }
                  />
                  <span className="truncate">{name}</span>
                </span>
                {active && (
                  <ArrowRight size={13} className="shrink-0 text-cyan-300" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="relative mt-4 rounded-2xl border border-violet-300/25 bg-gradient-to-br from-[#1b0f3e]/95 via-[#0e0926]/95 to-[#060818]/95 p-3.5 shadow-[0_12px_36px_rgba(0,0,0,0.65)]">
        <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
        <p className="text-[12px] font-extrabold tracking-tight text-white">
          BECALIVE · 2090
        </p>
        <p className="mt-0.5 text-[10px] text-violet-200/65">
          Eight Sonic Dimensions
        </p>
        <Link
          href="/becalive"
          prefetch
          className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-cyan-300/35 bg-violet-600/25 px-3 py-1 text-[10.5px] font-semibold text-white transition hover:border-cyan-300 hover:bg-violet-600/45"
        >
          <span>Enter Worlds</span>
          <ArrowRight size={12} className="text-cyan-300" />
        </Link>
      </div>
    </aside>
  );
}
