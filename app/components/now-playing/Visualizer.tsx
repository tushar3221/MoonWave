"use client";

import {
  useEffect,
  useRef,
} from "react";

import { usePlayer } from "@/app/context/AudioProvider";

const MOON_VIOLET = "#8B5CF6";
const MOON_CYAN = "#06B6D4";

export default function Visualizer() {
  const canvasRef =
    useRef<HTMLCanvasElement | null>(null);

  const {
    analyserRef,
    dataArrayRef,
    isPlaying,
  } = usePlayer();

  useEffect(() => {
    const canvas = canvasRef.current;
    const analyser = analyserRef.current;
    const dataArray = dataArrayRef.current;

    if (
      !canvas ||
      !analyser ||
      !dataArray
    ) {
      return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) {
      return;
    }

    let animationId = 0;

    const resizeCanvas = () => {
      const rect =
        canvas.getBoundingClientRect();

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width = Math.max(
        1,
        Math.floor(rect.width * dpr)
      );

      canvas.height = Math.max(
        1,
        Math.floor(rect.height * dpr)
      );

      ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0
      );
    };

    resizeCanvas();

    window.addEventListener(
      "resize",
      resizeCanvas
    );

    const draw = () => {
      animationId =
        requestAnimationFrame(draw);

      const width =
        canvas.clientWidth;

      const height =
        canvas.clientHeight;

      if (!width || !height) {
        return;
      }

      analyser.getByteFrequencyData(
        dataArray
      );

      ctx.clearRect(
        0,
        0,
        width,
        height
      );

      const centerX =
        width / 2;

      const centerY =
        height / 2;

      const minSize =
        Math.min(
          width,
          height
        );

      /*
       * ----------------------------------------
       * Ambient spatial field
       * ----------------------------------------
       */

      const ambient =
        ctx.createRadialGradient(
          centerX,
          centerY,
          0,
          centerX,
          centerY,
          minSize * 0.62
        );

      ambient.addColorStop(
        0,
        "rgba(139,92,246,0.12)"
      );

      ambient.addColorStop(
        0.28,
        "rgba(6,182,212,0.065)"
      );

      ambient.addColorStop(
        0.58,
        "rgba(139,92,246,0.025)"
      );

      ambient.addColorStop(
        1,
        "rgba(0,0,0,0)"
      );

      ctx.fillStyle = ambient;

      ctx.fillRect(
        0,
        0,
        width,
        height
      );

      /*
       * ----------------------------------------
       * Audio energy
       * ----------------------------------------
       */

      let totalEnergy = 0;

      const sampleCount =
        Math.min(
          dataArray.length,
          80
        );

      for (
        let i = 0;
        i < sampleCount;
        i++
      ) {
        totalEnergy +=
          dataArray[i];
      }

      const averageEnergy =
        sampleCount > 0
          ? totalEnergy /
            sampleCount
          : 0;

      const normalizedEnergy =
        Math.min(
          1,
          averageEnergy / 255
        );

      /*
       * ----------------------------------------
       * Central spatial orb
       * ----------------------------------------
       */

      const orbRadius =
        minSize *
        (
          0.075 +
          normalizedEnergy *
            0.042
        );

      const orbGlow =
        ctx.createRadialGradient(
          centerX,
          centerY,
          0,
          centerX,
          centerY,
          orbRadius * 5
        );

      orbGlow.addColorStop(
        0,
        "rgba(6,182,212,0.32)"
      );

      orbGlow.addColorStop(
        0.28,
        "rgba(139,92,246,0.20)"
      );

      orbGlow.addColorStop(
        0.58,
        "rgba(139,92,246,0.07)"
      );

      orbGlow.addColorStop(
        1,
        "rgba(0,0,0,0)"
      );

      ctx.fillStyle = orbGlow;

      ctx.beginPath();

      ctx.arc(
        centerX,
        centerY,
        orbRadius * 5,
        0,
        Math.PI * 2
      );

      ctx.fill();

      /*
       * ----------------------------------------
       * Spatial rings
       * ----------------------------------------
       */

      ctx.lineWidth = 1;

      for (
        let ring = 1;
        ring <= 4;
        ring++
      ) {
        const ringRadius =
          orbRadius *
          (
            2.0 +
            ring * 0.88
          );

        const pulse =
          isPlaying
            ? normalizedEnergy *
              ring *
              2.5
            : 0;

        ctx.beginPath();

        ctx.arc(
          centerX,
          centerY,
          ringRadius + pulse,
          0,
          Math.PI * 2
        );

        ctx.strokeStyle =
          ring === 1
            ? "rgba(6,182,212,0.24)"
            : ring === 2
              ? "rgba(139,92,246,0.16)"
              : "rgba(139,92,246,0.07)";

        ctx.stroke();
      }

      /*
       * ----------------------------------------
       * Frequency field
       * ----------------------------------------
       */

      const barCount =
        Math.min(
          64,
          Math.floor(
            dataArray.length / 2
          )
        );

      const maxBarHeight =
        height * 0.34;

      const horizontalPadding =
        Math.min(
          28,
          width * 0.04
        );

      const availableWidth =
        width -
        horizontalPadding * 2;

      const gap =
        Math.max(
          2,
          (
            availableWidth /
            barCount
          ) * 0.28
        );

      const barWidth =
        Math.max(
          2,
          (
            availableWidth /
            barCount
          ) - gap
        );

      for (
        let i = 0;
        i < barCount;
        i++
      ) {
        const sourceIndex =
          Math.floor(
            (
              i /
              barCount
            ) *
            (
              dataArray.length *
              0.48
            )
          );

        const value =
          dataArray[
            sourceIndex
          ] ?? 0;

        const normalized =
          value / 255;

        const eased =
          Math.pow(
            normalized,
            0.78
          );

        const barHeight =
          Math.max(
            3,
            eased *
              maxBarHeight *
              (
                isPlaying
                  ? 1.12
                  : 0.30
              )
          );

        const x =
          horizontalPadding +
          i *
            (
              barWidth +
              gap
            );

        const leftHeight =
          barHeight;

        const rightHeight =
          barHeight *
          (
            0.84 +
            Math.sin(
              i * 0.65
            ) *
              0.08
          );

        const leftY =
          centerY -
          leftHeight;

        const gradient =
          ctx.createLinearGradient(
            0,
            leftY,
            0,
            centerY +
              rightHeight
          );

        gradient.addColorStop(
          0,
          MOON_VIOLET
        );

        gradient.addColorStop(
          0.48,
          MOON_CYAN
        );

        gradient.addColorStop(
          1,
          MOON_VIOLET
        );

        ctx.fillStyle =
          gradient;

        ctx.shadowBlur =
          isPlaying
            ? normalizedEnergy >
              0.62
              ? 18
              : 10
            : 0;

        ctx.shadowColor =
          MOON_CYAN;

        /*
         * Upper waveform
         */

        ctx.beginPath();

        ctx.roundRect(
          x,
          leftY,
          barWidth,
          leftHeight,
          barWidth / 2
        );

        ctx.fill();

        /*
         * Lower reflection
         */

        ctx.globalAlpha =
          isPlaying
            ? 0.30
            : 0.12;

        ctx.beginPath();

        ctx.roundRect(
          x,
          centerY,
          barWidth,
          rightHeight,
          barWidth / 2
        );

        ctx.fill();

        ctx.globalAlpha = 1;
      }

      /*
       * ----------------------------------------
       * Center orb
       * ----------------------------------------
       */

      ctx.shadowBlur =
        isPlaying
          ? 28
          : 12;

      ctx.shadowColor =
        MOON_CYAN;

      const orbGradient =
        ctx.createRadialGradient(
          centerX -
            orbRadius *
              0.3,
          centerY -
            orbRadius *
              0.35,
          0,
          centerX,
          centerY,
          orbRadius
        );

      orbGradient.addColorStop(
        0,
        "#ffffff"
      );

      orbGradient.addColorStop(
        0.22,
        "rgba(103,232,249,0.98)"
      );

      orbGradient.addColorStop(
        0.52,
        "rgba(6,182,212,0.90)"
      );

      orbGradient.addColorStop(
        0.76,
        "rgba(139,92,246,0.82)"
      );

      orbGradient.addColorStop(
        1,
        "rgba(139,92,246,0.18)"
      );

      ctx.fillStyle =
        orbGradient;

      ctx.beginPath();

      ctx.arc(
        centerX,
        centerY,
        orbRadius,
        0,
        Math.PI * 2
      );

      ctx.fill();

      ctx.shadowBlur = 0;

      /*
       * ----------------------------------------
       * Center line
       * ----------------------------------------
       */

      const lineGradient =
        ctx.createLinearGradient(
          horizontalPadding,
          0,
          width -
            horizontalPadding,
          0
        );

      lineGradient.addColorStop(
        0,
        "rgba(255,255,255,0)"
      );

      lineGradient.addColorStop(
        0.22,
        "rgba(139,92,246,0.24)"
      );

      lineGradient.addColorStop(
        0.50,
        "rgba(6,182,212,0.72)"
      );

      lineGradient.addColorStop(
        0.78,
        "rgba(139,92,246,0.24)"
      );

      lineGradient.addColorStop(
        1,
        "rgba(255,255,255,0)"
      );

      ctx.strokeStyle =
        lineGradient;

      ctx.lineWidth = 1;

      ctx.beginPath();

      ctx.moveTo(
        horizontalPadding,
        centerY
      );

      ctx.lineTo(
        width -
          horizontalPadding,
        centerY
      );

      ctx.stroke();
    };

    draw();

    return () => {
      cancelAnimationFrame(
        animationId
      );

      window.removeEventListener(
        "resize",
        resizeCanvas
      );
    };
  }, [
    analyserRef,
    dataArrayRef,
    isPlaying,
  ]);

  return (
    <section className="relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-[#07090f]/90 shadow-[0_25px_90px_rgba(0,0,0,0.36)] backdrop-blur-3xl">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.10),transparent_52%)]" />

      <div className="relative z-10">
        <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-500/[0.08] text-violet-300">
              <span className="text-sm">
                ∿
              </span>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/55">
                Spatial Audio
              </p>

              <p className="mt-0.5 text-[9px] uppercase tracking-[0.2em] text-white/20">
                Real-time frequency field
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.025] px-3 py-1.5">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor:
                  isPlaying
                    ? MOON_CYAN
                    : "#52525b",
                boxShadow:
                  isPlaying
                    ? "0 0 10px rgba(6,182,212,0.8)"
                    : "none",
              }}
            />

            <span className="text-[8px] font-bold uppercase tracking-[0.25em] text-white/30">
              {isPlaying
                ? "Live"
                : "Standby"}
            </span>
          </div>
        </div>

        <div className="relative h-[360px] w-full sm:h-[400px] lg:h-[430px]">
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full"
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#07090f] to-transparent" />

          <div className="pointer-events-none absolute bottom-5 left-5 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.28em] text-white/20 sm:left-7">
            <span className="h-px w-6 bg-violet-400/30" />
            MoonWave Spatial Engine
          </div>
        </div>
      </div>
    </section>
  );
}
