"use client";

import { useEffect, useRef } from "react";
import { Orbit, Radio, RotateCcw, Sliders, Sparkles, Zap } from "lucide-react";

import { usePlayer } from "@/app/context/AudioProvider";
import {
  PLAYBACK_RATES,
  SONIC_MODE_ORDER,
  SONIC_PRESETS,
  type EqBands,
} from "@/app/player/sonicEngine";

interface SonicMatrixHUDProps {
  variant?: "popover" | "panel";
  onClose?: () => void;
}

const BAND_META: { key: keyof EqBands; label: string; freq: string }[] = [
  { key: "bass", label: "Sub Gravity", freq: "95 Hz" },
  { key: "mid", label: "Neural Mid", freq: "1.4 kHz" },
  { key: "air", label: "Crystal Air", freq: "8.5 kHz" },
];

export default function SonicMatrixHUD({
  variant = "popover",
  onClose,
}: SonicMatrixHUDProps) {
  const {
    currentSong,
    isPlaying,
    sonicMode,
    eqBands,
    spatialOrbit,
    playbackRate,
    spatialAngleRef,
    analyserRef,
    dataArrayRef,
    applySonicPreset,
    toggleSpatialOrbit,
    setEqBand,
    setPlaybackRate,
  } = usePlayer();

  const radarCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const primary = currentSong.theme.primary ?? "#a855f7";

  useEffect(() => {
    const canvas = radarCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = variant === "panel" ? 136 : 96;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let frame = 0;

    const drawRadar = (ts: number) => {
      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const maxR = size * 0.42;

      let energy = 0;
      const analyser = analyserRef.current;
      const data = dataArrayRef.current;
      if (analyser && data && isPlaying) {
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < Math.min(24, data.length); i++) {
          sum += data[i];
        }
        energy = sum / (24 * 255);
      }

      // Concentric holographic radar rings
      [0.35, 0.68, 1].forEach((ratio, idx) => {
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * ratio, 0, Math.PI * 2);
        ctx.strokeStyle =
          spatialOrbit && idx === 2
            ? "rgba(34, 211, 238, 0.45)"
            : "rgba(255, 255, 255, 0.12)";
        ctx.lineWidth = idx === 2 ? 1.2 : 0.8;
        ctx.stroke();
      });

      // Crosshairs
      ctx.strokeStyle = "rgba(255,255,255,0.07)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(cx - maxR, cy);
      ctx.lineTo(cx + maxR, cy);
      ctx.moveTo(cx, cy - maxR);
      ctx.lineTo(cx, cy + maxR);
      ctx.stroke();

      // Reactive central listener core
      const coreR = 6 + energy * 9;
      const coreGlow = ctx.createRadialGradient(cx, cy, 1, cx, cy, coreR * 2.2);
      coreGlow.addColorStop(0, "#ffffff");
      coreGlow.addColorStop(0.35, spatialOrbit ? "#22d3ee" : primary);
      coreGlow.addColorStop(1, "transparent");
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Orbiting 360 spatial node
      const angle = spatialOrbit
        ? spatialAngleRef.current || ts * 0.0012
        : -Math.PI / 2;
      const orbitRadius = spatialOrbit ? maxR * (0.76 + energy * 0.12) : 0;
      const nx = cx + Math.cos(angle) * orbitRadius;
      const ny = cy + Math.sin(angle) * orbitRadius;

      if (spatialOrbit) {
        ctx.strokeStyle = "rgba(34, 211, 238, 0.35)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(nx, ny);
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(nx, ny, spatialOrbit ? 4.5 : 3.5, 0, Math.PI * 2);
      ctx.fillStyle = spatialOrbit ? "#22d3ee" : "#e879f9";
      ctx.shadowBlur = 12;
      ctx.shadowColor = spatialOrbit ? "#22d3ee" : primary;
      ctx.fill();
      ctx.shadowBlur = 0;

      frame = requestAnimationFrame(drawRadar);
    };

    frame = requestAnimationFrame(drawRadar);
    return () => cancelAnimationFrame(frame);
  }, [analyserRef, dataArrayRef, isPlaying, primary, spatialAngleRef, spatialOrbit, variant]);

  const activePreset = SONIC_PRESETS[sonicMode];
  const isPanel = variant === "panel";

  return (
    <div
      className={
        isPanel
          ? "flex h-full flex-col justify-between overflow-y-auto px-5 py-5 sm:px-7"
          : "w-[min(92vw,420px)] rounded-[26px] border border-cyan-300/25 bg-[#070411]/95 p-4 text-white shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_45px_rgba(34,211,238,0.16)] backdrop-blur-3xl sm:p-5"
      }
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl border-cyan-300/30 bg-cyan-400/10 text-cyan-300">
            <Sliders size={15} />
          </div>
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.26em] text-cyan-300/75">
              MoonWave 2060 DSP
            </p>
            <h3 className="text-sm font-black tracking-tight text-white">
              Sonic Matrix · {activePreset.label}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              applySonicPreset("pure");
              setPlaybackRate(1);
            }}
            title="Reset to Pure Studio"
            className="flex h-8 items-center gap-1 rounded-full bg-white/[0.04] px-2.5 text-[10px] font-semibold text-white/70 transition hover:text-white"
          >
            <RotateCcw size={12} />
            Reset
          </button>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-white/[0.04] px-2.5 py-1 text-[10px] font-semibold text-white/70 transition hover:text-white"
            >
              Done
            </button>
          )}
        </div>
      </div>

      {/* Spatial Radar + Speed */}
      <div className="mt-4 grid grid-cols-[auto_1fr] items-center gap-4 rounded-2xl border-white/[0.08] bg-white/[0.025] p-3">
        <div className="flex flex-col items-center">
          <canvas ref={radarCanvasRef} className="block" />
          <span className="mt-1 text-[8px] font-bold uppercase tracking-[0.22em] text-cyan-200/70">
            {spatialOrbit ? "360° Orbit Active" : "Center Locked"}
          </span>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={toggleSpatialOrbit}
            aria-pressed={spatialOrbit}
            className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left transition ${
              spatialOrbit
                ? "border-cyan-300/50 bg-cyan-400/15 text-cyan-100 shadow-[0_0_22px_rgba(34,211,238,0.2)]"
                : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/20 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2 text-xs font-bold">
              <Orbit size={15} className={spatialOrbit ? "text-cyan-300" : "text-white/50"} />
              360° Spatial Field
            </span>
            <span className="rounded-full bg-black/40 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider">
              {spatialOrbit ? "ON" : "OFF"}
            </span>
          </button>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-[9px] font-bold uppercase tracking-[0.2em] text-white/45">
              <span className="flex items-center gap-1">
                <Zap size={11} className="text-fuchsia-300" />
                Time Warp
              </span>
              <span className="text-white/80">{playbackRate.toFixed(2)}x</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {PLAYBACK_RATES.map((rate) => {
                const active = Math.abs(playbackRate - rate) < 0.01;
                return (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => setPlaybackRate(rate)}
                    className={`rounded-lg border py-1.5 text-[11px] font-bold transition ${
                      active
                        ? "border-fuchsia-400/60 bg-fuchsia-500/20 text-white shadow-[0_0_14px_rgba(217,70,239,0.28)]"
                        : "border-white/10 bg-white/[0.03] text-white/55 hover:text-white"
                    }`}
                  >
                    {rate === 0.85 ? "0.85x Slow" : rate === 1 ? "1.0x Pure" : "1.15x Boost"}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Sonic Presets */}
      <div className="mt-3.5">
        <p className="mb-2 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.24em] text-white/45">
          <Sparkles size={11} className="text-violet-300" />
          Acoustic Profiles
        </p>
        <div className="grid grid-cols-5 gap-1.5">
          {SONIC_MODE_ORDER.map((modeId) => {
            const preset = SONIC_PRESETS[modeId];
            const active = sonicMode === modeId;
            return (
              <button
                key={modeId}
                type="button"
                onClick={() => applySonicPreset(modeId)}
                title={preset.tagline}
                className={`flex flex-col items-center justify-center rounded-xl border px-1.5 py-2 text-center transition ${
                  active
                    ? "border-cyan-300/60 bg-gradient-to-b from-cyan-400/20 to-violet-500/20 text-white shadow-[0_0_16px_rgba(34,211,238,0.22)]"
                    : "border-white/[0.08] bg-white/[0.025] text-white/55 hover:border-white/20 hover:text-white"
                }`}
              >
                <Radio size={12} className="mb-1" style={{ color: active ? preset.accent : undefined }} />
                <span className="text-[10px] font-extrabold tracking-tight">
                  {preset.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Band Neural EQ */}
      <div className="mt-3.5 space-y-2.5 rounded-2xl border-white/[0.08] bg-white/[0.02] p-3">
        {BAND_META.map(({ key, label, freq }) => {
          const val = eqBands[key];
          return (
            <div key={key} className="space-y-1">
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-semibold text-white/80">
                  {label}{" "}
                  <span className="text-[9px] text-white/35">· {freq}</span>
                </span>
                <span className="font-mono text-[10px] font-bold text-cyan-300">
                  {val > 0 ? `+${val.toFixed(1)}` : val.toFixed(1)} dB
                </span>
              </div>
              <input
                type="range"
                min={-8}
                max={8}
                step={0.5}
                value={val}
                onChange={(e) => setEqBand(key, Number(e.target.value))}
                aria-label={`${label} EQ`}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-cyan-400"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
