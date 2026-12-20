"use client";

import { getBecalivePlayerIdentity } from "@/app/player/becalivePlayerIdentity";


import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";

import { usePlayer } from "@/app/context/AudioProvider";
import { useTheme } from "@/app/context/ThemeProvider";

export default function EnergyCore() {
  const {
    isPlaying,
    togglePlay,
    spatialOrbit,
    currentSong,
    becaliveExperience,
    analyserRef,
    dataArrayRef,
  } = usePlayer();

  const theme = useTheme();
  const [energy, setEnergy] = useState(1);

  useEffect(() => {
    if (!isPlaying) return;

    let frame = 0;

    const update = () => {
      const analyser = analyserRef.current;
      const data = dataArrayRef.current;

      if (analyser && data) {
        analyser.getByteFrequencyData(data);

        let sum = 0;
        for (let i = 0; i < data.length; i++) {
          sum += data[i];
        }

        const average = sum / data.length;

        setEnergy((previous) => {
          const target = 1 + average / 420;
          return previous + (target - previous) * 0.14;
        });
      }

      frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);

    return () => cancelAnimationFrame(frame);
  }, [isPlaying, analyserRef, dataArrayRef]);

  const pulse = isPlaying ? Math.min(energy, 1.16) : 1;
  const identity = getBecalivePlayerIdentity(becaliveExperience.id);
  const accent = currentSong?.id === "becalive"
    ? identity.accent
    : spatialOrbit ? "#22d3ee" : theme.primary;

  return (
    <div className="relative flex h-[78px] w-[78px] shrink-0 items-center justify-center">
      {/* Outer holographic aura */}
      <motion.div
        animate={{
          scale: isPlaying ? [0.9, 1.18, 0.9] : 0.92,
          opacity: isPlaying ? [0.35, 0.68, 0.35] : 0.22,
        }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute h-[76px] w-[76px] rounded-full blur-2xl"
        style={{
          background: `linear-gradient(135deg,${accent},${accent}88,${theme.secondary})`,
        }}
      />

      {/* Outer gyroscopic cyan-violet arc */}
      <motion.div
        animate={{
          rotate: 360,
          scale: isPlaying ? pulse : 1,
        }}
        transition={{
          rotate: {
            duration: isPlaying ? 7 : 18,
            repeat: Infinity,
            ease: "linear",
          },
          scale: {
            duration: 0.2,
          },
        }}
        className="absolute h-[74px] w-[74px] rounded-full p-[2px]"
        style={{
          background: `conic-gradient(from 0deg,transparent 0deg,${accent} 75deg,${accent}88 170deg,transparent 230deg,#f0abfc 300deg,transparent 360deg)`,
          boxShadow: `0 0 22px ${accent}75, 0 0 40px ${theme.secondary}38`,
        }}
      >
        <div className="h-full w-full rounded-full bg-[#07040f]" />
      </motion.div>

      {/* Inner counter-rotating orbital ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{
          duration: isPlaying ? 11 : 28,
          repeat: Infinity,
          ease: "linear",
        }}
        className="pointer-events-none absolute h-[64px] w-[64px] rounded-full border-dashed border-cyan-300/35"
      />

      {/* Inner plasma glow */}
      <motion.div
        animate={{
          scale: isPlaying ? pulse : 0.88,
          opacity: isPlaying ? 0.48 : 0.16,
        }}
        transition={{ duration: 0.25 }}
        className="absolute h-12 w-12 rounded-full blur-xl"
        style={{ background: accent }}
      />

      {/* Playback button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.92 }}
        animate={{
          scale: isPlaying ? [1, 1.025, 1] : 1,
        }}
        transition={{
          scale: {
            duration: 2.2,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause" : "Play"}
        title={isPlaying ? "Pause" : "Play"}
        className="relative z-20 flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#080412]/95 text-white shadow-[0_0_24px_rgba(34,211,238,.25),inset_0_0_16px_rgba(168,85,247,.18)] backdrop-blur-xl transition-all hover:border-cyan-200/80 focus:outline-none focus-visible:ring-cyan-300"
      >
        {isPlaying ? (
          <Pause size={22} fill="currentColor" />
        ) : (
          <Play size={22} fill="currentColor" className="ml-0.5" />
        )}
      </motion.button>
    </div>
  );
}
