"use client";

import Link from "next/link";
import AccountAccess from "@/app/components/auth/AccountAccess";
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
  Orbit,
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
  { name: "Experiences", href: "/experiences", icon: Orbit },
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
    experiences: "/experiences",
    experience: "/experiences",
    "sonic-journey": "/sonic-journey",
    "sonic-chapters": "/sonic-chapters",
    "now-playing": "/now-playing",
    "our-message": "/our-message",
    about: "/about",
  };

  const currentHref = activeHref[current.view];

  const navigationGroups = [
    {
      title: "Discover",
      routes: [
        "/", "/explore", "/becalive",
        "/experiences", "/sonic-journey",
      ],
    },
    {
      title: "Your Music",
      routes: [
        "/library", "/playlists", "/album",
        "/artist", "/now-playing",
      ],
    },
    {
      title: "MoonWave",
      routes: ["/our-message", "/about"],
    },
  ];

  return (
    <aside
      aria-label="MoonWave Navigation"
      className="sticky top-0 z-30 flex h-dvh w-[220px] shrink-0 flex-col gap-4 overflow-y-auto border-0 bg-transparent px-3.5 py-4 pb-[calc(var(--mw-player-clearance)+16px)] text-[#f4f1ff]"
    >

      <div className="mw-sidebar-main relative space-y-3.5">
        {/* Premium MoonWave Brand Signature */}
        <Link
          href="/"
          prefetch
          aria-label="MoonWave Home"
          className="group flex items-center gap-2.5 px-1 py-2"
        >
          <img
            src="/moonwave/assets/sidebar-logo.png"
            alt="MoonWave Logo"
            className="h-9 w-[54px] shrink-0 object-contain transition-transform duration-300 motion-safe:group-hover:scale-105"
          />
          <div className="min-w-0 flex-1">
            <div className="text-[17px] font-bold tracking-tight text-white">
              MoonWave
            </div>
            <div className="mt-0.5 whitespace-nowrap text-[6.5px] font-semibold tracking-[0.12em] text-cyan-100/80">
              MUSIC BEYOND MUSIC
            </div>
          </div>
        </Link>

        <nav className="mw-sidebar-navigation" aria-label="Primary Navigation">
          {navigationGroups.map(group => (
            <div key={group.title} className="mw-sidebar-group">
              <p className="mw-sidebar-group-title">{group.title}</p>
              {group.routes.flatMap(href =>
                NAV_ITEMS.filter(item => item.href === href)
              ).map(({ name, href, icon: Icon }) => {
            const active = activePage
              ? activePage.toLowerCase() === name.toLowerCase()
              : currentHref === href;

            return (
              <Link
                key={href}
                href={href}
                prefetch
                aria-current={active ? "page" : undefined}
                className={`group flex h-[34px] items-center justify-between rounded-xl px-2.5 text-[12px] font-semibold transition-all duration-200 ${
                  active
                    ? "border border-violet-300/40 bg-gradient-to-r from-[#8B5CF6]/45 via-[#6D28D9]/25 to-cyan-500/10 text-white shadow-[0_0_16px_rgba(139,92,246,0.16)]"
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
            </div>
          ))}
        </nav>
      </div>

      <div className="relative mt-auto flex shrink-0 flex-col gap-3">
      <div className="mw-sidebar-promo relative rounded-2xl border border-violet-300/25 bg-gradient-to-br from-[#1b0f3e]/95 via-[#0e0926]/95 to-[#060818]/95 p-3.5 shadow-[0_12px_36px_rgba(0,0,0,0.65)]">
        <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
        <p className="text-[12px] font-extrabold tracking-tight text-white">
          BECALIVE
        </p>
        <p className="mt-0.5 text-[10px] text-violet-200/65">
          Eight Experiences
        </p>
        <Link
          href="/becalive"
          prefetch
          className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-cyan-300/35 bg-violet-600/25 px-3 py-1 text-[10.5px] font-semibold text-white transition hover:border-cyan-300 hover:bg-violet-600/45"
        >
          <span>Enter Universe</span>
          <ArrowRight size={12} className="text-cyan-300" />
        </Link>
      </div>

      <div>
        <AccountAccess />
      </div>
      </div>
    </aside>
  );
}
