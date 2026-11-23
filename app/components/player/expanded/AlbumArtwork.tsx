"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface AlbumArtworkProps {
  image: string;
  title: string;
  isPlaying?: boolean;
  primaryColor?: string;
}

export default function AlbumArtwork({
  image,
  title,
  isPlaying = false,
  primaryColor = "#c026d3",
}: AlbumArtworkProps) {
  return (
    <motion.div
      animate={{ scale: isPlaying ? [1, 1.008, 1] : 1 }}
      transition={{
        duration: 4,
        repeat: isPlaying ? Infinity : 0,
        ease: "easeInOut",
      }}
      className="relative aspect-square w-full overflow-hidden rounded-[24px] bg-black"
    >
      {/* Artwork atmosphere */}
      <motion.div
        animate={{
          opacity: isPlaying ? [0.12, 0.25, 0.12] : 0.1,
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -inset-4 z-0 rounded-[28px] blur-2xl"
        style={{ background: primaryColor }}
      />

      <Image
        src={image}
        alt={title}
        fill
        priority
        sizes="(max-width: 768px) 76vw, 440px"
        className="relative z-10 object-cover"
      />

      {/* Glass finish */}
      <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-white/[0.07] via-transparent to-black/[0.10]" />

      {/* Inner neon edge */}
      <div
        className="pointer-events-none absolute inset-0 z-20 rounded-[24px]"
        style={{
          boxShadow: `inset 0 0 0 1px ${primaryColor}45`,
        }}
      />
    </motion.div>
  );
}
