"use client";

import { AudioLines, Disc3, FileText, Sparkles } from "lucide-react";

const tabs = [
  { label: "Tracks", href: "#album-tracks", icon: AudioLines },
  { label: "Credits", href: "#album-credits", icon: Disc3 },
  { label: "Lyrics", href: "#album-lyrics", icon: FileText },
  { label: "More Like This", href: "#album-related", icon: Sparkles },
];

export default function AlbumTabs() {
  return (
    <nav
      aria-label="Album sections"
      className="flex w-fit max-w-full flex-wrap items-center gap-1 rounded-full border border-violet-300/20 bg-[#0c0917]/90 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,.3)] backdrop-blur-xl"
    >
      {tabs.map(({ label, href, icon: Icon }, index) => (
        <a
          key={label}
          href={href}
          className={`flex h-10 items-center gap-2 rounded-full px-4 text-xs font-semibold transition ${
            index === 0
              ? "border border-fuchsia-300/40 bg-gradient-to-r from-violet-600/80 to-fuchsia-600/80 text-white shadow-[0_0_20px_rgba(168,85,247,.28)]"
              : "text-white/55 hover:bg-white/[0.07] hover:text-white"
          }`}
        >
          <Icon size={15} />
          <span>{label}</span>
          {index === 0 && (
            <span className="rounded-full bg-white/15 px-1.5 py-0.5 text-[9px]">
              2
            </span>
          )}
        </a>
      ))}
    </nav>
  );
}
