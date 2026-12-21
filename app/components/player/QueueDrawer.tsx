"use client";
import EditionQueue from "./EditionQueue";
export default function QueueDrawer({open,onClose}:{open:boolean;onClose:()=>void}) {
 if(!open)return null;
 return <div className="fixed inset-0 z-[200] bg-black/60" onClick={onClose}><aside role="dialog" aria-modal="true" aria-label="Queue" className="absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto bg-[#100c1d] p-5 text-white" onClick={e=>e.stopPropagation()}><div className="mb-5 flex justify-between"><h2 className="text-xl font-semibold">Play Queue</h2><button type="button" onClick={onClose}>Close</button></div><EditionQueue/></aside></div>;
}
