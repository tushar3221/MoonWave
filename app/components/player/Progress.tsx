"use client";

import { usePlayer } from "@/app/context/AudioProvider";
import { formatTime } from "@/app/utils/formatTime";

export default function Progress() {
  const {
    currentTime,
    duration,
    progress,
    seek,
    currentSong,
  } = usePlayer();

  const primary = currentSong?.theme?.primary ?? "#a855f7";
  const secondary = currentSong?.theme?.secondary ?? "#ec4899";
  const safeProgress = Math.min(100, Math.max(0, progress || 0));

  return (
    <div className="flex w-full items-center gap-3">
      <span className="w-9 shrink-0 text-right text-[10px] font-semibold tabular-nums text-white/65">
        {formatTime(currentTime)}
      </span>

      <div className="group relative flex min-w-0 flex-1 items-center py-2">
        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.01}
          value={currentTime}
          onChange={(event) => seek(Number(event.target.value))}
          aria-label="Song progress"
          className="absolute inset-0 z-30 h-full w-full cursor-pointer opacity-0"
        />

        {/* Track */}
        <div className="relative h-[4px] w-full overflow-visible rounded-full bg-white/20 transition-all duration-200 group-hover:h-[5px]">
          {/* Played progress */}
          <div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{
              width: `${safeProgress}%`,
              background: `linear-gradient(90deg,${primary},#d946ef,${secondary})`,
              boxShadow: `0 0 8px ${primary}90, 0 0 18px ${secondary}55`,
            }}
          />

          {/* Seek thumb */}
          <div
            className="absolute top-1/2 z-10 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-white bg-white opacity-70 shadow-[0_0_12px_rgba(255,255,255,.8)] transition-all duration-200 group-hover:scale-125 group-hover:opacity-100"
            style={{
              left: `${safeProgress}%`,
              transform: "translate(-50%, -50%)",
              background: "#fff",
              boxShadow: `0 0 10px #fff, 0 0 20px ${primary}`,
            }}
          />
        </div>
      </div>

      <span className="w-9 shrink-0 text-[10px] font-semibold tabular-nums text-white/65">
        {formatTime(duration)}
      </span>
    </div>
  );
}
