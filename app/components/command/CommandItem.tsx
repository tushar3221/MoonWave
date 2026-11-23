"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Check,
  Command,
  Play,
} from "lucide-react";

import type { Song } from "@/app/types/song";

interface Props {
  song: Song;
  active: boolean;
  onClick: () => void;
}

const VIOLET = "#8B5CF6";
const CYAN = "#06B6D4";

export default function CommandItem({
  song,
  active,
  onClick,
}: Props) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ x: 2 }}
      whileTap={{ scale: 0.995 }}
      transition={{
        duration: 0.18,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`
        group relative flex w-full items-center gap-3
        overflow-hidden rounded-2xl border p-3
        text-left transition-all duration-200
        ${
          active
            ? "border-violet-400/20 bg-violet-500/[0.075]"
            : "border-transparent bg-white/[0.018] hover:border-white/[0.07] hover:bg-white/[0.045]"
        }
      `}
    >
      {/* Active energy */}
      {active && (
        <>
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-px"
            style={{
              background: `linear-gradient(180deg, transparent, ${VIOLET}, ${CYAN}, transparent)`,
            }}
          />

          <div
            className="pointer-events-none absolute -left-10 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full blur-3xl"
            style={{
              background: VIOLET,
              opacity: 0.12,
            }}
          />
        </>
      )}

      {/* Artwork */}
      <div className="relative shrink-0">
        <div
          className="pointer-events-none absolute -inset-1 rounded-[14px] blur-md transition-opacity duration-300"
          style={{
            background: `linear-gradient(135deg, ${VIOLET}, ${CYAN})`,
            opacity: active ? 0.22 : 0,
          }}
        />

        <Image
          src={song.image}
          alt={song.title}
          width={52}
          height={52}
          className="relative rounded-xl object-cover"
        />

        {active && (
          <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/30">
            <Play
              size={16}
              fill="white"
              className="translate-x-0.5 text-white"
            />
          </div>
        )}
      </div>

      {/* Song identity */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h3
            className={`truncate text-[13px] font-semibold tracking-tight ${
              active ? "text-white" : "text-white/85"
            }`}
          >
            {song.title}
          </h3>

          {active && (
            <span
              className="hidden shrink-0 items-center gap-1 rounded-md border px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-[0.14em] sm:flex"
              style={{
                borderColor: `${CYAN}30`,
                background: `${CYAN}0a`,
                color: `${CYAN}bb`,
              }}
            >
              <Command size={8} />
              selected
            </span>
          )}
        </div>

        <p className="mt-1 truncate text-[11px] text-white/38">
          {song.artist}
        </p>

        <p className="mt-0.5 truncate text-[9px] uppercase tracking-[0.12em] text-white/20">
          {song.album}
        </p>
      </div>

      {/* Duration / selected state */}
      <div className="flex shrink-0 items-center gap-2">
        <span className="hidden text-[10px] tabular-nums text-white/25 sm:block">
          {song.duration}
        </span>

        {active ? (
          <div
            className="flex h-7 w-7 items-center justify-center rounded-lg border"
            style={{
              borderColor: `${VIOLET}30`,
              background: `${VIOLET}0c`,
              color: CYAN,
            }}
          >
            <Check size={13} strokeWidth={2.2} />
          </div>
        ) : (
          <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.05] bg-white/[0.02] opacity-0 transition-opacity group-hover:opacity-100">
            <Play
              size={11}
              fill="currentColor"
              className="text-white/50"
            />
          </div>
        )}
      </div>
    </motion.button>
  );
}
