"use client";

import MoonwaveShell from "@/app/components/layout/MoonwaveShell";
import NowPlayingExact from "@/app/components/now-playing/NowPlayingExact";

export default function NowPlayingPage() {
  return (
    <MoonwaveShell
      activePage="Now Playing"
      contentClassName="px-0 pb-[150px] pt-0"
    >
      <NowPlayingExact />
    </MoonwaveShell>
  );
}
