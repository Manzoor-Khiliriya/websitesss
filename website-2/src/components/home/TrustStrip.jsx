"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
const names = ["Al Mansoori", "Nexus", "Dubai Arch", "Vertex", "Dune", "+6 more"];
const quotes = [
  { text: "Consistent quality, exceptional craftsmanship, and seamless turnkey execution on our villa.", by: "Rajesh Kumar, Kozhikode" },
  { text: "The team understood our lifestyle and translated it into every corner of our home.", by: "Private Client, Kerala" },
];
export default function TrustStrip() {
  const [index, setIndex] = useState(0);
  const move = (step) => setIndex((index + step + quotes.length) % quotes.length);
  return (
    <div className="container-main relative z-10 -mt-20 pb-6">
      <div className="grid gap-3 lg:grid-cols-[1.35fr_.85fr]">
        <div className="rounded-xl border border-white/70 bg-white/90 p-4 shadow-lg backdrop-blur md:p-5">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-wide text-[#77736e]">Trusted by 12+ clients & studios</p>
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm font-bold text-[#625e58]">
            {names.map((name, i) => <span key={name} className="grayscale">{i < 5 ? <span className="mr-1 text-[#9a968f]">◇</span> : ""}{name}</span>)}
          </div>
        </div>
        <div className="rounded-xl border border-white/70 bg-white/90 p-4 shadow-lg backdrop-blur md:p-5">
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm leading-5">“{quotes[index].text}”</p>
            <div className="flex shrink-0 gap-1">
              <button onClick={() => move(-1)} className="rounded-full border p-1.5 hover:bg-[#f3eee8]" aria-label="Previous review"><ChevronLeft size={15}/></button>
              <button onClick={() => move(1)} className="rounded-full border p-1.5 hover:bg-[#f3eee8]" aria-label="Next review"><ChevronRight size={15}/></button>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between gap-2 text-[11px] text-[#77736e]">
            <span>— {quotes[index].by}</span>
            <a href="/reviews" className="font-semibold text-[#d94c28]">View All Reviews →</a>
          </div>
        </div>
      </div>
    </div>
  );
}
