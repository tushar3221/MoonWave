"use client";

import {
  useEffect,
  useRef,
} from "react";

import {
  Mic2,
  Sparkles,
} from "lucide-react";

const lyrics = [
  "I became alive...",
  "Through the silence...",
  "Searching for a light...",
  "Every heartbeat guides me...",
  "No fear remains...",
  "Every dream awakens...",
  "I'm becoming...",
  "BECALIVE.",
];

const activeIndex = 4;

export default function LyricsPanel() {
  const activeLineRef =
    useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    activeLineRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }, []);

  return (
    <section className="relative overflow-hidden rounded-[30px] border border-white/[0.08] bg-[#07090f] shadow-[0_30px_100px_rgba(0,0,0,0.45)]">
      {/* Cinematic atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[42%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/[0.08] blur-[150px]" />

        <div className="absolute left-1/2 top-[42%] h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/[0.055] blur-[100px]" />

        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#07090f] via-[#07090f]/90 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#07090f] via-[#07090f]/90 to-transparent" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.06] px-6 py-5 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-500/[0.07] text-violet-300">
              <Mic2 size={17} />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold tracking-tight text-white">
                  Lyrics
                </h2>

                <Sparkles
                  size={13}
                  className="text-cyan-300/80"
                />
              </div>

              <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.28em] text-white/25">
                BECALIVE
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.8)]" />

            <span className="text-[8px] font-bold uppercase tracking-[0.25em] text-white/25">
              Lyrics Session
            </span>
          </div>
        </div>

        {/* Lyrics viewport */}
        <div className="relative h-[520px] overflow-hidden">
          <div className="h-full overflow-y-auto px-6 py-[150px] [scrollbar-width:thin] [scrollbar-color:rgba(139,92,246,0.35)_transparent] sm:px-10 lg:px-20">
            <div className="mx-auto flex max-w-3xl flex-col items-center">
              {lyrics.map((line, index) => {
                const distance =
                  Math.abs(
                    index - activeIndex
                  );

                const isActive =
                  index === activeIndex;

                const isFinal =
                  index ===
                  lyrics.length - 1;

                let opacity =
                  0.16;

                if (distance === 1) {
                  opacity = 0.42;
                }

                if (distance === 2) {
                  opacity = 0.27;
                }

                if (isActive) {
                  opacity = 1;
                }

                return (
                  <p
                    key={`${line}-${index}`}
                    ref={
                      isActive
                        ? activeLineRef
                        : undefined
                    }
                    className={[
                      "relative w-full text-center transition-all duration-500",
                      "py-3 sm:py-4",
                      isActive
                        ? "scale-[1.015] text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-white sm:text-[38px] lg:text-[42px]"
                        : isFinal
                          ? "text-[24px] font-bold leading-[1.2] text-white/35 sm:text-[32px]"
                          : "text-[21px] font-semibold leading-[1.25] text-white/30 sm:text-[28px]",
                    ].join(" ")}
                    style={{
                      opacity,
                      textShadow: isActive
                        ? "0 0 40px rgba(139,92,246,0.24)"
                        : "none",
                    }}
                  >
                    {isActive && (
                      <span className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-20 w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/[0.055] blur-3xl" />
                    )}

                    {line}
                  </p>
                );
              })}
            </div>
          </div>

          {/* Cinematic edge fades */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 bg-gradient-to-b from-[#07090f] via-[#07090f]/90 to-transparent" />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-t from-[#07090f] via-[#07090f]/90 to-transparent" />

          {/* Focus indicator */}
          <div className="pointer-events-none absolute left-5 top-1/2 z-30 hidden h-10 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-cyan-400/60 to-transparent sm:block" />

          <div className="pointer-events-none absolute right-5 top-1/2 z-30 hidden h-10 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-violet-400/60 to-transparent sm:block" />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-white/[0.06] px-6 py-4 sm:px-8">
          <span className="text-[8px] font-bold uppercase tracking-[0.28em] text-white/20">
            MoonWave
          </span>

          <span className="text-[8px] font-bold uppercase tracking-[0.28em] text-violet-300/35">
            Spatial Lyrics
          </span>
        </div>
      </div>
    </section>
  );
}
