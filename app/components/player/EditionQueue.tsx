"use client";
import { usePlayer } from "@/app/context/AudioProvider";
import { BECALIVE_AUDIO_EXPERIENCES } from "@/app/player/becaliveAudioExperiences";
import { getBecalivePlayerIdentity } from "@/app/player/becalivePlayerIdentity";
import Image from "next/image";
import { useState } from "react";
import { ListPlus, Play, X, ChevronUp, ChevronDown } from "lucide-react";
import type { Song } from "@/app/types/song";
import type { BecalvePlaybackId } from "@/app/player/sonicEngine";
export function QueueAdd({song, edition = "master"}: {song?: Song | null; edition?: BecalvePlaybackId}) {
  const {enqueueEdition} = usePlayer();
  const [added,setAdded] = useState(false);
  return <button type="button" disabled={!song} title="Add to queue" aria-label="Add to queue" className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2 py-1 text-xs text-amber-100" onClick={e=>{e.stopPropagation(); if(song){enqueueEdition(song,edition);setAdded(true);}}}><ListPlus size={15}/>{added ? "Add again" : "Queue"}</button>;
}
export default function EditionQueue() {
 const {songs, currentSong, becaliveExperience, editionQueue, enqueueEdition, clearEditions, moveEdition, removeEdition, playQueuedEdition} = usePlayer();
 const song = songs.find(s=>s.id === "becalive");
 return <section className="space-y-3 text-sm text-white" aria-label="Playback queue">
 <div className="flex items-center justify-between"><strong>Up next · {editionQueue.length}</strong><button type="button" onClick={clearEditions} className="text-xs text-amber-200">Clear queue</button></div>
 <p className="text-xs text-white/60">Now playing: {currentSong.title} · {becaliveExperience.label}</p>
 {editionQueue.length === 0 && <p className="text-white/60">Your queue is empty. Choose an experience below.</p>}
 {editionQueue.map((item,i)=>{const visual=getBecalivePlayerIdentity(item.edition);return <div key={item.key} className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/25 p-2"><Image src={item.song.id === "becalive" ? visual.image : item.song.image} alt="" width={36} height={36} unoptimized/><div className="min-w-0 flex-1"><strong className="block truncate">{item.song.title}</strong><small className="text-white/60">{visual.label}</small></div><button type="button" aria-label="Play queued item" onClick={()=>playQueuedEdition(item.key)}><Play size={16}/></button><button type="button" aria-label="Move up" disabled={i===0} onClick={()=>moveEdition(item.key,-1)}><ChevronUp size={16}/></button><button type="button" aria-label="Move down" disabled={i===editionQueue.length-1} onClick={()=>moveEdition(item.key,1)}><ChevronDown size={16}/></button><button type="button" aria-label="Remove queued item" onClick={()=>removeEdition(item.key)}><X size={16}/></button></div>})}
 <h3 className="font-semibold text-amber-100">Add an experience</h3>
 {song && [{id:"master" as const,label:"Original Master"},...BECALIVE_AUDIO_EXPERIENCES.filter(e=>e.status==="ready")].map(e=><div key={e.id} className="flex items-center gap-2 border-b border-white/10 py-2"><span className="flex-1">{e.label}</span><button type="button" className="text-xs text-amber-200" onClick={()=>enqueueEdition(song,e.id,true)}>Play next</button><QueueAdd song={song} edition={e.id}/></div>)}
 </section>;
}
