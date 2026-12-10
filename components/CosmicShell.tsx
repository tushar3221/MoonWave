"use client";

import Sidebar from "@/app/components/layout/Sidebar";
import NavigationViewHost from "@/app/components/NavigationViewHost";
import NavigationBoundary from "@/app/components/NavigationBoundary";
import { useMoonWaveNavigation } from "@/app/context/NavigationContext";

export default function CosmicShell() {
  const { current } = useMoonWaveNavigation();

  if (current.view === "now-playing") {
    return (
      <NavigationBoundary>
        <NavigationViewHost />
      </NavigationBoundary>
    );
  }

  return (
    <NavigationBoundary>
      <div className="flex min-h-dvh w-full bg-[#040310] text-[#f5f2ff]">
        <Sidebar />
        <div className="min-w-0 flex-1 overflow-x-clip">
          <NavigationViewHost />
        </div>
      </div>
    </NavigationBoundary>
  );
}
