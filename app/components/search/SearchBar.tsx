"use client";

import React, { useSyncExternalStore } from "react";

const subscribeToPlatform = () => () => {};

const getPlatformShortcut = () =>
  typeof navigator !== "undefined" &&
  !/Mac|iPhone|iPad|iPod/i.test(navigator.platform)
    ? "Ctrl K"
    : "⌘ K";

const getServerPlatformShortcut = () => "⌘ K";
import { Search, X } from "lucide-react";
import { useSearchContext } from "./SearchProvider";

export default function SearchBar() {
  const { query, setQuery, openSearch } = useSearchContext();
  const shortcutLabel = useSyncExternalStore(
    subscribeToPlatform,
    getPlatformShortcut,
    getServerPlatformShortcut
  );

  return (
    <div className="group relative w-full max-w-[540px]">
      <div
        className="pointer-events-none absolute -inset-[1px] rounded-full opacity-55 blur-[7px] transition duration-300 group-hover:opacity-95 group-focus-within:opacity-100"
        style={{
          background:
            "linear-gradient(90deg, rgba(139,92,246,0.45), rgba(6,182,212,0.3), rgba(139,92,246,0.45))",
        }}
      />

      <div
        onClick={() => openSearch()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openSearch();
          }
        }}
        aria-label="Search the BECALIVE universe"
        className="relative flex h-10 w-full cursor-pointer items-center justify-between gap-3 rounded-full border-violet-300/20 bg-[#0b0820]/90 px-4 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-2xl transition duration-200 hover:border-cyan-300/45 group-focus-within:border-cyan-300/65"
      >
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <Search
            size={15}
            className="shrink-0 text-violet-200/75 transition duration-200 group-hover:text-cyan-300 group-focus-within:text-cyan-300"
          />

          <input
            type="text"
            value={query}
            onFocus={() => openSearch()}
            onChange={(e) => {
              setQuery(e.target.value);
              openSearch();
            }}
            placeholder="Search the BECALIVE universe..."
            aria-label="Search the BECALIVE universe"
            className="min-w-0 flex-1 bg-transparent text-xs font-medium text-white placeholder-violet-200/50 outline-none sm:text-[13px]"
          />
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {query ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setQuery("");
              }}
              aria-label="Clear search query"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-white/[0.05] text-violet-200/75 transition hover:border-cyan-300/50 hover:text-white"
            >
              <X size={12} />
            </button>
          ) : null}

          <span className="inline-flex items-center rounded-md bg-white/[0.05] px-2 py-0.5 text-[10px] font-semibold tracking-wider text-violet-200/70">
            {shortcutLabel}
          </span>
        </div>
      </div>
    </div>
  );
}
