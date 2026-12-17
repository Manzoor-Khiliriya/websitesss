"use client";
import { useMemo, useState } from "react";
import { SlidersHorizontal, Play } from "lucide-react";
import { projects } from "@/data/siteData";
import PageIntro from "@/components/common/PageIntro";

const filters = ["All", "Interior Visualization", "Exterior & Architecture", "3D Walkthrough & Animation", "Concept & Mood Visuals"];
export default function WorksPage() {
  const [filter,setFilter]=useState("All");
  const [showFilters,setShowFilters]=useState(false);
  const visible=useMemo(()=>filter==="All"?projects:projects.filter(p=>p.category===filter),[filter]);
  return <section className="container-main page-section">
    <div className="flex items-end justify-between gap-4"><PageIntro eyebrow="OUR PORTFOLIO" title="Selected Works" description="Architectural and interior visualization projects across Dubai, India, and beyond."/><button onClick={()=>setShowFilters(!showFilters)} className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm text-[#d5d1cb] hover:border-[#e65332]"><SlidersHorizontal size={16}/> Filter</button></div>
    {showFilters&&<div className="mt-6 flex flex-wrap gap-2">{filters.map(f=><button key={f} onClick={()=>setFilter(f)} className={`rounded-full border px-4 py-2 text-xs ${filter===f?"border-[#e65332] bg-[#e65332] text-white":"border-white/15 text-[#aaa6a0] hover:border-[#e65332]"}`}>{f}</button>)}</div>}
    <div className="mt-8 grid auto-rows-[220px] grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">{visible.map((p,i)=><article key={p.title} className={`group relative overflow-hidden bg-[#222] ${i%5===2?"row-span-2":""}`}><img src={p.image} alt={p.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-90"/>{p.video&&<span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#e65332] text-white shadow-lg"><Play size={17} fill="currentColor"/></span>}<div className="absolute bottom-4 left-4"><p className="text-[10px] uppercase tracking-widest text-[#f07858]">{String(i+1).padStart(2,"0")} / {p.category}</p><h2 className="mt-1 text-sm font-semibold">{p.title}</h2><p className="mt-1 text-[11px] text-white/65">{p.location}</p></div></article>)}</div>
  </section>;
}
