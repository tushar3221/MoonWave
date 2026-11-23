"use client";

import {
  Bell,
  Cast,
  ChevronDown,
  Search,
  Sparkles,
  Waves,
} from "lucide-react";

import IconButton from "../ui/IconButton";
import Avatar from "../ui/Avatar";
import SearchBar from "../search/SearchBar";

export default function Header() {
  return (
    <header className="
      sticky
      top-0
      z-50
      bg-[#05060a]
      px-4
      pb-2
      pt-2
      sm:px-6
      lg:px-4
    ">
      <div
        className="
          relative
          flex
          min-h-[52px]
          items-center
          gap-4
          overflow-hidden
          rounded-[22px]
          border
          border-white/[0.075]
          bg-[#08090f]/95
          px-3
          shadow-[0_18px_60px_rgba(0,0,0,0.38)]
          backdrop-blur-3xl
          sm:px-5
        "
      >
        {/* Ambient violet light */}
        <div
          className="
            pointer-events-none
            absolute
            -top-24
            left-[18%]
            h-48
            w-72
            rounded-full
            bg-violet-500/10
            blur-[110px]
          "
        />

        {/* Ambient cyan light */}
        <div
          className="
            pointer-events-none
            absolute
            -top-28
            right-[24%]
            h-52
            w-72
            rounded-full
            bg-cyan-400/6
            blur-[120px]
          "
        />

        {/* Glass reflection */}
        <div
          className="
            pointer-events-none
            absolute
            inset-x-8
            top-0
            h-px
            bg-linear-to-r
            from-transparent
            via-white/20
            to-transparent
          "
        />

        {/* MoonWave Brand */}
        <div className="relative flex shrink-0 items-center gap-3 xl:hidden">
          <div
            className="
              relative
              flex
              h-10
              w-10
              items-center
              justify-center
              overflow-hidden
              rounded-[13px]
              border
              border-white/12
              bg-linear-to-br
              from-violet-500
              via-fuchsia-500
              to-pink-500
              shadow-[0_0_35px_rgba(168,85,247,0.28)]
            "
          >
            <div className="absolute inset-0 bg-white/10" />

            <Sparkles
              size={19}
              strokeWidth={2}
              className="relative z-10 text-white"
            />
          </div>

          <div className="hidden sm:block">
            <div className="text-sm font-black tracking-[-0.035em] text-white">
              MoonWave
            </div>

            <div className="mt-0.5 text-[8px] font-medium uppercase tracking-[0.38em] text-violet-300/55">
              Beyond Sound
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative mx-auto flex h-12 w-full max-w-137.5 items-center">
          <SearchBar />
        </div>

        {/* Right Control System */}
        <div className="relative flex shrink-0 items-center gap-2">
          {/* Spatial Audio */}
          <div
            className="
              hidden
              items-center
              gap-2
              rounded-xl
              border
              border-violet-400/10
              bg-violet-500/4
              px-3
              py-2
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.18em]
              text-violet-300/65
              xl:flex
            "
          >
            <Waves size={14} />
            <span>Spatial</span>
          </div>

          {/* Cast */}
          <IconButton
            label="Cast to device"
            icon={<Cast size={18} />}
          />

          {/* Notifications */}
          <IconButton
            label="Notifications"
            icon={<Bell size={19} />}
          />

          {/* Divider */}
          <div className="mx-1 hidden h-7 w-px bg-white/7 sm:block" />

          {/* Profile */}
          <div className="flex items-center">
            <Avatar src="/covers/becalive.jpg" />

            <button
              type="button"
              aria-label="Open account menu"
              className="
                hidden
                items-center
                justify-center
                rounded-lg
                p-2
                text-zinc-600
                transition
                hover:text-zinc-300
                xl:flex
              "
            >
              <ChevronDown
                size={14}
                strokeWidth={1.8}
              />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
