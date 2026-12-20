"use client";

import { getBecalivePlayerIdentity } from "@/app/player/becalivePlayerIdentity";


import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SkipForward, MoreHorizontal, Pause, Play } from "lucide-react";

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
    becaliveExperience,
  } = usePlayer();

  const [queueOpen, setQueueOpen] = useState(false);
  const [sonicOpen, setSonicOpen] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);

  const dockRef = useRef<HTMLDivElement>(null);
  const hasSong = Boolean(currentSong);

  useEffect(() => {
    const root = document.documentElement;
    const dock = dockRef.current;

    const updateClearance = () => {
      const navigation = document.querySelector<HTMLElement>(".mw-mobile-navigation");
      const navigationHeight = navigation?.getBoundingClientRect().height ?? 0;
      const dockHeight = hasSong && dock ? dock.getBoundingClientRect().height : 0;

      root.style.setProperty(
        "--mw-player-clearance",
        `${Math.ceil(navigationHeight + dockHeight)}px`
      );
    };

    updateClearance();

    const observer = new ResizeObserver(updateClearance);
    const navigation = document.querySelector<HTMLElement>(".mw-mobile-navigation");
    if (dock) observer.observe(dock);
    if (navigation) observer.observe(navigation);
    window.addEventListener("resize", updateClearance);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateClearance);
      root.style.removeProperty("--mw-player-clearance");
    };
  }, [hasSong]);

  useEffect(() => {
    if (!mobileToolsOpen) return;
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !dockRef.current?.contains(event.target)) {
        setMobileToolsOpen(false);
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileToolsOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [mobileToolsOpen]);

  if (!currentSong) return null;

  const identity = getBecalivePlayerIdentity(becaliveExperience.id);
  const haloEdge = currentSong.id === "becalive"
    ? identity.accent
    : spatialOrbit ? "#06B6D4" : "#8B5CF6";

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
                className="mw-sonic-popover absolute bottom-[calc(100%+12px)] right-0 z-50"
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
              borderColor: `${haloEdge}75`,
              boxShadow: `0 0 32px ${haloEdge}30, 0 0 80px rgba(6,182,212,0.16), 0 24px 90px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.15)`,
            }}
          >
            <div className="pointer-events-none absolute -left-20 -top-28 h-56 w-64 rounded-full bg-[#8B5CF6]/20 blur-[95px]" />
            <div className="pointer-events-none absolute -right-20 -bottom-28 h-56 w-72 rounded-full bg-[#06B6D4]/18 blur-[100px]" />

            <div
              className="pointer-events-none absolute inset-x-[6%] top-0 h-[1.5px]"
              style={{
                background:
                  `linear-gradient(90deg,transparent,${haloEdge},${haloEdge}88,transparent)`,
                boxShadow: `0 0 14px ${haloEdge}aa`,
              }}
            />

            <div className="mw-desktop-player-grid relative grid min-h-[82px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-3.5 py-2 sm:px-5 md:min-h-[92px] md:grid-cols-[minmax(200px,0.78fr)_minmax(320px,1.42fr)_auto] md:gap-4 lg:px-6">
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

            </div>

            <div className="mw-mobile-player">
              {mobileToolsOpen && (
                <div className="mw-mobile-player-tools" role="group" aria-label="Player utilities">
                  <PlayerRight
                    onQueue={() => {
                      setMobileToolsOpen(false);
                      setSonicOpen(false);
                      setQueueOpen(true);
                    }}
                    onExpand={() => {
                      setMobileToolsOpen(false);
                      toggleExpanded();
                    }}
                    sonicOpen={sonicOpen}
                    onToggleSonic={() => {
                      setMobileToolsOpen(false);
                      setSonicOpen((prev) => !prev);
                    }}
                  />
                </div>
              )}
              <div className="mw-mobile-player-row">
                <button
                  type="button"
                  className="mw-mobile-track"
                  aria-label="Open expanded player"
                  onClick={() => {
                    setMobileToolsOpen(false);
                    toggleExpanded();
                  }}
                >
                  <PlayerLeft />
                </button>
                <button className="mw-mobile-play" type="button" onClick={togglePlay} aria-label={isPlaying ? "Pause" : "Play"}>
                  {isPlaying ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}
                </button>
                <button className="mw-mobile-player-button" type="button" onClick={nextSong} aria-label="Next song">
                  <SkipForward size={20} fill="currentColor" />
                </button>
                <button
                  className="mw-mobile-player-button"
                  type="button"
                  aria-label="Player utilities"
                  aria-expanded={mobileToolsOpen}
                  onClick={() => {
                    setSonicOpen(false);
                    setMobileToolsOpen((prev) => !prev);
                  }}
                >
                  <MoreHorizontal size={22} />
                </button>
              </div>
              <div className="mw-mobile-progress"><Progress /></div>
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
