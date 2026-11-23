"use client";

import { motion } from "framer-motion";

export type LyricsFontSize = "small" | "medium" | "large";

interface LyricsLineProps {
  text: string;
  active: boolean;
  passed: boolean;
  color: string;
  fontSize?: LyricsFontSize;
}

export default function LyricsLine({
  text,
  active,
  passed,
  color,
  fontSize = "medium",
}: LyricsLineProps) {
  const sizes = {
    small: {
      active: "text-[23px] sm:text-[27px] lg:text-[31px]",
      normal: "text-[15px] sm:text-[17px] lg:text-[19px]",
    },
    medium: {
      active: "text-[27px] sm:text-[32px] lg:text-[38px]",
      normal: "text-[16px] sm:text-[19px] lg:text-[21px]",
    },
    large: {
      active: "text-[30px] sm:text-[36px] lg:text-[44px]",
      normal: "text-[18px] sm:text-[21px] lg:text-[24px]",
    },
  };

  const size = sizes[fontSize];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex w-full justify-center px-3 sm:px-5"
    >
      <motion.p
        animate={{
          color: active
            ? "#FFFFFF"
            : passed
              ? "rgba(226,213,255,0.82)"
              : "rgba(196,181,253,0.65)",
          textShadow: active
            ? `0 0 8px ${color}AA, 0 0 24px ${color}75, 0 0 55px ${color}45`
            : "0 2px 18px rgba(124,58,237,0.12)",
          scale: active ? 1.025 : 1,
          letterSpacing: active ? "-0.035em" : "-0.015em",
        }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={`
          max-w-[90%] text-center font-serif
          leading-[1.25] break-words
          ${
            active
              ? `${size.active} font-bold italic`
              : `${size.normal} font-medium`
          }
        `}
      >
        {text}
      </motion.p>
    </motion.div>
  );
}
