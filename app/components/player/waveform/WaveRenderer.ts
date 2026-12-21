import { getSmoothFrequencyData } from "./AudioMath";

export type WaveVariant = "bars" | "ribbon" | "orbital";

export interface DrawWaveOptions {
  ctx: CanvasRenderingContext2D;
  canvas: HTMLCanvasElement;
  analyser: AnalyserNode | null;
  dataArray: Uint8Array | null;
  color: string;
  secondaryColor?: string;
  playing: boolean;
  spatial?: boolean;
  timeMs?: number;
  variant?: WaveVariant;
}

function drawStandbyQuantumWave(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  color: string,
  secondaryColor: string,
  spatial: boolean,
  timeMs: number
) {
  const centerY = height / 2 + 2;
  const t = timeMs * 0.0018;
  const padding = 8;
  const usableWidth = width - padding * 2;
  const points = 42;

  ctx.save();
  ctx.lineCap = "round";

  // Subtle baseline horizon
  ctx.globalAlpha = 0.16;
  ctx.strokeStyle = secondaryColor;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padding, centerY);
  ctx.lineTo(width - padding, centerY);
  ctx.stroke();

  // Primary quantum sine ribbon
  const ribbonGrad = ctx.createLinearGradient(padding, 0, width - padding, 0);
  ribbonGrad.addColorStop(0, `${color}22`);
  ribbonGrad.addColorStop(0.5, spatial ? "#22d3ee" : color);
  ribbonGrad.addColorStop(1, `${secondaryColor}22`);

  ctx.globalAlpha = 0.72;
  ctx.strokeStyle = ribbonGrad;
  ctx.lineWidth = 1.6;
  ctx.shadowBlur = 10;
  ctx.shadowColor = spatial ? "#22d3ee" : color;

  ctx.beginPath();
  for (let i = 0; i <= points; i++) {
    const ratio = i / points;
    const x = padding + ratio * usableWidth;
    const envelope = Math.sin(ratio * Math.PI);
    const y =
      centerY +
      Math.sin(ratio * 9 + t) * (height * 0.16) * envelope +
      Math.cos(ratio * 15 - t * 1.4) * (height * 0.05) * envelope;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Secondary harmonic echo
  ctx.globalAlpha = 0.32;
  ctx.strokeStyle = secondaryColor;
  ctx.lineWidth = 1;
  ctx.shadowBlur = 0;
  ctx.beginPath();
  for (let i = 0; i <= points; i++) {
    const ratio = i / points;
    const x = padding + ratio * usableWidth;
    const envelope = Math.sin(ratio * Math.PI);
    const y =
      centerY -
      Math.sin(ratio * 7 - t * 1.15) * (height * 0.12) * envelope;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  ctx.restore();
}

// A smooth golden ribbon for lyric focus. Its amplitude responds to actual
// input when available; the resting curve is a decorative, silent state.
function drawLyricRibbon(
  ctx: CanvasRenderingContext2D, width: number, height: number,
  color: string, secondary: string, energy: number, timeMs: number
) {
  const mid = height * .5;
  const phase = energy > 0 ? timeMs * .002 : 0;
  const glow = ctx.createLinearGradient(0, 0, width, 0);
  glow.addColorStop(0, `${secondary}00`);
  glow.addColorStop(.24, secondary);
  glow.addColorStop(.5, "#fff7dc");
  glow.addColorStop(.76, color);
  glow.addColorStop(1, `${secondary}00`);
  ctx.save();
  ctx.strokeStyle = glow;
  ctx.shadowColor = color;
  ctx.shadowBlur = 12;
  ctx.lineCap = "round";

  for (let strand = 0; strand < 2; strand++) {
    ctx.globalAlpha = strand === 0 ? .95 : .62;
    ctx.lineWidth = strand === 0 ? 1.7 : 1.1;
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const t = i / 100;
      const envelope = Math.sin(Math.PI * t);
      const amplitude = height * (.18 + energy * .19) * envelope;
      const y = mid + Math.sin(t * Math.PI * 5 + phase + strand * Math.PI) * amplitude;
      if (i === 0) ctx.moveTo(t * width, y);
      else ctx.lineTo(t * width, y);
    }
    ctx.stroke();
  }

  ctx.restore();
}

// Draw actual analyser bins around an orbital ring. Silence is shown as
// concentric resting rings, not simulated spectrum values.
function drawOrbitalSpectrum(
  ctx: CanvasRenderingContext2D, width: number, height: number,
  color: string, secondary: string, data: Uint8Array | null
) {
  const cx = width / 2;
  const cy = height / 2;
  const radius = Math.min(width, height) * .28;
  const bars = 72;
  ctx.save();
  const halo = ctx.createRadialGradient(cx, cy, radius * .35, cx, cy, radius * 1.9);
  halo.addColorStop(0, `${secondary}08`);
  halo.addColorStop(.52, `${color}22`);
  halo.addColorStop(1, `${secondary}00`);
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, width, height);

  // Quiet rings remain elegant even with muted or paused playback.
  for (const scale of [.72, 1, 1.4]) {
    ctx.beginPath();
    ctx.arc(cx, cy, radius * scale, 0, Math.PI * 2);
    ctx.lineWidth = scale === 1 ? 1.8 : .8;
    ctx.strokeStyle = scale === 1 ? color : `${secondary}48`;
    ctx.shadowColor = color;
    ctx.shadowBlur = scale === 1 ? 13 : 0;
    ctx.stroke();
  }

  if (data?.length) {
    for (let i = 0; i < bars; i++) {
      const ratio = i / (bars - 1);
      const mirrored = 1 - Math.abs(2 * ratio - 1);
      const bin = Math.min(data.length - 1, Math.floor(Math.pow(mirrored, 1.8) * (data.length - 1)));
      const level = Math.pow((data[bin] ?? 0) / 255, .75);
      if (level < .025) continue;
      const angle = ratio * Math.PI * 2 - Math.PI / 2;
      const start = radius * 1.06;
      const end = start + radius * .56 * level;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * start, cy + Math.sin(angle) * start);
      ctx.lineTo(cx + Math.cos(angle) * end, cy + Math.sin(angle) * end);
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.strokeStyle = i < bars / 2 ? color : secondary;
      ctx.shadowColor = i < bars / 2 ? color : secondary;
      ctx.shadowBlur = 7;
      ctx.stroke();
    }
  }

  ctx.beginPath();
  ctx.arc(cx, cy, radius * .085, 0, Math.PI * 2);
  ctx.fillStyle = "#ffe8b9";
  ctx.shadowColor = color;
  ctx.shadowBlur = 16;
  ctx.fill();
  ctx.restore();
}

export function drawWave({
  ctx,
  canvas,
  analyser,
  dataArray,
  color,
  secondaryColor = "#22d3ee",
  playing,
  spatial = false,
  timeMs = performance.now(),
  variant = "bars",
}: DrawWaveOptions) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;

  ctx.clearRect(0, 0, width, height);

  if (width <= 0 || height <= 0) {
    return;
  }

  // Read the actual signal once. Muted media can produce all-zero bins.
  const signal = analyser && dataArray && playing ? dataArray : null;
  if (signal && analyser) analyser.getByteFrequencyData(signal);
  const hasSignal = !!signal?.some(value => value > 3);

  if (variant === "ribbon") {
    const energy = hasSignal && signal
      ? signal.reduce((sum, value) => sum + value, 0) / (signal.length * 255)
      : 0;
    drawLyricRibbon(ctx, width, height, color, secondaryColor, energy, timeMs);
    return;
  }

  if (variant === "orbital") {
    drawOrbitalSpectrum(ctx, width, height, color, secondaryColor, hasSignal ? signal : null);
    return;
  }

  if (!signal || !hasSignal) {
    drawStandbyQuantumWave(
      ctx,
      width,
      height,
      color,
      secondaryColor,
      spatial,
      timeMs
    );
    return;
  }

  const bars = 44;
  const centerY = height / 2 + 2;

  const values = getSmoothFrequencyData(signal, bars);

  const padding = 6;
  const usableWidth = width - padding * 2;
  const spacing = usableWidth / bars;
  const barWidth = Math.max(1.5, spacing * 0.36);

  const gradient = ctx.createLinearGradient(
    0,
    centerY - height * 0.42,
    0,
    centerY + height * 0.42
  );

  gradient.addColorStop(0, `${spatial ? "#22d3ee" : secondaryColor}55`);
  gradient.addColorStop(0.5, spatial ? "#22d3ee" : color);
  gradient.addColorStop(1, `${color}40`);

  ctx.fillStyle = gradient;
  ctx.shadowBlur = 14;
  ctx.shadowColor = spatial ? "#22d3ee" : color;

  for (let i = 0; i < bars; i++) {
    const value = values[i] ?? 0;
    const energy = Math.pow(value, 0.76);
    const maxHeight = height * 0.34;
    const barHeight = Math.max(1.6, energy * maxHeight);
    const x = padding + i * spacing + (spacing - barWidth) / 2;
    const radius = barWidth / 2;

    ctx.beginPath();
    ctx.roundRect(x, centerY - barHeight, barWidth, barHeight, radius);
    ctx.fill();

    ctx.globalAlpha = 0.44;
    ctx.beginPath();
    ctx.roundRect(x, centerY, barWidth, barHeight * 0.68, radius);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  // Central laser horizon
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = spatial ? "#22d3ee" : color;
  ctx.fillRect(padding, centerY - 0.5, usableWidth, 1);

  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
}
