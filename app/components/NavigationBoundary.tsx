"use client";

import type { MouseEvent, ReactNode } from "react";
import { useMoonWaveNavigation } from "@/app/context/NavigationContext";

export default function NavigationBoundary({ children }: { children: ReactNode }) {
  const { navigate } = useMoonWaveNavigation();

  function handleClick(event: MouseEvent<HTMLDivElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return;

    const anchor =
      event.target instanceof Element ? event.target.closest("a") : null;

    if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;

    const url = new URL(anchor.href, window.location.href);

    if (url.origin !== window.location.origin || url.pathname.startsWith("/api/")) return;

    event.preventDefault();
    navigate(url.pathname + url.search + url.hash);
  }

  return <div onClickCapture={handleClick}>{children}</div>;
}
