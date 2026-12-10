"use client";

import Image from "next/image";
import {
  BadgeCheck,
  Check,
  Download,
  Heart,
  MoreHorizontal,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";

import { usePlayer } from "@/app/context/AudioProvider";
import { useLibrary } from "@/app/context/LibraryProvider";

const VIOLET = "#8B5CF6";
const CYAN = "#06B6D4";

export default function PlayerHero() {
  const {
    currentSong,
    isPlaying,
    togglePlay,
  } = usePlayer();
  const {
    isFavorite,
    toggleFavorite,
    isDownloaded: checkDownloaded,
    toggleDownload,
  } = useLibrary();

  if (!currentSong) return null;

  const isLiked = isFavorite(currentSong.id);
  const isDownloaded = checkDownloaded(currentSong.id);

  return (
    <section className="relative min-h-[700px] overflow-hidden rounded-[34px] border-white/[0.07] bg-[#070812]/65 backdrop-blur-xl">
      {/* =====================================================
          MOONWAVE COSMIC FIELD
      ====================================================== */}

      <div
        className="pointer-events-none absolute left-1/2 top-[34%] h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-[110px] opacity-[0.13]"
        style={{ background: VIOLET }}
      />

      <div
        className="pointer-events-none absolute left-[8%] top-[48%] h-[280px] w-[280px] rounded-full blur-[120px] opacity-[0.07]"
        style={{ background: CYAN }}
      />

      <div
        className="pointer-events-none absolute right-[4%] top-[12%] h-[260px] w-[260px] rounded-full blur-[120px] opacity-[0.07]"
        style={{ background: VIOLET }}
      />

      {/* tiny universe particles */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <span className="absolute left-[12%] top-[22%] h-1 w-1 rounded-full bg-white/50" />
        <span className="absolute left-[20%] top-[65%] h-1 w-1 rounded-full bg-cyan-300/40" />
        <span className="absolute right-[16%] top-[30%] h-1 w-1 rounded-full bg-violet-300/50" />
        <span className="absolute right-[23%] top-[72%] h-1 w-1 rounded-full bg-white/30" />
        <span className="absolute left-[31%] top-[13%] h-0.5 w-0.5 rounded-full bg-white/50" />
        <span className="absolute right-[34%] top-[17%] h-0.5 w-0.5 rounded-full bg-cyan-300/50" />
      </div>

      {/* =====================================================
          TOP SESSION BAR
      ====================================================== */}

      <div className="relative z-20 flex items-center justify-between px-6 pt-6">
        <div className="flex items-center gap-2.5">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-full"
            style={{
              borderColor: `${VIOLET}55`,
              background: `${VIOLET}12`,
            }}
          >
            <Sparkles size={14} style={{ color: VIOLET }} />
          </div>

          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/40">
              MoonWave
            </p>
            <p className="text-[9px] uppercase tracking-[0.22em] text-white/20">
              Immersive session
            </p>
          </div>
        </div>

        <span
          className="rounded-full px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em]"
          style={{
            borderColor: `${VIOLET}45`,
            background: `${VIOLET}0d`,
            color: `${VIOLET}dd`,
          }}
        >
          Spatial Ready
        </span>
      </div>

      {/* =====================================================
          CINEMATIC ARTWORK
      ====================================================== */}

      <div className="relative mx-auto mt-7 flex h-[370px] w-full max-w-[610px] items-center justify-center sm:h-[410px]">
        {/* outer orbit */}
        <div
          className="pointer-events-none absolute h-[300px] w-[540px] rotate-[-12deg] rounded-[50%] opacity-35"
          style={{ borderColor: `${VIOLET}65` }}
        />

        <div
          className="pointer-events-none absolute h-[330px] w-[570px] rotate-[10deg] rounded-[50%] opacity-20"
          style={{ borderColor: `${CYAN}75` }}
        />

        {/* orbital dots */}
        <span
          className="absolute left-[15%] top-[31%] h-2 w-2 rounded-full"
          style={{
            background: VIOLET,
            boxShadow: `0 0 18px ${VIOLET}`,
          }}
        />

        <span
          className="absolute right-[15%] top-[57%] h-1.5 w-1.5 rounded-full"
          style={{
            background: CYAN,
            boxShadow: `0 0 16px ${CYAN}`,
          }}
        />

        {/* radial rings */}
        <div
          className="pointer-events-none absolute h-[330px] w-[330px] rounded-full opacity-20"
          style={{ borderColor: VIOLET }}
        />

        <div
          className="pointer-events-none absolute h-[360px] w-[360px] rounded-full opacity-10"
          style={{ borderColor: CYAN }}
        />

        {/* artwork glow */}
        <div
          className="pointer-events-none absolute h-[310px] w-[310px] rounded-full blur-[45px] opacity-35"
          style={{
            background: `linear-gradient(135deg, ${VIOLET}, ${CYAN})`,
          }}
        />

        {/* artwork */}
        <div
          className="relative h-[280px] w-[280px] overflow-hidden rounded-full sm:h-[310px] sm:w-[310px]"
          style={{
            borderColor: `${VIOLET}aa`,
            boxShadow: `
              0 0 0 8px rgba(139,92,246,0.08),
              0 0 45px rgba(139,92,246,0.35),
              0 0 100px rgba(6,182,212,0.16)
            `,
          }}
        >
          <Image
            src={currentSong.image}
            alt={currentSong.title}
            fill
            priority
            sizes="310px"
            className="object-cover"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-white/5" />

          <div className="pointer-events-none absolute inset-0" />

          {/* live indicator */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
            <span className="flex items-center gap-2 rounded-full bg-black/55 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-white/75 backdrop-blur-xl">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  background: isPlaying ? CYAN : "rgba(255,255,255,0.4)",
                  boxShadow: isPlaying ? `0 0 10px ${CYAN}` : "none",
                }}
              />
              {isPlaying ? "Live" : "Paused"}
            </span>
          </div>
        </div>
      </div>

      {/* =====================================================
          SONG IDENTITY
      ====================================================== */}

      <div className="relative z-10 px-5 text-center">
        <div className="flex items-center justify-center gap-2">
          <h1 className="max-w-[90%] truncate text-[29px] font-semibold tracking-[-0.04em] text-white sm:text-[35px]">
            {currentSong.title}
          </h1>

          {currentSong.artist === "Moon Gupta" && (
            <BadgeCheck
              size={18}
              fill={CYAN}
              className="shrink-0 text-white"
            />
          )}
        </div>

        <p className="mt-1 text-[14px] text-white/55">
          {currentSong.artist}
        </p>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-[10px] text-white/30">
          <span>{currentSong.album}</span>
          <span>•</span>
          <span>{currentSong.year}</span>
          <span>•</span>
          <span>{currentSong.genre}</span>
        </div>
      </div>

      {/* =====================================================
          ACTIONS
      ====================================================== */}

      <div className="relative z-10 mt-5 flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => toggleFavorite(currentSong.id)}
          aria-label={isLiked ? "Unlike song" : "Like song"}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.035] text-white/55 transition hover:bg-white/[0.08] hover:text-white"
        >
          <Heart
            size={18}
            fill={isLiked ? VIOLET : "none"}
            style={{ color: isLiked ? VIOLET : undefined }}
          />
        </button>

        <button
          type="button"
          onClick={() => void togglePlay()}
          aria-label={isPlaying ? "Pause song" : "Play song"}
          className="relative flex h-14 w-14 items-center justify-center rounded-full text-white transition hover:scale-105"
          style={{
            background: `linear-gradient(135deg, ${VIOLET}, ${CYAN})`,
            boxShadow: `0 0 38px ${VIOLET}55`,
          }}
        >
          <span
            className="absolute -inset-1.5 rounded-full opacity-35"
            style={{ borderColor: VIOLET }}
          />

          {isPlaying ? (
            <Pause size={20} fill="currentColor" />
          ) : (
            <Play size={20} fill="currentColor" className="ml-0.5" />
          )}
        </button>

        <button
          type="button"
          onClick={() => toggleDownload(currentSong.id)}
          aria-label={isDownloaded ? "Remove download" : "Download song"}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.035] text-white/55 transition hover:bg-white/[0.08] hover:text-white"
        >
          {isDownloaded ? (
            <Check size={18} style={{ color: CYAN }} />
          ) : (
            <Download size={18} />
          )}
        </button>

        <button
          type="button"
          aria-label="More options"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.035] text-white/40 transition hover:bg-white/[0.08] hover:text-white"
        >
          <MoreHorizontal size={18} />
        </button>
      </div>

      {/* =====================================================
          MOONWAVE CAPABILITIES
      ====================================================== */}

      <div className="relative z-10 mt-6 flex flex-wrap justify-center gap-2 px-5 pb-6">
        <Capability label="Spatial Audio" value="Immersive" icon="wave" />
        <Capability label="Lossless" value="24-bit 96 kHz" icon="diamond" />
        <Capability label="Atmos" value="Immersive" icon="orb" />
      </div>

      {/* cinematic edge */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${VIOLET}80, ${CYAN}70, transparent)`,
        }}
      />
    </section>
  );
}

function Capability({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: "wave" | "diamond" | "orb";
}) {
  return (
    <div className="flex min-w-[135px] items-center gap-2.5 rounded-full border-white/[0.09] bg-black/20 px-3 py-2 backdrop-blur-xl">
      <div
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
        style={{
          borderColor: `${VIOLET}40`,
          background: `${VIOLET}10`,
        }}
      >
        {icon === "wave" && (
          <span className="flex items-end gap-[2px]">
            <i className="h-2 w-[2px] rounded-full bg-violet-400" />
            <i className="h-4 w-[2px] rounded-full bg-violet-400" />
            <i className="h-3 w-[2px] rounded-full bg-violet-400" />
            <i className="h-5 w-[2px] rounded-full bg-violet-400" />
          </span>
        )}

        {icon === "diamond" && (
          <span className="text-[10px] text-violet-300">◇</span>
        )}

        {icon === "orb" && (
          <span
            className="h-3 w-3 rounded-full"
            style={{ borderColor: CYAN }}
          />
        )}
      </div>

      <div className="min-w-0 text-left">
        <p className="truncate text-[10px] font-medium text-white/75">
          {label}
        </p>
        <p className="truncate text-[8px] uppercase tracking-[0.12em] text-white/30">
          {value}
        </p>
      </div>
    </div>
  );
}
