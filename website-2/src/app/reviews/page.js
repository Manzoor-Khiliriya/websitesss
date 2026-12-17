"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import { Star } from "lucide-react";
import { reviews } from "@/data/siteData";
import PageIntro from "@/components/common/PageIntro";

const filters = ["All Reviews", "Residential Villas", "Apartments", "Commercial & Retail"];
export default function ReviewsPage() {
  const [filter, setFilter] = useState(filters[0]);
  const visible = useMemo(() => filter === filters[0] ? reviews : reviews.filter(r => r.type === filter), [filter]);
  return <section className="container-main page-section">
    <PageIntro eyebrow="CLIENTS & REVIEWS" title="What Our Clients Say About Us" description="Thoughtful feedback from families, homeowners, and businesses across Kerala & India." centered/>
    <div className="mt-8 flex flex-wrap justify-center gap-2">{filters.map(f => <button key={f} onClick={() => setFilter(f)} className={`rounded-lg border px-4 py-2 text-xs font-medium ${filter === f ? "border-[#ed4e24] bg-[#ed4e24] text-white" : "border-[#ded8ce] bg-white hover:border-[#ed4e24]"}`}>{f}</button>)}</div>
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{visible.map((r, i) => <article key={r.name} className="rounded-xl border border-[#e5dfd6] bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3"><div className="relative h-14 w-14 overflow-hidden rounded-lg"><Image src={r.image} alt="" fill unoptimized className="object-cover"/></div><div><span className="rounded bg-[#f9e8df] px-2 py-1 text-[9px] font-bold text-[#b84b2c]">{r.tag}</span><div className="mt-2 flex gap-0.5 text-[#e65a2e]">{Array.from({length:5}).map((_,j)=><Star key={j} size={13} fill="currentColor"/>)}</div></div></div>
      <p className="mt-4 text-[13px] italic leading-5 text-[#292725]">“{r.quote}”</p>
      <p className="mt-4 text-sm font-bold">— {r.name}</p><p className="mt-1 text-[11px] text-[#77736e]">{r.place}</p>
    </article>)}</div>
  </section>;
}
