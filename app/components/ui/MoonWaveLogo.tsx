"use client";

import React from "react";

interface MoonWaveLogoProps {
  compact?: boolean;
  showWordmark?: boolean;
}

export default function MoonWaveLogo({
  compact = false,
  showWordmark = false,
}: MoonWaveLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <img
        src="/moonwave/assets/sidebar-logo.png"
        alt="MoonWave"
        className={`shrink-0 object-contain drop-shadow-[0_0_22px_rgba(139,92,246,0.55)] transition duration-300 group-hover:scale-105 ${
          compact ? "h-8 w-auto max-w-[112px]" : "h-10 w-auto max-w-[144px]"
        }`}
      />
      {showWordmark && (
        <span className="leading-none">
          <span className="block bg-gradient-to-r from-white via-violet-100 to-cyan-200 bg-clip-text text-[15px] font-black tracking-tight text-transparent">
            MoonWave
          </span>
          <span className="mt-1 block text-[7px] font-bold uppercase tracking-[0.28em] text-cyan-200/75">
            MUSIC BEYOND MUSIC
          </span>
        </span>
      )}
    </span>
  );
}
