"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { usePlayer } from "@/app/context/AudioProvider";

export default function Artwork() {
  const { currentSong, isPlaying } = usePlayer();

  return (
    <motion.div
      whileHover={{
        scale: 1.035,
      }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
      }}
      className="relative h-12 w-12 shrink-0 md:h-14 md:w-14"
    >
      {/* Theme aura */}
      <div
        className="absolute inset-0 rounded-[16px] blur-xl opacity-30"
        style={{
          background: currentSong.theme.primary,
          transform: "scale(1.12)",
        }}
      />

      {/* Artwork frame */}
      <motion.div
        animate={
          isPlaying
            ? {
                boxShadow: [
                  `0 0 0px ${currentSong.theme.primary}00`,
                  `0 0 18px ${currentSong.theme.primary}35`,
                  `0 0 0px ${currentSong.theme.primary}00`,
                ],
              }
            : {}
        }
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          relative h-full w-full
          overflow-hidden rounded-[15px]
          border border-white/[0.12]
          bg-white/5
        "
      >
        <Image
          src={currentSong.image}
          alt={currentSong.title}
          fill
          sizes="56px"
          className="object-cover"
          priority
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/25 via-transparent to-white/10" />

        {isPlaying && (
          <div
            className="pointer-events-none absolute bottom-1 right-1 h-1.5 w-1.5 rounded-full"
            style={{
              background: currentSong.theme.primary,
              boxShadow: `0 0 8px ${currentSong.theme.primary}`,
            }}
          />
        )}
      </motion.div>
    </motion.div>
  );
}
