"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Command,
  Search,
  Sparkles,
  X,
} from "lucide-react";

import { useSearchContext } from "./SearchProvider";
import SearchResults from "./SearchResults";
import SearchEmpty from "./SearchEmpty";

const VIOLET = "#8B5CF6";
const CYAN = "#06B6D4";

export default function SearchModal() {
  const {
    open,
    closeSearch,
    query,
    setQuery,
    results,
  } = useSearchContext();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="
            fixed inset-0 z-[200]
            flex items-start justify-center
            overflow-y-auto
            bg-black/70
            px-4 pb-20 pt-16
            backdrop-blur-xl
            sm:px-6 sm:pt-20
          "
          onClick={closeSearch}
        >
          {/* Background universe */}
          <div className="pointer-events-none fixed inset-0 overflow-hidden">
            <div
              className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full blur-[150px] opacity-[0.09]"
              style={{ background: VIOLET }}
            />

            <div
              className="absolute bottom-0 right-[8%] h-[320px] w-[320px] rounded-full blur-[140px] opacity-[0.06]"
              style={{ background: CYAN }}
            />

            <div className="absolute left-[15%] top-[22%] h-1 w-1 rounded-full bg-white/30" />
            <div className="absolute right-[18%] top-[34%] h-1 w-1 rounded-full bg-violet-300/30" />
            <div className="absolute left-[28%] bottom-[20%] h-0.5 w-0.5 rounded-full bg-cyan-300/40" />
          </div>

          <motion.div
            initial={{
              opacity: 0,
              y: -24,
              scale: 0.97,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -24,
              scale: 0.97,
            }}
            transition={{
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(event) => event.stopPropagation()}
            className="
              relative z-10
              mt-2 w-full max-w-[760px]
              overflow-hidden
              rounded-[28px]
              border border-white/[0.10]
              bg-[#080910]/92
              shadow-[0_35px_140px_rgba(0,0,0,0.65)]
              backdrop-blur-3xl
              sm:mt-4
            "
          >
            {/* Top cinematic edge */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px"
              style={{
                background: `linear-gradient(90deg, transparent, ${VIOLET}80, ${CYAN}70, transparent)`,
              }}
            />

            {/* Identity header */}
            <div className="flex items-center justify-between px-5 pb-4 pt-5 sm:px-6">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl border"
                  style={{
                    borderColor: `${VIOLET}40`,
                    background: `${VIOLET}0d`,
                    boxShadow: `0 0 24px ${VIOLET}12`,
                  }}
                >
                  <Sparkles
                    size={16}
                    style={{ color: VIOLET }}
                  />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-[15px] font-semibold tracking-tight text-white">
                      Search MoonWave
                    </h2>

                    <span
                      className="hidden rounded-full border px-2 py-0.5 text-[7px] font-bold uppercase tracking-[0.18em] sm:block"
                      style={{
                        borderColor: `${CYAN}35`,
                        background: `${CYAN}0b`,
                        color: `${CYAN}cc`,
                      }}
                    >
                      Discovery
                    </span>
                  </div>

                  <p className="mt-0.5 text-[9px] text-white/30">
                    Find your next sound
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="
                  flex h-8 w-8 items-center justify-center
                  rounded-xl border border-white/[0.06]
                  bg-white/[0.025]
                  text-white/35
                  transition
                  hover:bg-white/[0.07]
                  hover:text-white
                "
              >
                <X size={16} />
              </button>
            </div>

            {/* Search field */}
            <div className="px-4 pb-4 sm:px-5">
              <div
                className="
                  group flex h-[58px] items-center gap-3
                  rounded-2xl border
                  bg-white/[0.035]
                  px-4
                  transition
                "
                style={{
                  borderColor: query
                    ? `${VIOLET}35`
                    : "rgba(255,255,255,0.08)",
                  boxShadow: query
                    ? `0 0 35px ${VIOLET}09`
                    : "none",
                }}
              >
                <Search
                  size={18}
                  className="shrink-0 text-white/35 transition group-focus-within:text-violet-300"
                />

                <input
                  autoFocus
                  value={query}
                  onChange={(event) =>
                    setQuery(event.target.value)
                  }
                  placeholder="Search songs, artists, albums..."
                  className="
                    min-w-0 flex-1
                    bg-transparent
                    text-[14px] font-medium
                    text-white
                    outline-none
                    placeholder:text-white/25
                  "
                />

                <div className="hidden items-center gap-1.5 sm:flex">
                  <span className="rounded-md border border-white/[0.08] bg-white/[0.035] px-1.5 py-1 text-[8px] font-semibold text-white/25">
                    ⌘
                  </span>

                  <span className="rounded-md border border-white/[0.08] bg-white/[0.035] px-1.5 py-1 text-[8px] font-semibold text-white/25">
                    K
                  </span>
                </div>
              </div>
            </div>

            {/* Discovery status */}
            <div className="flex items-center justify-between border-y border-white/[0.05] px-5 py-2.5 sm:px-6">
              <div className="flex items-center gap-2">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    background: query ? CYAN : VIOLET,
                    boxShadow: `0 0 9px ${
                      query ? CYAN : VIOLET
                    }`,
                  }}
                />

                <span className="text-[8px] font-bold uppercase tracking-[0.22em] text-white/25">
                  {query
                    ? `${results.length} ${
                        results.length === 1
                          ? "result"
                          : "results"
                      }`
                    : "MoonWave catalog"}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-[8px] text-white/20">
                <Command size={10} />
                <span>Command K</span>
              </div>
            </div>

            {/* Results */}
            <div className="max-h-[58vh] overflow-y-auto scrollbar-none">
              {results.length > 0 ? (
                <SearchResults />
              ) : (
                <SearchEmpty />
              )}
            </div>

            {/* Bottom hint */}
            <div className="flex items-center justify-between border-t border-white/[0.05] px-5 py-3 sm:px-6">
              <span className="text-[8px] font-medium uppercase tracking-[0.2em] text-white/20">
                MoonWave Discovery
              </span>

              <span className="text-[8px] text-white/15">
                Search by title, artist or album
              </span>
            </div>

            {/* Bottom cinematic edge */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
              style={{
                background: `linear-gradient(90deg, transparent, ${VIOLET}65, ${CYAN}55, transparent)`,
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
