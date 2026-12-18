"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import Controls from "./Controls";
import Progress from "./Progress";
import PlayerLeft from "./PlayerLeft";
import PlayerRight from "./PlayerRight";
import ExpandedPlayer from "./ExpandedPlayer";
import QueueDrawer from "./QueueDrawer";
import SonicMatrixHUD from "./SonicMatrixHUD";

import { usePlayer } from "@/app/context/AudioProvider";

export default function BottomPlayer() {
  const {
    currentSong,
    expanded,
    toggleExpanded,
    isPlaying,
    togglePlay,
    nextSong,
    previousSong,
    currentTime,
    duration,
    seek,
    spatialOrbit,
  } = usePlayer();

  const [queueOpen, setQueueOpen] = useState(false);
  const [sonicOpen, setSonicOpen] = useState(false);

  const dockRef = useRef<HTMLDivElement>(null);
  const hasSong = Boolean(currentSong);

  useEffect(() => {
    const root = document.documentElement;
    const dock = dockRef.current;

    if (!hasSong || !dock) {
      root.style.setProperty("--mw-player-clearance", "0px");
      return;
    }

    const updateClearance = () => {
      const height = Math.ceil(
        dock.getBoundingClientRect().height
      );

      root.style.setProperty(
        "--mw-player-clearance",
        `${height}px`
      );
    };

    updateClearance();

    const observer = new ResizeObserver(updateClearance);
    observer.observe(dock);

    return () => {
      observer.disconnect();
      root.style.removeProperty("--mw-player-clearance");
    };
  }, [hasSong]);

  if (!currentSong) return null;

  const haloEdge = spatialOrbit ? "#06B6D4" : "#8B5CF6";

  return (
    <>
      <div ref={dockRef} className="mw-bottom-player-dock pointer-events-none fixed inset-x-0 bottom-0 z-[90]">
        <div className="pointer-events-auto relative">
          <AnimatePresence>
            {sonicOpen && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="absolute bottom-[calc(100%+12px)] right-0 z-50"
              >
                <SonicMatrixHUD
                  variant="popover"
                  onClose={() => setSonicOpen(false)}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div
            className="group/player relative isolate overflow-visible rounded-[26px] bg-[#060514]/95 opacity-100 backdrop-blur-3xl transition-all duration-300"
            style={{
              borderColor: spatialOrbit
                ? "rgba(6,182,212,0.58)"
                : "rgba(139,92,246,0.45)",
              boxShadow: `0 0 32px ${haloEdge}30, 0 0 80px rgba(6,182,212,0.16), 0 24px 90px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.15)`,
            }}
          >
            <div className="pointer-events-none absolute -left-20 -top-28 h-56 w-64 rounded-full bg-[#8B5CF6]/20 blur-[95px]" />
            <div className="pointer-events-none absolute -right-20 -bottom-28 h-56 w-72 rounded-full bg-[#06B6D4]/18 blur-[100px]" />

            <div
              className="pointer-events-none absolute inset-x-[6%] top-0 h-[1.5px]"
              style={{
                background:
                  "linear-gradient(90deg,transparent,#8B5CF6,#06B6D4,transparent)",
                boxShadow: `0 0 14px ${haloEdge}aa`,
              }}
            />

            <div className="relative grid min-h-[82px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-3.5 py-2 sm:px-5 md:min-h-[92px] md:grid-cols-[minmax(200px,0.78fr)_minmax(320px,1.42fr)_auto] md:gap-4 lg:px-6">
              <PlayerLeft />

              <div className="hidden min-w-0 flex-col items-center justify-center md:flex">
                <div className="flex w-full items-center justify-center">
                  <Controls />
                </div>

                <div className="mt-1 w-full max-w-[600px] px-2">
                  <Progress />
                </div>
              </div>

              <PlayerRight
                onQueue={() => {
                  setSonicOpen(false);
                  setQueueOpen(true);
                }}
                onExpand={toggleExpanded}
                sonicOpen={sonicOpen}
                onToggleSonic={() => setSonicOpen((prev) => !prev)}
              />

              <div className="col-span-2 flex items-center justify-center gap-4 pt-0.5 md:hidden">
                <button
                  type="button"
                  onClick={previousSong}
                  aria-label="Previous song"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.06] text-white/80 transition hover:border-cyan-300/45 hover:text-white"
                >
                  <ChevronLeft size={19} />
                </button>

                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause" : "Play"}
                  className="flex h-11 w-11 items-center justify-center rounded-full border-cyan-300/50 bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white shadow-[0_0_22px_rgba(139,92,246,0.5)]"
                >
                  {isPlaying ? (
                    <span className="flex gap-1">
                      <span className="h-3.5 w-[3px] rounded-full bg-white" />
                      <span className="h-3.5 w-[3px] rounded-full bg-white" />
                    </span>
                  ) : (
                    <span className="ml-0.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={nextSong}
                  aria-label="Next song"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.06] text-white/80 transition hover:border-cyan-300/45 hover:text-white"
                >
                  <ChevronRight size={19} />
                </button>
              </div>
            </div>

            <div className="px-4 pb-2.5 md:hidden">
              <Progress />
            </div>
          </div>
        </div>
      </div>

      <QueueDrawer open={queueOpen} onClose={() => setQueueOpen(false)} />

      <ExpandedPlayer
        open={expanded}
        song={currentSong}
        isPlaying={isPlaying}
        togglePlay={togglePlay}
        nextSong={nextSong}
        previousSong={previousSong}
        currentTime={currentTime}
        duration={duration}
        onSeek={seek}
        onClose={toggleExpanded}
      />
    </>
  );
}
