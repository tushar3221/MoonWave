"use client";

import { motion } from "framer-motion";

import { LyricsProvider } from "../lyrics/LyricsProvider";
import LyricsScroller from "../lyrics/LyricsScroller";
import { usePlayer } from "@/app/context/AudioProvider";

export default function LyricsPanel() {
  const { currentSong, currentTime } = usePlayer();

  if (!currentSong) return null;

  const primary = currentSong.theme.primary;
  const secondary = currentSong.theme.secondary;

  return (
    <LyricsProvider>
      <div className="relative flex h-full w-full min-w-0 flex-col overflow-hidden bg-[#080414]/35">

        {/* Deep cinematic atmosphere */}
        <motion.div
          animate={{
            opacity: [0.15, 0.28, 0.15],
            scale: [1, 1.14, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[75%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
          style={{
            background: `radial-gradient(ellipse, ${primary} 0%, ${secondary}55 38%, transparent 75%)`,
          }}
        />

        {/* Floating ambient light */}
        <motion.div
          animate={{
            x: ["-10%", "12%", "-10%"],
            y: [0, 18, 0],
            opacity: [0.08, 0.2, 0.08],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute left-[20%] top-[30%] z-0 h-32 w-64 rounded-full bg-fuchsia-500 blur-[85px]"
        />

        {/* Flowing neon ribbons behind lyrics */}
        <div className="pointer-events-none absolute inset-x-0 top-[38%] z-[1] h-40 overflow-hidden">
          <motion.div
            animate={{
              x: ["-3%", "3%", "-3%"],
              opacity: [0.45, 0.8, 0.45],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-full w-[106%]"
            style={{
              filter: `drop-shadow(0 0 9px ${primary}) drop-shadow(0 0 20px ${secondary})`,
            }}
          >
            <svg
              viewBox="0 0 1200 180"
              preserveAspectRatio="none"
              className="h-full w-full"
              fill="none"
            >
              <defs>
                <linearGradient id="mw-wave-one" x1="0" y1="0" x2="1200" y2="0">
                  <stop offset="0%" stopColor={secondary} stopOpacity="0" />
                  <stop offset="30%" stopColor={primary} stopOpacity=".65" />
                  <stop offset="52%" stopColor="#F0ABFC" stopOpacity=".9" />
                  <stop offset="75%" stopColor={primary} stopOpacity=".6" />
                  <stop offset="100%" stopColor={secondary} stopOpacity="0" />
                </linearGradient>
              </defs>

              <motion.path
                d="M0 100 C130 20 180 155 330 92 S530 35 650 95 S870 150 1000 75 S1130 60 1200 95"
                stroke="url(#mw-wave-one)"
                strokeWidth="15"
                strokeOpacity=".32"
                style={{ filter: "blur(7px)" }}
                animate={{
                  d: [
                    "M0 100 C130 20 180 155 330 92 S530 35 650 95 S870 150 1000 75 S1130 60 1200 95",
                    "M0 85 C140 150 190 25 340 85 S540 145 670 75 S880 30 1020 100 S1140 130 1200 75",
                    "M0 100 C130 20 180 155 330 92 S530 35 650 95 S870 150 1000 75 S1130 60 1200 95",
                  ],
                }}
                transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.path
                d="M0 100 C130 20 180 155 330 92 S530 35 650 95 S870 150 1000 75 S1130 60 1200 95"
                stroke="url(#mw-wave-one)"
                strokeWidth="2"
                animate={{
                  d: [
                    "M0 100 C130 20 180 155 330 92 S530 35 650 95 S870 150 1000 75 S1130 60 1200 95",
                    "M0 85 C140 150 190 25 340 85 S540 145 670 75 S880 30 1020 100 S1140 130 1200 75",
                    "M0 100 C130 20 180 155 330 92 S530 35 650 95 S870 150 1000 75 S1130 60 1200 95",
                  ],
                }}
                transition={{
                  duration: 14,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <motion.path
                d="M0 120 C170 70 210 155 380 110 S590 55 760 115 S990 150 1200 95"
                stroke="#D946EF"
                strokeOpacity=".5"
                strokeWidth="1"
                animate={{ translateY: [0, -13, 0] }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </svg>
          </motion.div>
        </div>

        {/* Synchronized original lyrics */}
        <div className="relative z-10 min-h-0 flex-1 overflow-hidden">
          <LyricsScroller
            lyrics={currentSong.lyrics}
            currentTime={currentTime}
            color={primary}
            fontSize="large"
          />
        </div>

        {/* Soft cinematic edge lighting */}
        <div
          className="pointer-events-none absolute inset-x-[8%] top-0 z-20 h-px"
          style={{
            background: `linear-gradient(90deg, transparent, ${primary}70, #F0ABFC80, ${secondary}70, transparent)`,
            boxShadow: `0 0 16px ${primary}60`,
          }}
        />

        <div
          className="pointer-events-none absolute inset-x-[8%] bottom-0 z-20 h-px"
          style={{
            background: `linear-gradient(90deg, transparent, ${secondary}70, #F0ABFC80, ${primary}70, transparent)`,
            boxShadow: `0 0 16px ${secondary}60`,
          }}
        />

        {/* Side focus lights */}
        {["left-5", "right-5"].map((position) => (
          <motion.div
            key={position}
            animate={{
              opacity: [0.35, 1, 0.35],
              scaleY: [0.75, 1.2, 0.75],
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`pointer-events-none absolute ${position} top-1/2 z-30 h-14 w-[2px] -translate-y-1/2 rounded-full`}
            style={{
              background: `linear-gradient(transparent, ${primary}, #F0ABFC, transparent)`,
              boxShadow: `0 0 14px ${primary}, 0 0 28px ${primary}80`,
            }}
          />
        ))}
      </div>
    </LyricsProvider>
  );
}
