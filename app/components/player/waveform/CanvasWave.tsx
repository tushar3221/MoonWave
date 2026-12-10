"use client";

import { useEffect, useRef } from "react";

import { usePlayer } from "@/app/context/AudioProvider";

import { drawWave } from "./WaveRenderer";

export default function CanvasWave() {
  const containerRef = useRef<HTMLDivElement>(null);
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

    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();

      if (rect.width === 0 || rect.height === 0) return;

      const dpr = window.devicePixelRatio || 1;

      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);

      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const observer = new ResizeObserver(resizeCanvas);
    observer.observe(container);

    let animationFrame: number;

    const render = (ts: number) => {
      drawWave({
        ctx,
        canvas,
        analyser: analyserRef.current,
        dataArray: dataArrayRef.current,
        color: currentSong.theme.primary,
        secondaryColor: currentSong.theme.secondary,
        playing: isPlaying,
        spatial: spatialOrbit,
        timeMs: ts,
      });

      animationFrame = requestAnimationFrame(render);
    };

    animationFrame = requestAnimationFrame(render);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [
    analyserRef,
    dataArrayRef,
    currentSong,
    isPlaying,
    spatialOrbit,
  ]);

  return (
    <div
      ref={containerRef}
      className="h-full w-full"
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full"
      />
    </div>
  );
}
