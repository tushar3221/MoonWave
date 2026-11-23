"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import Controls from "./Controls";
import Progress from "./Progress";
import PlayerLeft from "./PlayerLeft";
import PlayerRight from "./PlayerRight";
import ExpandedPlayer from "./ExpandedPlayer";
import QueueDrawer from "./QueueDrawer";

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
  } = usePlayer();

  const [queueOpen, setQueueOpen] = useState(false);

  if (!currentSong) return null;

  const primary = currentSong.theme?.primary ?? "#a855f7";
  const secondary = currentSong.theme?.secondary ?? "#ec4899";

  return (
    <>
      <div className="fixed inset-x-2 bottom-2 z-50 sm:inset-x-4 sm:bottom-4">
        <div className="group/player relative isolate overflow-hidden rounded-[30px] border border-fuchsia-300/55 bg-[#080410]/95 shadow-[0_0_25px_rgba(217,70,239,.22),0_0_70px_rgba(124,58,237,.13),0_24px_90px_rgba(0,0,0,.65)] backdrop-blur-3xl transition-shadow duration-500 hover:shadow-[0_0_32px_rgba(217,70,239,.32),0_0_85px_rgba(124,58,237,.18),0_24px_90px_rgba(0,0,0,.65)]">

          {/* Ambient color fields */}
          <div
            className="pointer-events-none absolute -left-24 -top-36 h-64 w-64 rounded-full blur-[100px]"
            style={{ background: primary, opacity: 0.15 }}
          />

          <div
            className="pointer-events-none absolute -bottom-40 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full blur-[110px]"
            style={{ background: secondary, opacity: 0.11 }}
          />

          {/* Neon top edge */}
          <div
            className="pointer-events-none absolute inset-x-[4%] top-0 h-px"
            style={{
              background: `linear-gradient(90deg,transparent,${primary},#f0abfc,${secondary},transparent)`,
              boxShadow: `0 0 12px ${primary}`,
            }}
          />

          {/* Subtle lower edge */}
          <div
            className="pointer-events-none absolute inset-x-[12%] bottom-0 h-px"
            style={{
              background: `linear-gradient(90deg,transparent,${secondary}90,transparent)`,
            }}
          />

          <div className="relative grid min-h-[94px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-3 py-3 sm:px-5 md:min-h-[112px] md:grid-cols-[minmax(230px,.8fr)_minmax(390px,1.45fr)_auto] md:gap-5 lg:px-7">

            {/* Track identity */}
            <PlayerLeft />

            {/* Main playback controls */}
            <div className="relative hidden min-w-0 flex-col items-center justify-center md:flex">
              <div className="pointer-events-none absolute -left-3 inset-y-3 w-px bg-white/[0.07]" />
              <div className="pointer-events-none absolute -right-3 inset-y-3 w-px bg-white/[0.07]" />

              <div className="flex w-full items-center justify-center">
                <Controls />
              </div>

              <div className="mt-1.5 w-full max-w-[650px] px-2">
                <Progress />
              </div>
            </div>

            {/* Utilities */}
            <PlayerRight
              onQueue={() => setQueueOpen(true)}
              onExpand={toggleExpanded}
            />

            {/* Mobile playback */}
            <div className="col-span-2 flex items-center justify-center gap-4 md:hidden">
              <button
                type="button"
                onClick={previousSong}
                aria-label="Previous song"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white/75 transition hover:border-fuchsia-300/40 hover:text-white"
              >
                <ChevronLeft size={19} />
              </button>

              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-fuchsia-200/70 bg-black text-white shadow-[0_0_18px_rgba(217,70,239,.5)]"
              >
                {isPlaying ? (
                  <span className="flex gap-1">
                    <span className="h-4 w-[3px] rounded-full bg-white" />
                    <span className="h-4 w-[3px] rounded-full bg-white" />
                  </span>
                ) : (
                  <span className="ml-1 border-y-[7px] border-l-[11px] border-y-transparent border-l-white" />
                )}
              </button>

              <button
                type="button"
                onClick={nextSong}
                aria-label="Next song"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white/75 transition hover:border-fuchsia-300/40 hover:text-white"
              >
                <ChevronRight size={19} />
              </button>
            </div>
          </div>

          {/* Mobile timeline */}
          <div className="px-5 pb-3 md:hidden">
            <Progress />
          </div>
        </div>
      </div>

      <QueueDrawer
        open={queueOpen}
        onClose={() => setQueueOpen(false)}
      />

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
