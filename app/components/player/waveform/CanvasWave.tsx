"use client";

import { useEffect, useRef } from "react";

import { usePlayer } from "@/app/context/AudioProvider";

import { drawWave, type WaveVariant } from "./WaveRenderer";

interface CanvasWaveProps {
  primaryColor?: string;
  secondaryColor?: string;
  variant?: WaveVariant;
}

export default function CanvasWave({ primaryColor, secondaryColor, variant = "bars" }: CanvasWaveProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const {
    analyserRef,
    dataArrayRef,
    currentSong,
    isPlaying,
    spatialOrbit,
  } = usePlayer();

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;

    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame = 0;

    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();

      if (rect.width === 0 || rect.height === 0) {
        cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        return;
      }

      const dpr = window.devicePixelRatio || 1;

      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);

      canvas.style.width = "100%";
      canvas.style.height = "100%";

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!animationFrame) animationFrame = requestAnimationFrame(render);
    };

    const render = (ts: number) => {
      animationFrame = 0;
      if (!canvas.clientWidth || !canvas.clientHeight) return;
      drawWave({
        ctx,
        canvas,
        analyser: analyserRef.current,
        dataArray: dataArrayRef.current,
        color: primaryColor ?? currentSong.theme.primary,
        secondaryColor: secondaryColor ?? currentSong.theme.secondary,
        playing: isPlaying,
        variant,
        spatial: spatialOrbit,
        timeMs: reducedMotion.matches ? 0 : ts,
      });

      if (!reducedMotion.matches) animationFrame = requestAnimationFrame(render);
    };

    resizeCanvas();
    const observer = new ResizeObserver(resizeCanvas);
    observer.observe(container);
    reducedMotion.addEventListener("change", resizeCanvas);

    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", resizeCanvas);
      cancelAnimationFrame(animationFrame);
    };
  }, [
    analyserRef,
    dataArrayRef,
    currentSong,
    isPlaying,
    spatialOrbit,
    primaryColor,
    secondaryColor,
    variant,
  ]);

  return (
    <span
      ref={containerRef}
      className="block h-full w-full min-w-0"
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full min-w-0"
      />
    </span>
  );
}
