"use client";

import type { ReactNode } from "react";
import Header from "@/app/components/layout/Header";

type MoonwaveShellProps = {
  children: ReactNode;
  activePage?: string;
  contentClassName?: string;
  scrollId?: string;
};

export default function MoonwaveShell({
  children,
  contentClassName = "w-full max-w-none space-y-6 px-4 pb-40 pt-4 sm:px-6 lg:px-8 lg:pt-6",
  scrollId,
}: MoonwaveShellProps) {
  return (
    <div id={scrollId} className="mw-page-scroll min-h-dvh w-full">
      <div className="relative z-10 min-h-full">
        <Header />
        <div className={contentClassName}>{children}</div>
      </div>
    </div>
  );
}
