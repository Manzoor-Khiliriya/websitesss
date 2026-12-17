"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { projects } from "@/data/siteData";
import PageIntro from "@/components/common/PageIntro";
import BottomCTA from "@/components/common/BottomCTA";

const filters = ["All Projects", "Residential Villas", "Apartments", "Commercial & Retail"];
export default function WorksPage() {
  const [filter, setFilter] = useState(filters[0]);
  const visible = useMemo(() => filter === filters[0] ? projects : projects.filter(p => p.category === filter), [filter]);
  return <>
    <section className="container-main page-section">
      <PageIntro eyebrow="OUR PORTFOLIO" title="Works" description="Completed interior design & execution across Kerala & India." centered/>
      <div className="mt-8 flex flex-wrap justify-center gap-2">{filters.map(f => <button key={f} onClick={() => setFilter(f)} className={`rounded-lg border px-4 py-2 text-xs font-medium transition ${filter === f ? "border-[#ed4e24] bg-[#ed4e24] text-white" : "border-[#ded8ce] bg-white text-[#35322e] hover:border-[#ed4e24]"}`}>{f}</button>)}</div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{visible.map(p => <article key={p.title} className="overflow-hidden rounded-xl border border-[#e5dfd6] bg-white shadow-sm"><div className="relative aspect-[16/9]"><Image src={p.image} alt={p.title} fill unoptimized className="object-cover"/></div><div className="p-4"><h2 className="text-[15px] font-semibold">{p.title}</h2><p className="mt-1 text-xs text-[#77736e]">{p.type}</p></div></article>)}</div>
    </section>
    <BottomCTA/>
  </>;
}
