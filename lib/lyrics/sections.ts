const BECALIVE_SECTION_STARTS: Record<number, string> = {
  0: "INTRO",
  11: "VERSE 1",
  24: "CHORUS 1",
  29: "VERSE 2",
  40: "BRIDGE",
  55: "FINAL CHORUS & CLIMAX",
  77: "OUTRO",
};

export function getLyricSectionLabel(
  songId: string | undefined,
  index: number
): string {
  if (songId?.toLowerCase() === "becalive") {
    return BECALIVE_SECTION_STARTS[index] ?? "";
  }

  return index === 0 ? "LYRICS" : "";
}
