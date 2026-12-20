"use client";

import { getBecalivePlayerIdentity } from "@/app/player/becalivePlayerIdentity";


import { useState, type MouseEvent } from "react";
import { usePlayer } from "@/app/context/AudioProvider";
import { formatTime } from "@/app/utils/formatTime";

export default function Progress() {
  const {
    currentTime,
    duration,
    progress,
    seek,
    currentSong,
    spatialOrbit,
    becaliveExperience,
  } = usePlayer();

  const [hoverRatio, setHoverRatio] = useState<number | null>(null);

  const identity = getBecalivePlayerIdentity(becaliveExperience.id);
  const isBecalive = currentSong?.id === "becalive";
  const primary = isBecalive
    ? identity.accent
    : currentSong?.theme?.primary ?? "#a855f7";
  const secondary = currentSong?.theme?.secondary ?? "#ec4899";
  const beamMid = isBecalive ? identity.accent : spatialOrbit ? "#22d3ee" : "#d946ef";
  const safeProgress = Math.min(100, Math.max(0, progress || 0));

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    setHoverRatio(ratio);
  };

  const previewTime =
    hoverRatio !== null && duration > 0 ? hoverRatio * duration : null;

  return (
    <div className="flex w-full items-center gap-3">
      <span className="w-9 shrink-0 text-right font-mono text-[10px] font-semibold tabular-nums text-white/70">
        {formatTime(currentTime)}
      </span>

      <div
        className="group relative flex min-w-0 flex-1 items-center py-2"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoverRatio(null)}
      >
        {/* 2060 Hover Seek Telemetry Pill */}
        {previewTime !== null && hoverRatio !== null && (
          <div
            className="pointer-events-none absolute -top-6 z-40 -translate-x-1/2 rounded-full border-cyan-300/35 bg-[#090514]/95 px-2 py-0.5 font-mono text-[9px] font-bold text-cyan-200 shadow-[0_4px_16px_rgba(0,0,0,0.65)]"
            style={{ left: `${hoverRatio * 100}%` }}
          >
            {formatTime(previewTime)}
          </div>
        )}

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
        <div className="relative h-[4px] w-full overflow-hidden rounded-full bg-white/15 transition-all duration-200 group-hover:h-[6px]">
          {/* Subtle quantized 2060 telemetry notches */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full opacity-35"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg,transparent,transparent 14px,rgba(255,255,255,0.22) 14px,rgba(255,255,255,0.22) 15px)",
            }}
          />

          {/* Hover ghost preview */}
          {hoverRatio !== null && (
            <div
              className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-cyan-300/25"
              style={{ width: `${hoverRatio * 100}%` }}
            />
          )}

          {/* Played plasma progress */}
          <div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{
              width: `${safeProgress}%`,
              background: `linear-gradient(90deg,${primary},${beamMid},${secondary})`,
              boxShadow: `0 0 10px ${beamMid}90, 0 0 22px ${primary}55`,
            }}
          />

          {/* Orbital cursor node */}
          <div
            className="absolute top-1/2 z-10 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-white opacity-85 shadow-[0_0_12px_rgba(255,255,255,.9)] transition-all duration-200 group-hover:scale-125 group-hover:opacity-100"
            style={{
              left: `${safeProgress}%`,
              transform: "translate(-50%, -50%)",
              background: "#fff",
              boxShadow: `0 0 12px #fff, 0 0 22px ${beamMid}`,
            }}
          />
        </div>
      </div>

      <span className="w-9 shrink-0 font-mono text-[10px] font-semibold tabular-nums text-white/55">
        {formatTime(duration)}
      </span>
    </div>
  );
}
