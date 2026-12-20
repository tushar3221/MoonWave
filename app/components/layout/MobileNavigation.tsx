"use client";

import { useEffect, useRef, useState } from "react";
import {
  Album, AudioWaveform, Compass, Heart, Home, Info, Library, ListMusic,
  Mic2, Orbit, PlayCircle, Search, Sparkles, Waves, X,
} from "lucide-react";
import AccountAccess from "@/app/components/auth/AccountAccess";
import { useMoonWaveNavigation, type MoonWaveView } from "@/app/context/NavigationContext";
import { useSearchContext } from "@/app/components/search/SearchProvider";

const destinations = [
  { label: "Home", path: "/", view: "home", icon: Home },
  { label: "Explore", path: "/explore", view: "explore", icon: Compass },
  { label: "BECALIVE", path: "/becalive", view: "becalive", icon: Sparkles },
  { label: "Experiences", path: "/experiences", view: "experiences", icon: Orbit },
  { label: "Sonic Journey", path: "/sonic-journey", view: "sonic-journey", icon: AudioWaveform },
  { label: "Sonic Chapters", path: "/sonic-chapters", view: "sonic-chapters", icon: Waves },
  { label: "Library", path: "/library", view: "library", icon: Library },
  { label: "Playlists", path: "/playlists", view: "playlists", icon: ListMusic },
  { label: "Albums", path: "/album", view: "album", icon: Album },
  { label: "Artists", path: "/artist", view: "artist", icon: Mic2 },
  { label: "Now Playing", path: "/now-playing", view: "now-playing", icon: PlayCircle },
  { label: "Our Message", path: "/our-message", view: "our-message", icon: Heart },
  { label: "About", path: "/about", view: "about", icon: Info },
] as const;

export default function MobileNavigation() {
  const { current, navigate } = useMoonWaveNavigation();
  const { openSearch } = useSearchContext();
  const [open, setOpen] = useState(false);
  const sheet = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  const activeView: MoonWaveView =
    current.view === "playlist-detail" ? "playlists" :
    current.view === "experience" ? "experiences" : current.view;

  useEffect(() => {
    const dialog = sheet.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1100px)");
    const closeOnDesktop = () => {
      if (desktop.matches) {
        sheet.current?.close();
        setOpen(false);
      }
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function closeUniverse() {
    sheet.current?.close();
    setOpen(false);
  }

  function go(path: string) {
    closeUniverse();
    navigate(path);
  }

  function isActive(view: MoonWaveView) {
    return activeView === view;
  }

  const universeActive = !["home", "explore", "library"].includes(activeView);

  return (
    <>
      <nav className="mw-mobile-navigation" aria-label="Mobile navigation">
        <button type="button" aria-current={isActive("home") ? "page" : undefined} onClick={() => go("/")}>
          <Home size={21} aria-hidden="true" /><span>Home</span>
        </button>
        <button type="button" aria-current={isActive("explore") ? "page" : undefined} onClick={() => go("/explore")}>
          <Compass size={21} aria-hidden="true" /><span>Explore</span>
        </button>
        <button type="button" className="mw-mobile-search-orb" onClick={openSearch} aria-label="Search MoonWave">
          <span className="mw-mobile-orb"><Search size={22} aria-hidden="true" /></span><span>Search</span>
        </button>
        <button type="button" aria-current={isActive("library") ? "page" : undefined} onClick={() => go("/library")}>
          <Library size={21} aria-hidden="true" /><span>Library</span>
        </button>
        <button ref={trigger} type="button" className={universeActive ? "mw-mobile-universe-active" : undefined}
          aria-expanded={open} aria-haspopup="dialog" aria-controls="mw-universe-dialog" onClick={() => setOpen(true)}>
          <Orbit size={22} aria-hidden="true" /><span>Universe</span>
        </button>
      </nav>

      <dialog
        ref={sheet}
        id="mw-universe-dialog"
        className="mw-universe-dialog"
        aria-labelledby="mw-universe-title"
        onClose={() => { setOpen(false); trigger.current?.focus(); }}
        onClick={(event) => { if (event.target === event.currentTarget) closeUniverse(); }}
      >
        <div className="mw-universe-surface">
          <header className="mw-universe-header">
            <div className="mw-universe-brand">
              <span className="mw-universe-logo" aria-hidden="true" />
              <div><h2 id="mw-universe-title">MoonWave</h2><p>Music beyond music</p></div>
            </div>
            <button type="button" onClick={closeUniverse} aria-label="Close universe"><X size={23} /></button>
          </header>

          <div className="mw-universe-content">
            <button className="mw-universe-hero" type="button" onClick={() => go("/becalive")}>
              <span><strong>BECALIVE</strong><small>A creation for humanity</small></span>
              <Sparkles size={24} aria-hidden="true" />
            </button>
            <div className="mw-universe-grid">
              {destinations.filter(({ view }) => view !== "becalive").map(({ label, path, view, icon: Icon }) => (
                <button key={path} type="button" onClick={() => go(path)} aria-current={isActive(view) ? "page" : undefined}>
                  <Icon size={24} aria-hidden="true" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
            <div className="mw-universe-account">{open && <AccountAccess />}</div>
          </div>
        </div>
      </dialog>
    </>
  );
}
