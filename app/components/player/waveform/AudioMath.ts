const smoothValues: number[] = new Array(64).fill(0);

export function getSmoothFrequencyData(
  data: Uint8Array,
  bars = 48
) {
  const values: number[] = [];

  if (!data.length || bars <= 0) {
    return values;
  }

  for (let i = 0; i < bars; i++) {
    /*
     * Use a logarithmic-ish sampling curve.
     * This keeps bass present without allowing it
     * to dominate the entire visual field.
     */
    const normalized = i / Math.max(1, bars - 1);

    const curved =
      Math.pow(normalized, 0.68);

    const index = Math.min(
      data.length - 1,
      Math.floor(curved * (data.length - 1))
    );

    const target = data[index] / 255;

    smoothValues[i] +=
      (target - smoothValues[i]) * 0.16;
  }

  /*
   * Find the strongest current point so the waveform
   * remains visually alive even when the track is quiet.
   */
  let peak = 0;

  for (let i = 0; i < bars; i++) {
    peak = Math.max(peak, smoothValues[i]);
  }

  const normalization = Math.max(peak, 0.28);

  for (let i = 0; i < bars; i++) {
    const normalized =
      smoothValues[i] / normalization;

    /*
     * Gentle compression keeps the waveform elegant
     * instead of creating huge spikes.
     */
    const shaped = Math.pow(
      Math.min(1, normalized),
      0.82
    );

    values.push(Math.min(1, shaped));
  }

  return values;
}
