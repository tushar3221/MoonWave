"use client";

import Waveform from "./Waveform";
import FavoriteButton from "./FavoriteButton";
import Volume from "./Volume";
import QueueButton from "./QueueButton";
import ExpandButton from "./ExpandButton";

import { usePlayer } from "@/app/context/AudioProvider";

interface Props {
  onQueue: () => void;
  onExpand: () => void;
}

export default function PlayerRight({
  onQueue,
  onExpand,
}: Props) {
  const { currentSong, isPlaying } = usePlayer();

  return (
    <div className="flex shrink-0 items-center gap-1.5 lg:gap-2">
      {/* Live audio field */}
      <div
        className="
          relative hidden h-[50px] w-[158px]
          items-center overflow-hidden
          rounded-[17px]
          border border-white/[0.08]
          bg-black/20
          px-2
          lg:flex
          xl:w-[178px]
        "
      >
        {/* Ambient signal glow */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-10 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
          style={{
            background: currentSong.theme.primary,
            opacity: isPlaying ? 0.12 : 0.04,
          }}
        />

        {/* Label */}
        <div className="pointer-events-none absolute left-2.5 top-1.5 z-10 flex items-center gap-1">
          <span
            className="h-1 w-1 rounded-full"
            style={{
              background: currentSong.theme.primary,
              boxShadow: `0 0 6px ${currentSong.theme.primary}`,
              opacity: isPlaying ? 1 : 0.4,
            }}
          />

          <span className="text-[7px] font-semibold uppercase tracking-[0.22em] text-zinc-600">
            {isPlaying ? "Live" : "Signal"}
          </span>
        </div>

        <div className="relative h-full w-full pt-1">
          <Waveform />
        </div>
      </div>

      <FavoriteButton />

      <div className="hidden xl:block">
        <Volume />
      </div>

      <QueueButton onClick={onQueue} />

      <ExpandButton onClick={onExpand} />
    </div>
  );
}
