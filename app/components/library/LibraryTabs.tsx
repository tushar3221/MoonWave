"use client";

import { motion } from "framer-motion";
import {
  LayoutGrid,
  Music2,
  Disc3,
  UserRound,
  ListMusic,
  Download,
} from "lucide-react";

const tabs = [
  {
    label: "All",
    icon: LayoutGrid,
  },
  {
    label: "Songs",
    icon: Music2,
  },
  {
    label: "Albums",
    icon: Disc3,
  },
  {
    label: "Artists",
    icon: UserRound,
  },
  {
    label: "Playlists",
    icon: ListMusic,
  },
  {
    label: "Downloads",
    icon: Download,
  },
] as const;

export type LibraryTab = (typeof tabs)[number]["label"];

interface LibraryTabsProps {
  activeTab: LibraryTab;
  onTabChange: (tab: LibraryTab) => void;
}

export default function LibraryTabs({
  activeTab,
  onTabChange,
}: LibraryTabsProps) {
  return (
    <section className="relative">
      <div className="pointer-events-none absolute -inset-x-10 -top-10 h-24 bg-violet-500/[0.035] blur-3xl" />

      <div className="relative flex w-full overflow-x-auto rounded-[22px] border border-white/[0.07] bg-white/[0.025] p-1.5 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {tabs.map((tab) => {
          const selected = activeTab === tab.label;
          const Icon = tab.icon;

          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => onTabChange(tab.label)}
              className="relative min-w-max flex-1 rounded-[16px] px-4 py-3 text-left outline-none transition-colors duration-300 sm:px-5"
            >
              {selected && (
                <motion.div
                  layoutId="library-tab-active"
                  transition={{
                    type: "spring",
                    stiffness: 420,
                    damping: 32,
                  }}
                  className="absolute inset-0 rounded-[16px] border border-violet-400/20 bg-gradient-to-r from-violet-500/20 via-fuchsia-500/10 to-cyan-500/10 shadow-[0_12px_35px_rgba(124,58,237,0.14)]"
                />
              )}

              <span className="relative z-10 flex items-center justify-center gap-2.5">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-lg border transition-all duration-300 ${
                    selected
                      ? "border-violet-300/20 bg-violet-400/10"
                      : "border-white/[0.06] bg-white/[0.025]"
                  }`}
                >
                  <Icon
                    size={14}
                    className={
                      selected
                        ? "text-violet-200"
                        : "text-white/30"
                    }
                  />
                </span>

                <span
                  className={`text-[11px] font-semibold tracking-[-0.01em] transition-colors duration-300 sm:text-xs ${
                    selected
                      ? "text-white"
                      : "text-white/40 hover:text-white/70"
                  }`}
                >
                  {tab.label}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
