"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";

import { usePlayer } from "@/app/context/AudioProvider";
import { useTheme } from "@/app/context/ThemeProvider";

export default function EnergyCore() {
  const {
    isPlaying,
    togglePlay,
    analyserRef,
    dataArrayRef,
  } = usePlayer();

  const theme = useTheme();
  const [energy, setEnergy] = useState(1);

  useEffect(() => {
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
          const target = 1 + average / 500;
          return previous + (target - previous) * 0.12;
        });
      }

      frame = requestAnimationFrame(update);
    };

    update();

    return () => cancelAnimationFrame(frame);
  }, [analyserRef, dataArrayRef]);

  const pulse = Math.min(energy, 1.12);

  return (
    <div className="relative flex h-[76px] w-[76px] shrink-0 items-center justify-center">
      {/* Outer violet-pink aura */}
      <motion.div
        animate={{
          scale: isPlaying ? [0.88, 1.16, 0.88] : 0.92,
          opacity: isPlaying ? [0.35, 0.65, 0.35] : 0.2,
        }}
        transition={{
          duration: 2.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute h-[74px] w-[74px] rounded-full blur-2xl"
        style={{
          background: `linear-gradient(135deg,${theme.primary},#ec4899,${theme.secondary})`,
        }}
      />

      {/* Rotating spectral ring */}
      <motion.div
        animate={{
          rotate: 360,
          scale: isPlaying ? [1, 1.035, 1] : 1,
        }}
        transition={{
          rotate: {
            duration: 9,
            repeat: Infinity,
            ease: "linear",
          },
          scale: {
            duration: 2.4,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        className="absolute h-[72px] w-[72px] rounded-full p-[2px]"
        style={{
          background: `conic-gradient(from 0deg,#f0abfc,${theme.primary},#ec4899,#ffffff,${theme.secondary},#f0abfc)`,
          boxShadow: `0 0 20px ${theme.primary}80, 0 0 38px ${theme.secondary}45`,
        }}
      >
        <div className="h-full w-full rounded-full bg-[#090410]" />
      </motion.div>

      {/* Inner light */}
      <motion.div
        animate={{
          scale: isPlaying ? pulse : 0.88,
          opacity: isPlaying ? 0.45 : 0.14,
        }}
        transition={{ duration: 0.3 }}
        className="absolute h-12 w-12 rounded-full blur-xl"
        style={{ background: theme.primary }}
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
        className="relative z-20 flex h-[58px] w-[58px] items-center justify-center rounded-full border border-fuchsia-100/40 bg-[#09040f] text-white shadow-[0_0_20px_rgba(217,70,239,.35),inset_0_0_15px_rgba(168,85,247,.14)] transition-all hover:border-white/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300"
      >
        {isPlaying ? (
          <Pause size={24} fill="currentColor" />
        ) : (
          <Play size={24} fill="currentColor" className="ml-1" />
        )}
      </motion.button>
    </div>
  );
}
