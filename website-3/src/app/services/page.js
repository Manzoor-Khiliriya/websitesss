import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { services } from "@/data/siteData";
import PageIntro from "@/components/common/PageIntro";
import BottomCTA from "@/components/common/BottomCTA";

export default function ServicesPage() {
  return <>
    <section className="container-main page-section">
      <PageIntro eyebrow="OUR CAPABILITIES" title="Services" description="3D architectural and interior visualization support for design studios and developers worldwide." centered/>
      <div className="mt-12 grid gap-5 md:grid-cols-2">{services.map(s=><article key={s.no} className="dark-card flex min-h-[195px] items-center justify-between gap-4 rounded-xl p-5 transition hover:border-[#9d4d39]"><div className="max-w-[68%]"><p className="text-xl font-bold text-[#e65332]">{s.no}</p><h2 className="mt-2 text-[16px] font-semibold">{s.title}</h2><p className="mt-3 text-[13px] leading-5 text-[#aaa6a0]">{s.description}</p><Link href="/contact" className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[#ed7658]">Request Scope <ArrowRight size={14}/></Link></div><div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-lg"><img src={s.image} alt={s.title} className="h-full w-full object-cover"/>{s.video&&<span className="absolute inset-0 flex items-center justify-center bg-black/20"><Play fill="white" size={24}/></span>}</div></article>)}</div>
    </section>
    <BottomCTA/>
  </>;
}
