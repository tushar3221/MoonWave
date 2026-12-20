"use client";

import Link from "next/link";
import "./sidebar-premium.css";
import AccountAccess from "@/app/components/auth/AccountAccess";
import { useMoonWaveNavigation } from "@/app/context/NavigationContext";
import {
  Album,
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
      className="mw-premium-rail mw-cosmic-glass sticky top-0 z-30 flex h-dvh w-[220px] shrink-0 flex-col text-[#f4f1ff]"
    >
      <div className="mw-rail-main">
        <Link href="/" prefetch aria-label="MoonWave Home" className="mw-rail-brand">
          { }
          <span className="mw-rail-logo" aria-hidden="true" />
          <div className="min-w-0">
            <div className="mw-rail-brand-name">MoonWave</div>
            <div className="mw-rail-tagline">MUSIC BEYOND MUSIC</div>
          </div>
        </Link>

        <nav className="mw-rail-nav" aria-label="Primary Navigation">
          {navigationGroups.map((group) => (
            <div key={group.title} className="mw-rail-group">
              <p className="mw-rail-group-title">{group.title}</p>
              {group.routes
                .flatMap((href) => NAV_ITEMS.filter((item) => item.href === href))
                .map(({ name, href, icon: Icon }) => {
                  const active = activePage
                    ? activePage.toLowerCase() === name.toLowerCase()
                    : currentHref === href;

                  return (
                    <Link
                      key={href}
                      href={href}
                      prefetch
                      aria-current={active ? "page" : undefined}
                      className="mw-rail-link"
                      title={name}
                    >
                      <Icon size={17} aria-hidden="true" />
                      <span className="mw-rail-link-label">{name}</span>
                    </Link>
                  );
                })}
            </div>
          ))}
        </nav>
      </div>

      <footer className="mw-rail-footer">
        <AccountAccess compact />
      </footer>
    </aside>
  );
}
