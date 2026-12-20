"use client";

import { getBecalivePlayerIdentity } from "@/app/player/becalivePlayerIdentity";


import Image from "next/image";
import { motion } from "framer-motion";

import { usePlayer } from "@/app/context/AudioProvider";

export default function Artwork() {
  const { currentSong, isPlaying, spatialOrbit, becaliveExperience } = usePlayer();
  const identity = getBecalivePlayerIdentity(becaliveExperience.id);
  const isBecalive = currentSong.id === "becalive";
  const accent = isBecalive
    ? identity.accent
    : spatialOrbit ? "#22d3ee" : currentSong.theme.primary;

  return (
    <motion.div
      whileHover={{
        scale: 1.045,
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
        className="absolute inset-0 rounded-full blur-xl opacity-35"
        style={{
          background: accent,
          transform: "scale(1.18)",
        }}
      />

      {/* Orbital holographic halo ring */}
      <motion.div
        animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
        transition={{
          duration: 14,
          repeat: isPlaying ? Infinity : 0,
          ease: "linear",
        }}
        className="pointer-events-none absolute -inset-1 rounded-[18px] border-dashed"
        style={{
          borderColor: isPlaying ? `${accent}70` : "rgba(255,255,255,0.12)",
        }}
      />

      {/* Artwork frame */}
      <motion.div
        animate={
          isPlaying
            ? {
                boxShadow: [
                  `0 0 0px ${accent}00`,
                  `0 0 20px ${accent}45`,
                  `0 0 0px ${accent}00`,
                ],
              }
            : {}
        }
        transition={{
          duration: 2.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative h-full w-full overflow-hidden rounded-[15px] border-white/[0.16] bg-white/5"
      >
        <Image
          src={isBecalive ? identity.image : currentSong.image}
          alt={isBecalive ? `BECALIVE — ${identity.label}` : currentSong.title}
          fill
          sizes="56px"
          className="object-contain transition-all duration-500"
          style={{
            filter: isBecalive ? identity.filter : "none",
          }}
          priority
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-white/15" />

        {isPlaying && (
          <div
            className="pointer-events-none absolute bottom-1 right-1 h-1.5 w-1.5 rounded-full"
            style={{
              background: accent,
              boxShadow: `0 0 8px ${accent}`,
            }}
          />
        )}
      </motion.div>
    </motion.div>
  );
}
