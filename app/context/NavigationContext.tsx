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

const NavigationContext =
  createContext<NavigationContextValue | null>(null);

function resolvePath(path: string): NavigationState {
  const cleanPath = path.split("?")[0].replace(/\/+$/, "") || "/";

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

  if (staticRoutes[cleanPath]) {
    return { view: staticRoutes[cleanPath] };
  }

  const playlistMatch = cleanPath.match(/^\/playlists\/([^/]+)$/);
  if (playlistMatch) {
    return {
      view: "playlist-detail",
      params: { id: decodeURIComponent(playlistMatch[1]) },
    };
  }

  const experienceMatch = cleanPath.match(/^\/experience\/([^/]+)$/);
  if (experienceMatch) {
    return {
      view: "experience",
      params: { mode: decodeURIComponent(experienceMatch[1]) },
    };
  }

  return { view: "home" };
}

function readInitialState(): NavigationState {
  if (typeof window === "undefined") return { view: "home" };

  const state = window.history.state?.moonWaveNavigation as
    | NavigationState
    | undefined;

  const initial = state ?? resolvePath(window.location.pathname);

  window.history.replaceState(
    { ...window.history.state, moonWaveNavigation: initial },
    "",
    "/"
  );

  return initial;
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
    // Synchronize browser history after hydration to avoid server/client mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrent(readInitialState());

    const handlePopState = (event: PopStateEvent) => {
      const state = event.state?.moonWaveNavigation as
        | NavigationState
        | undefined;

      setCurrent(state ?? { view: "home" });
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = useCallback((path: string) => {
    const next = resolvePath(path);

    window.history.pushState(
      { ...window.history.state, moonWaveNavigation: next },
      "",
      "/"
    );

    setCurrent(next);
  }, []);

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
