import type { ReactNode } from "react";

import BottomPlayer from "@/app/components/player/BottomPlayer";
import Header from "@/app/components/layout/Header";
import Sidebar from "@/app/components/layout/Sidebar";

type MoonwaveShellProps = {
  children: ReactNode;
  activePage?: string;
  contentClassName?: string;
  scrollId?: string;
};

/**
 * Shared route frame: one sidebar width, one scrolling surface, one header
 * position, and enough clearance for the persistent bottom player.
 */
export default function MoonwaveShell({
  children,
  activePage,
  contentClassName = "space-y-8 px-4 pb-[340px] pt-5 sm:px-6 lg:px-8 lg:pt-8",
  scrollId,
}: MoonwaveShellProps) {
  return (
    <main className="mw-page-shell">
      <div className="flex h-full min-h-0 w-full">
        <aside className="mw-sidebar">
          <Sidebar activePage={activePage} />
        </aside>

        <div
          id={scrollId}
          className="mw-page-scroll"
        >
          <div className="relative z-10 min-h-full">
            <Header />
            <div className={contentClassName}>{children}</div>
          </div>
        </div>
      </div>

      <BottomPlayer />
    </main>
  );
}
