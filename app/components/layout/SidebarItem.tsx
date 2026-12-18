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
  Orbit,
  PlayCircle,
  Sparkles,
} from "lucide-react";

export const UNIFIED_SIDEBAR_ROUTES = [
  { label: "Home", href: "/", icon: Home },
  { label: "Explore", href: "/explore", icon: Compass },
  { label: "Library", href: "/library", icon: Library },
  { label: "Albums", href: "/album", icon: Album },
  { label: "Artists", href: "/artist", icon: Mic2 },
  { label: "Playlists", href: "/playlists", icon: ListMusic },
  { label: "BECALIVE", href: "/becalive", icon: Sparkles },
  { label: "Experiences", href: "/experiences", icon: Orbit },
  { label: "Now Playing", href: "/now-playing", icon: PlayCircle },
  { label: "Our Message", href: "/our-message", icon: Heart },
  { label: "About", href: "/about", icon: Info },
];

type SidebarItemProps = {
  label: string;
  href: string;
  activePage?: string;
};

export default function SidebarItem({ label, href, activePage }: SidebarItemProps) {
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
    "now-playing": "/now-playing",
    "our-message": "/our-message",
    about: "/about",
  };

  const currentHref = activeHref[current.view];
  const matched =
    UNIFIED_SIDEBAR_ROUTES.find(
      (item) => item.href === href || item.label.toLowerCase() === label.toLowerCase()
    ) || UNIFIED_SIDEBAR_ROUTES[0];
  const Icon = matched.icon;

  const isActive = activePage
    ? activePage.toLowerCase() === matched.label.toLowerCase()
    : currentHref === matched.href;

  return (
    <Link
      href={matched.href}
      prefetch
      aria-current={isActive ? "page" : undefined}
      className={`group flex h-9 items-center justify-between rounded-xl px-3 text-[13px] font-semibold transition-all duration-200 ${
        isActive
          ? "border border-violet-300/40 bg-gradient-to-r from-[#8B5CF6]/45 via-[#6D28D9]/25 to-cyan-500/10 text-white shadow-[0_0_24px_rgba(139,92,246,0.3)]"
          : "border border-transparent text-violet-200/70 hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
      }`}
    >
      <span className="flex min-w-0 items-center gap-3">
        <Icon
          size={15}
          className={
            isActive
              ? "text-cyan-300"
              : "text-violet-300/70 transition group-hover:text-cyan-300"
          }
        />
        <span className="truncate">{matched.label}</span>
      </span>
      {isActive && <ArrowRight size={13} className="shrink-0 text-cyan-300" />}
    </Link>
  );
}
