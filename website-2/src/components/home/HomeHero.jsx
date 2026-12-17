import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function HomeHero() {
  return (
    <section className="relative min-h-[620px] overflow-hidden bg-[#332b23] md:min-h-[660px]">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${siteData.heroImage}')` }}/>
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/5"/>
      <div className="container-main relative flex min-h-[620px] items-center py-20 md:min-h-[660px]">
        <div className="max-w-[590px] text-white">
          <p className="eyebrow mb-4 text-[#ff744b]">Bespoke Interior Design & Execution</p>
          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight md:text-[48px]">Bespoke Interior Design Across Kerala & India</h1>
          <p className="mt-5 max-w-[510px] text-[15px] leading-6 text-white/85">Crafting thoughtful, enduring residential and commercial spaces from concept to turnkey handover.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-[#ed4e24] px-5 py-3 text-sm font-semibold text-white hover:bg-[#cf421c]">Schedule a Consultation <ArrowRight size={16}/></Link>
            <Link href="/works" className="rounded-lg border border-white/60 bg-black/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15">View Selected Projects</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
