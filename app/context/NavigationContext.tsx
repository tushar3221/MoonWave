
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type MoonWaveView =
  | "home"
  | "explore"
  | "library"
  | "album"
  | "artist"
  | "playlists"
  | "playlist-detail"
  | "becalive"
  | "now-playing"
  | "our-message"
  | "about"
  | "experiences"
  | "sonic-journey"
  | "sonic-chapters"
  | "experience";

type NavigationState = {
  view: MoonWaveView;
  params?: Record<string, string>;
};

type NavigationContextValue = {
  current: NavigationState;
  navigate: (path: string) => void;
  back: () => void;
};

type MoonWaveHistoryState = {
  __moonwaveView?: NavigationState;
};

const NavigationContext =
  createContext<NavigationContextValue | null>(null);

function decodePathSegment(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function resolvePath(pathname: string): NavigationState {
  const cleanPath = pathname.replace(/\/+$/, "") || "/";

  if (cleanPath === "/") return { view: "home" };

  const staticRoutes: Record<string, MoonWaveView> = {
    "/explore": "explore",
    "/library": "library",
    "/album": "album",
    "/artist": "artist",
    "/playlists": "playlists",
    "/becalive": "becalive",
    "/now-playing": "now-playing",
    "/our-message": "our-message",
    "/about": "about",
    "/experiences": "experiences",
    "/sonic-journey": "sonic-journey",
    "/sonic-chapters": "sonic-chapters",
  };

  const staticView = staticRoutes[cleanPath];

  if (staticView) return { view: staticView };

  const playlistMatch = cleanPath.match(/^\/playlists\/([^/]+)$/);

  if (playlistMatch) {
    return {
      view: "playlist-detail",
      params: { id: decodePathSegment(playlistMatch[1]) },
    };
  }

  const experienceMatch = cleanPath.match(/^\/experience\/([^/]+)$/);

  if (experienceMatch) {
    return {
      view: "experience",
      params: { mode: decodePathSegment(experienceMatch[1]) },
    };
  }

  return { view: "home" };
}

export function NavigationProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [current, setCurrent] = useState<NavigationState>({
    view: "home",
  });

  useEffect(() => {
    window.history.replaceState(
      {
        ...(window.history.state ?? {}),
        __moonwaveView: { view: "home" },
      },
      "",
      "/"
    );

    function handlePopState(event: PopStateEvent) {
      const state = event.state as MoonWaveHistoryState | null;

      setCurrent(state?.__moonwaveView ?? { view: "home" });
    }

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const navigate = useCallback(
    (path: string) => {
      const url = new URL(path, window.location.origin);

      if (url.origin !== window.location.origin) return;

      const nextView = resolvePath(url.pathname);

      if (JSON.stringify(current) === JSON.stringify(nextView)) return;

      window.history.pushState(
        {
          ...(window.history.state ?? {}),
          __moonwaveView: nextView,
        },
        "",
        "/"
      );

      setCurrent(nextView);
    },
    [current]
  );

  const back = useCallback(() => {
    window.history.back();
  }, []);

  const value = useMemo(
    () => ({ current, navigate, back }),
    [current, navigate, back]
  );

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useMoonWaveNavigation() {
  const context = useContext(NavigationContext);

  if (!context) {
    throw new Error(
      "useMoonWaveNavigation must be used inside NavigationProvider."
    );
  }

  return context;
}
