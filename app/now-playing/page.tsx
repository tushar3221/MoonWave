"use client";

import NowPlayingExact from "@/app/components/now-playing/NowPlayingExact";

export default function NowPlayingPage() {
  return (
    <div data-mw-now-playing="true" className="min-h-dvh w-full max-w-full bg-[#04030e] text-white">
      <NowPlayingExact />
    </div>
  );
}
