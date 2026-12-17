import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageIntro from "@/components/common/PageIntro";
import BottomCTA from "@/components/common/BottomCTA";

export default function StudioPage() {
  return <>
    <section className="container-main page-section">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
        <div><p className="eyebrow mb-5">ABOUT THE STUDIO</p><h1 className="text-5xl font-bold uppercase tracking-tight md:text-6xl">Studio</h1><h2 className="mt-4 text-xl font-semibold leading-7">Crafting photorealistic architectural visuals across Dubai and India.</h2><p className="mt-6 text-[15px] leading-7 text-[#aaa6a0]">We partner with leading architectural practices and interior design firms across Dubai, UAE, and India to translate raw blueprints and concept drawings into evocative, photorealistic 3D visual experiences.</p><p className="mt-4 text-[15px] leading-7 text-[#aaa6a0]">From luxury high-rise towers to bespoke hospitality and residential interiors, our team brings meticulous attention to light, material realism, and atmospheric mood.</p><div className="mt-7 border-l-2 border-[#e65332] pl-4 text-sm text-[#aaa6a0]">A brand by Spaces & Dimension — <a href="https://spacesanddimension.com" target="_blank" rel="noreferrer" className="text-[#ed7658]">spacesanddimension.com</a></div></div>
        <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85" alt="3D visualization studio workspace" className="aspect-[4/3] w-full rounded-xl border border-white/10 object-cover"/>
      </div>
    </section>
    <section className="border-y border-white/10 bg-[#191919] py-10"><div className="container-main grid gap-6 text-center md:grid-cols-3"><div><p className="text-2xl font-bold">12+ Partner Studios</p><p className="mt-2 text-xs text-[#aaa6a0]">Trusted across UAE & India</p></div><div className="border-y border-white/10 py-5 md:border-x md:border-y-0 md:py-0"><p className="text-2xl font-bold">Dubai · India</p><p className="mt-2 text-xs text-[#aaa6a0]">Global Visualization Delivery</p></div><div><p className="text-2xl font-bold">Fast Turnaround</p><p className="mt-2 text-xs text-[#aaa6a0]">Precision & Reliability</p></div></div></section>
    <BottomCTA title="LET'S BUILD SOMETHING REMARKABLE" text="Partner with our team for your next visualization project."/>
  </>;
}
