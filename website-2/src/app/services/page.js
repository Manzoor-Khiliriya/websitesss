import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/siteData";
import PageIntro from "@/components/common/PageIntro";
import BottomCTA from "@/components/common/BottomCTA";

export default function ServicesPage() {
  return <>
    <section className="container-main page-section">
      <PageIntro eyebrow="OUR CAPABILITIES" title="Services" description="Comprehensive interior design and turnkey execution services across Kerala & India."/>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {services.map(s => <article key={s.no} className="flex min-h-[174px] items-center justify-between gap-4 rounded-xl border border-[#e5dfd6] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#ed4e24]">
          <div className="max-w-[72%]"><h2 className="text-[16px] font-semibold"><span className="text-[#d94c28]">{s.no} / </span>{s.title}</h2><p className="mt-3 text-[13px] leading-5 text-[#393632]">{s.description}</p><Link href="/contact" className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[#bd4828]">Request Consultation <ArrowRight size={14}/></Link></div>
          <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-lg"><Image src={s.image} alt={s.title} fill unoptimized className="object-cover"/></div>
        </article>)}
      </div>
    </section>
    <BottomCTA/>
  </>;
}
