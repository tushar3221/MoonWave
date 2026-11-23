import { getSmoothFrequencyData } from "./AudioMath";

export interface DrawWaveOptions {
  ctx: CanvasRenderingContext2D;
  canvas: HTMLCanvasElement;
  analyser: AnalyserNode | null;
  dataArray: Uint8Array | null;
  color: string;
  playing: boolean;
}

export function drawWave({
  ctx,
  canvas,
  analyser,
  dataArray,
  color,
  playing,
}: DrawWaveOptions) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;

  ctx.clearRect(0, 0, width, height);

  if (
    !analyser ||
    !dataArray ||
    width <= 0 ||
    height <= 0
  ) {
    return;
  }

  analyser.getByteFrequencyData(dataArray);

  const bars = 48;
  const centerY = height / 2;

  const values = getSmoothFrequencyData(
    dataArray,
    bars
  );

  const padding = 6;
  const usableWidth = width - padding * 2;
  const spacing = usableWidth / bars;
  const barWidth = Math.max(
    1.5,
    spacing * 0.38
  );

  /*
   * Create a vertical theme gradient.
   */
  const gradient = ctx.createLinearGradient(
    0,
    centerY - height * 0.42,
    0,
    centerY + height * 0.42
  );

  gradient.addColorStop(
    0,
    `${color}35`
  );

  gradient.addColorStop(
    0.5,
    color
  );

  gradient.addColorStop(
    1,
    `${color}35`
  );

  ctx.fillStyle = gradient;

  /*
   * Controlled glow.
   */
  ctx.shadowBlur = playing ? 12 : 3;
  ctx.shadowColor = color;

  for (let i = 0; i < bars; i++) {
    const value = values[i] ?? 0;

    const energy = playing
      ? Math.pow(value, 0.78)
      : Math.pow(value, 0.95);

    const maxHeight = playing
      ? height * 0.36
      : height * 0.18;

    const barHeight = Math.max(
      1.5,
      energy * maxHeight
    );

    const x =
      padding +
      i * spacing +
      (spacing - barWidth) / 2;

    const radius = barWidth / 2;

    /*
     * Upper half.
     */
    ctx.beginPath();

    ctx.roundRect(
      x,
      centerY - barHeight,
      barWidth,
      barHeight,
      radius
    );

    ctx.fill();

    /*
     * Lower reflection.
     * Slightly shorter than the upper field.
     */
    ctx.globalAlpha = 0.42;

    ctx.beginPath();

    ctx.roundRect(
      x,
      centerY,
      barWidth,
      barHeight * 0.72,
      radius
    );

    ctx.fill();

    ctx.globalAlpha = 1;
  }

  /*
   * Central energy line.
   */
  ctx.globalAlpha = playing ? 0.18 : 0.08;
  ctx.fillStyle = color;

  ctx.fillRect(
    padding,
    centerY - 0.5,
    usableWidth,
    1
  );

  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
}
