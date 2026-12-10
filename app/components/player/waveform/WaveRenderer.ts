import { getSmoothFrequencyData } from "./AudioMath";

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
}: DrawWaveOptions) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;

  ctx.clearRect(0, 0, width, height);

  if (width <= 0 || height <= 0) {
    return;
  }

  if (!analyser || !dataArray || !playing) {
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

  analyser.getByteFrequencyData(dataArray);

  const bars = 44;
  const centerY = height / 2 + 2;

  const values = getSmoothFrequencyData(dataArray, bars);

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
