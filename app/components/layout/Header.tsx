"use client";

import Link from "next/link";
import { Bell, ChevronDown, Waves } from "lucide-react";

import IconButton from "../ui/IconButton";
import Avatar from "../ui/Avatar";
import MoonWaveLogo from "../ui/MoonWaveLogo";
import SearchBar from "../search/SearchBar";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 px-4 pt-3.5 sm:px-6 lg:px-8">
      <div className="relative flex min-h-16 items-center justify-between gap-3 rounded-[24px] border border-white/10 bg-[#080716]/85 px-4 shadow-[0_18px_55px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.09)] backdrop-blur-2xl sm:px-5">
        <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent" />

        <Link
          href="/"
          prefetch
          aria-label="MoonWave Home"
          className="relative flex shrink-0 items-center transition hover:opacity-95"
        >
          <MoonWaveLogo compact showWordmark={false} />
        </Link>

        <div className="relative flex min-w-0 flex-1 items-center justify-center px-1">
          <SearchBar />
        </div>

        <div className="relative flex shrink-0 items-center gap-2">
          <Link
            href="/explore"
            prefetch
            aria-label="Spatial Modes"
            className="hidden items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] p-2 text-violet-200/80 transition hover:border-cyan-300/45 hover:text-cyan-200 sm:inline-flex"
          >
            <Waves size={16} />
          </Link>

          <IconButton label="Notifications" icon={<Bell size={17} />} />

          <div className="flex shrink-0 items-center gap-1">
            <Avatar src="/covers/becalive-official.png" />
            <Link
              href="/about"
              prefetch
              aria-label="Open MoonWave profile and about"
              className="hidden items-center justify-center rounded-lg p-1.5 text-violet-200/65 transition hover:text-cyan-300 xl:flex"
            >
              <ChevronDown size={14} strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
