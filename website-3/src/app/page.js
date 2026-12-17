import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HomeHero from "@/components/home/HomeHero";
import BottomCTA from "@/components/common/BottomCTA";
import { services, projects } from "@/data/siteData";

export default function HomePage() {
  return <>
    <HomeHero/>
    <section className="container-main py-16 md:py-20">
      <div className="mb-8 flex items-end justify-between gap-4"><div><p className="eyebrow mb-2">SELECTED PORTFOLIO</p><h2 className="text-3xl font-bold uppercase">Featured Works</h2><p className="mt-2 text-sm text-[#aaa6a0]">A selection of architectural and interior visualization projects.</p></div><Link href="/works" className="text-sm font-semibold text-[#ef7658]">Explore All Works →</Link></div>
      <div className="grid gap-3 md:grid-cols-3">{projects.slice(0,3).map((p,i)=><Link href="/works" key={p.title} className={`group relative overflow-hidden bg-[#222] ${i===2?"md:row-span-2":""} ${i===0?"aspect-[4/3]":"aspect-[4/3]"}`}><img src={p.image} alt={p.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"/><div className="absolute bottom-4 left-4"><p className="text-[10px] uppercase tracking-widest text-[#f07858]">{p.category}</p><h3 className="mt-1 text-sm font-semibold">{p.title}</h3></div></Link>)}</div>
    </section>
    <section className="border-y border-white/10 bg-[#171717] py-16 md:py-20"><div className="container-main"><div className="mb-8 text-center"><p className="eyebrow mb-2">OUR CAPABILITIES</p><h2 className="text-3xl font-bold uppercase">Services</h2><p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#aaa6a0]">3D architectural and interior visualization support for design studios and developers worldwide.</p></div><div className="grid gap-4 md:grid-cols-2">{services.map(s=><article key={s.no} className="dark-card flex items-center justify-between gap-4 rounded-xl p-5"><div className="max-w-[70%]"><p className="text-lg font-bold text-[#e65332]">{s.no}</p><h3 className="mt-2 text-sm font-semibold">{s.title}</h3><p className="mt-2 text-xs leading-5 text-[#aaa6a0]">{s.description}</p><Link href="/services" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#ed7658]">Explore Service <ArrowRight size={13}/></Link></div><img src={s.image} alt={s.title} className="h-28 w-28 shrink-0 rounded-lg object-cover"/></article>)}</div></div></section>
    <section className="container-main py-16"><div className="grid items-center gap-8 md:grid-cols-2"><div><p className="eyebrow mb-3">ABOUT THE STUDIO</p><h2 className="text-3xl font-bold uppercase">Visualizing ideas. Bringing architecture to life.</h2><p className="mt-5 text-sm leading-7 text-[#aaa6a0]">We partner with architectural practices and interior design firms across Dubai, UAE, and India to translate raw blueprints and concept drawings into evocative, photorealistic 3D visual experiences.</p><Link href="/studio" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#ed7658]">Discover Our Studio <ArrowRight size={16}/></Link></div><img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85" alt="Visualization studio workspace" className="aspect-[4/3] w-full rounded-xl object-cover"/></div></section>
    <BottomCTA/>
  </>;
}
