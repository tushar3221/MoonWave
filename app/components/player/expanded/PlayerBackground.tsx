"use client";

import { motion } from "framer-motion";

interface PlayerBackgroundProps {
  primary: string;
  secondary: string;
}

export default function PlayerBackground({
  primary,
  secondary,
}: PlayerBackgroundProps) {
  return (
    <div className="pointer-events-none absolute inset-0 isolate overflow-hidden bg-[#03010a]">

      {/* Actual cinematic MoonWave background */}
      <motion.div
        initial={{ scale: 1.04 }}
        animate={{ scale: [1.04, 1.08, 1.04] }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/moonwave-cosmic-background.png')",
        }}
      />

      {/* Theme atmosphere */}
      <div
        className="absolute inset-0 opacity-20 blur-[100px]"
        style={{
          background: `radial-gradient(ellipse at 30% 35%, ${primary}, transparent 55%)`,
        }}
      />

      <div
        className="absolute inset-0 opacity-15 blur-[110px]"
        style={{
          background: `radial-gradient(ellipse at 75% 35%, ${secondary}, transparent 55%)`,
        }}
      />

      {/* Readability and cinematic depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#05020b]/30 via-transparent to-[#03010a]/65" />

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,1,10,.24),transparent_45%,rgba(3,1,10,.22))]" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,.32)_100%)]" />

      {/* Fine cinematic finish */}
      <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:100%_4px]" />
    </div>
  );
}
