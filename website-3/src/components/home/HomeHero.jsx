"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Play, ChevronLeft, ChevronRight } from "lucide-react";
import { siteData, clientNotes, partners } from "@/data/siteData";

export default function HomeHero() {
  const [note, setNote] = useState(0);
  const change = (step) => setNote((note + step + clientNotes.length) % clientNotes.length);
  return <section className="relative min-h-[700px] overflow-hidden bg-[#24211d] md:min-h-[calc(100vh-76px)]">
    <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage:`url('${siteData.heroImage}')`}}/>
    <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/10"/>
    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20"/>
    <div className="container-main relative flex min-h-[700px] items-center pb-56 pt-20 md:min-h-[calc(100vh-76px)]">
      <div className="max-w-[510px]">
        <p className="eyebrow mb-5">Dubai · India | Architectural Visualization</p>
        <h1 className="text-4xl font-bold uppercase leading-[1.12] tracking-tight md:text-[48px]">Photorealistic 3D Visualization for Architecture & Interior Design</h1>
        <p className="mt-5 max-w-[440px] text-[15px] leading-6 text-white/80">Translating concept drawings into award-winning visual experiences.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/works" className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#171717] hover:bg-[#e9e4dc]">View Selected Works <ArrowRight size={16}/></Link>
          <a href="#reel" className="inline-flex items-center gap-2 rounded-lg border border-white/45 bg-white/10 px-5 py-3 text-sm font-medium text-white hover:bg-white/20">Play Showreel <Play size={14}/></a>
        </div>
      </div>
      <a id="reel" href="/contact" aria-label="Ask for showreel" className="absolute left-1/2 top-[46%] hidden -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 md:flex">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-[#171717] shadow-xl"><Play size={25} fill="currentColor"/></span><span className="text-[11px] font-semibold">WATCH REEL</span>
      </a>
      <div className="absolute bottom-28 left-0 hidden max-w-[390px] rounded-xl border border-white/20 bg-black/35 p-5 shadow-2xl backdrop-blur-md md:block">
        <p className="text-sm leading-6">“{clientNotes[note].quote}”</p>
        <p className="mt-4 text-xs font-semibold">— {clientNotes[note].name}</p><p className="mt-1 text-[10px] text-white/65">{clientNotes[note].role}</p>
        <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3"><div className="flex gap-2"><button onClick={() => change(-1)} aria-label="Previous client note" className="rounded border border-white/20 p-1.5"><ChevronLeft size={14}/></button><span className="self-center text-[10px] text-white/70">0{note+1} / 0{clientNotes.length}</span><button onClick={() => change(1)} aria-label="Next client note" className="rounded border border-white/20 p-1.5"><ChevronRight size={14}/></button></div><Link href="/contact" className="text-[10px] font-semibold text-[#ff7959]">View Client Notes →</Link></div>
      </div>
      <div className="absolute bottom-5 left-0 right-0 rounded-xl border border-white/20 bg-black/35 p-4 backdrop-blur-md md:bottom-5 md:left-auto md:w-[70%]">
        <p className="mb-3 text-[10px] font-semibold tracking-widest text-white/65">TRUSTED BY LEADING DESIGN STUDIOS</p>
        <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] font-bold tracking-wide text-white/80">{partners.map(p => <span key={p}>{p}</span>)}</div>
      </div>
    </div>
  </section>;
}
