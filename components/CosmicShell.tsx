"use client";

import "@/app/home-reference.css";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import UniversalHeader from "@/app/components/layout/UniversalHeader";
import Sidebar from "@/app/components/layout/Sidebar";
import NavigationViewHost from "@/app/components/NavigationViewHost";
import NavigationBoundary from "@/app/components/NavigationBoundary";
import { useMoonWaveNavigation } from "@/app/context/NavigationContext";

export default function CosmicShell() {
  const { current } = useMoonWaveNavigation();

  const hasUniversalHeader = [
    "home", "explore", "becalive", "experiences",
    "sonic-journey", "library", "playlists",
    "album", "artist", "our-message", "about"
  ].includes(current.view);

  if (current.view === "now-playing") {
    return (
      <NavigationBoundary>
        <NavigationViewHost />
      </NavigationBoundary>
    );
  }

  return (
    <NavigationBoundary>
      <div className="relative isolate flex h-dvh min-h-0 w-full overflow-hidden bg-[#04030f] text-[#f5f2ff]">
        <ResponsiveNavigation />
        <div className="mw-persistent-main relative h-full min-h-0 min-w-0 flex-1">
          {hasUniversalHeader && (
            <div className="mw-persistent-header">
              <UniversalHeader />
            </div>
          )}
          <div className="mw-persistent-scroll h-full min-h-0 min-w-0 overflow-x-clip overflow-y-auto overscroll-y-contain pb-[calc(var(--mw-player-clearance)+24px)]">
            <NavigationViewHost />
          </div>
        </div>
      </div>
    </NavigationBoundary>
  );
}


function ResponsiveNavigation() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="hidden h-dvh shrink-0 lg:block">
        <Sidebar />
      </div>

      <div className="relative shrink-0 lg:hidden">
        <button
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="moonwave-mobile-navigation"
          onClick={() => setOpen(!open)}
          className="fixed left-3 top-3 z-[85] flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/25 bg-[#100b24] text-white shadow-lg"
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>

        {open && (
          <div
            className="fixed inset-0 z-[80]"
            onKeyDown={(event) => {
              if (event.key === "Escape") setOpen(false);
            }}
          >
            <button
              type="button"
              aria-label="Dismiss navigation"
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            <div
              id="moonwave-mobile-navigation"
              className="absolute inset-y-0 left-0 pt-16 bg-[#050412]"
              onClick={(event) => {
                if (
                  event.target instanceof Element &&
                  event.target.closest("a")
                ) {
                  setOpen(false);
                }
              }}
            >
              <Sidebar />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
