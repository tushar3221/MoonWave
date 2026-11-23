"use client";

import Link from "next/link";
import { Activity, AudioLines, Compass, Grid2X2, Headphones, Sparkles, Star, Sun } from "lucide-react";

const features = [
  {title:"AI DJ",sub:"Personalized by AI",icon:AudioLines,href:"/explore",tone:"from-violet-500/35 to-fuchsia-500/10"},
  {title:"Spatial Audio",sub:"Immersive 360°",icon:Headphones,href:"/now-playing",tone:"from-cyan-500/30 to-blue-500/10"},
  {title:"Mood",sub:"Match your vibe",icon:Sun,href:"/explore",tone:"from-amber-400/30 to-orange-500/10"},
  {title:"Genres",sub:"Explore worlds",icon:Grid2X2,href:"/explore",tone:"from-fuchsia-500/30 to-violet-500/10"},
  {title:"Activities",sub:"Focus · Workout · Travel",icon:Activity,href:"/explore",tone:"from-emerald-500/25 to-cyan-500/10"},
  {title:"New Releases",sub:"Fresh discoveries",icon:Star,href:"/explore",tone:"from-pink-500/30 to-rose-500/10"},
];

export default function DailyMix() {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-[22px]">Explore your sound</h2>
          <p className="mt-1 text-xs text-white/40">A new dimension of listening</p>
        </div>
        <Compass size={19} className="text-violet-300/70"/>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {features.map(({title,sub,icon:Icon,href,tone})=>(
          <Link key={title} href={href} className={`group flex min-h-[70px] min-w-0 items-center gap-2 rounded-[19px] border border-white/[.07] bg-gradient-to-br ${tone} px-3 py-3 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-fuchsia-300/30 hover:shadow-[0_12px_35px_rgba(139,92,246,.16)]`}>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-black/35 text-white shadow-[0_0_22px_rgba(168,85,247,.2)] transition group-hover:scale-105"><Icon size={20}/></span>
            <span className="min-w-0 flex-1"><b className="block whitespace-normal text-[11px] font-bold leading-tight text-white">{title}</b><small className="mt-1 block whitespace-normal text-[9px] leading-tight text-white/60">{sub}</small></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
