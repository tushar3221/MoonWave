"use client";

import Link from "next/link";

export default function MoonWaveSubPage() {
  const modes = [
    { num: "01", name: "Original", slug: "original", sub: "The Essence" },
    { num: "02", name: "Spatial 8D", slug: "spatial-8d", sub: "Immersive Sound" },
    { num: "03", name: "Instrumental", slug: "instrumental", sub: "Pure Harmony" },
    { num: "04", name: "Live", slug: "live", sub: "On Stage" },
    { num: "05", name: "Remix", slug: "remix", sub: "Reimagined" },
    { num: "06", name: "Vocal", slug: "vocal", sub: "Pure Voice" },
    { num: "07", name: "Atmospheric", slug: "atmospheric", sub: "Ambient World" },
    { num: "08", name: "MoonWave Signature", slug: "moonwave-signature", sub: "The Ultimate" }
  ];

  return (
    <main className="min-h-screen bg-[#05040c] text-[#f6f4ff] px-6 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-violet-400/20 pb-5">
          <div>
            <p className="text-xs tracking-[0.28em] text-violet-300/80 uppercase">MOONWAVE — MUSIC BEYOND MUSIC</p>
            <h1 className="mt-1 text-3xl font-bold tracking-wide text-white">Experience Mode</h1>
            <p className="mt-1 text-sm text-violet-200/75">BECALIVE Experience Mode</p>
          </div>
          <nav className="flex flex-wrap gap-2 text-xs">
            <Link href="/" className="rounded-full border-violet-400/35 bg-violet-600/25 px-4 py-2 text-white hover:bg-violet-500/40">Home</Link>
            <Link href="/explore" className="rounded-full border-violet-400/25 bg-white/5 px-4 py-2 text-violet-100 hover:bg-violet-500/20">Explore</Link>
            <Link href="/becalive" className="rounded-full border-violet-400/25 bg-white/5 px-4 py-2 text-violet-100 hover:bg-violet-500/20">BECALIVE</Link>
            <Link href="/experiences" className="rounded-full border-violet-400/25 bg-white/5 px-4 py-2 text-violet-100 hover:bg-violet-500/20">Experiences</Link>
            <Link href="/now-playing" className="rounded-full border-violet-400/25 bg-white/5 px-4 py-2 text-violet-100 hover:bg-violet-500/20">Now Playing</Link>
            <Link href="/our-message" className="rounded-full border-violet-400/25 bg-white/5 px-4 py-2 text-violet-100 hover:bg-violet-500/20">Our Message</Link>
            <Link href="/about" className="rounded-full border-violet-400/25 bg-white/5 px-4 py-2 text-violet-100 hover:bg-violet-500/20">About</Link>
          </nav>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {modes.map((m) => (
            <Link
              key={m.slug}
              href={`/experience/${m.slug}`}
              className="rounded-2xl border-violet-400/25 bg-[#100c22]/85 p-4 transition hover:-translate-y-0.5 hover:border-violet-300/60"
            >
              <div className="text-xs font-semibold text-violet-300">{m.num}</div>
              <div className="mt-2 text-base font-bold text-white">{m.name}</div>
              <div className="mt-0.5 text-xs text-violet-200/70">{m.sub}</div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
