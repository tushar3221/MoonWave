"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Check,
  ListPlus,
  Play,
  Plus,
} from "lucide-react";
import { useState } from "react";

import type { Song } from "@/app/types/song";

interface Props {
  song: Song;
  title: string;
  subtitle: string;
  onClick: () => void;
  onAddToQueue?: () => void;
  onPlayNext?: () => void;
}

export default function QuickPickCard({
  song,
  title,
  subtitle,
  onClick,
  onAddToQueue,
  onPlayNext,
}: Props) {
  const [added, setAdded] = useState(false);

  const handleAddToQueue = () => {
    onAddToQueue?.();
    setAdded(true);

    window.setTimeout(() => {
      setAdded(false);
    }, 1200);
  };

  return (
    <motion.div
      whileHover={{
        y: -4,
        scale: 1.02,
      }}
      transition={{
        duration: 0.22,
        ease: "easeOut",
      }}
      className="
        group
        relative
        h-[92px]
        w-[142px]
        shrink-0
        overflow-hidden
        rounded-[14px]
        border
        border-white/[0.10]
        bg-zinc-900
        text-left
        shadow-[0_18px_45px_rgba(0,0,0,0.32)]
      "
    >
      {/* ARTWORK */}

      <motion.div
        whileHover={{ scale: 1.06 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0"
      >
        <Image
          src={song.image}
          alt={song.title}
          fill
          sizes="142px"
          className="object-cover"
        />
      </motion.div>

      {/* DARK CINEMATIC OVERLAY */}

      <div className="absolute inset-0 bg-black/10" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />

      <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/10 via-transparent to-cyan-500/10" />

      {/* MAIN PLAY AREA */}

      <button
        type="button"
        onClick={onClick}
        className="absolute inset-0 z-10"
        aria-label={`Play ${song.title}`}
      />

      {/* TEXT */}

      <div className="pointer-events-none absolute bottom-3 left-2.5 right-2.5 z-20">
        <h3 className="truncate text-[11px] font-bold leading-tight tracking-[-0.02em] text-white">
          {title}
        </h3>

        <p className="mt-1 truncate text-[8px] font-medium leading-tight text-white/60">
          {subtitle}
        </p>
      </div>

      {/* SMALL PLAY BUTTON */}

      <div className="pointer-events-none absolute bottom-2.5 right-2.5 z-20">
        <span className="
          flex h-6 w-6
          items-center justify-center
          rounded-full
          border border-white/15
          bg-black/45
          text-white
          backdrop-blur-md
        ">
          <Play size={10} fill="currentColor" />
        </span>
      </div>

      {/* ACTIONS */}

      <div
        className="
          absolute
          right-2
          top-2
          z-30
          flex
          items-center
          gap-1
          opacity-0
          transition-opacity
          duration-200
          group-hover:opacity-100
        "
      >
        {onPlayNext && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={(event) => {
              event.stopPropagation();
              onPlayNext();
            }}
            className="
              flex h-6 w-6
              items-center justify-center
              rounded-full
              border border-white/15
              bg-black/65
              text-white
              backdrop-blur-xl
            "
            title="Play next"
            aria-label={`Play ${song.title} next`}
          >
            <ListPlus size={11} />
          </motion.button>
        )}

        {onAddToQueue && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={(event) => {
              event.stopPropagation();
              handleAddToQueue();
            }}
            className={`
              flex h-6 w-6
              items-center justify-center
              rounded-full
              border
              backdrop-blur-xl
              ${
                added
                  ? "border-green-400/40 bg-green-500/20 text-green-300"
                  : "border-white/15 bg-black/65 text-white"
              }
            `}
            title={added ? "Added to queue" : "Add to queue"}
            aria-label={
              added
                ? `${song.title} added to queue`
                : `Add ${song.title} to queue`
            }
          >
            {added ? <Check size={11} /> : <Plus size={11} />}
          </motion.button>
        )}
      </div>

      {/* BORDER */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          rounded-[14px]
          ring-1
          ring-white/5
          transition
          group-hover:ring-white/15
        "
      />
    </motion.div>
  );
}
