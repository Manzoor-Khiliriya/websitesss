import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import HomeHero from "@/components/home/HomeHero";
import TrustStrip from "@/components/home/TrustStrip";
import { projects, services } from "@/data/siteData";

export default function HomePage() {
  return <>
    <HomeHero />
    <TrustStrip />
    <section className="container-main py-16 md:py-20">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <p className="eyebrow mb-3">Interior Design Studio</p>
          <h2 className="text-3xl font-bold leading-tight md:text-4xl">Thoughtful spaces, crafted around the way you live.</h2>
          <p className="mt-5 text-sm leading-7 text-[#625e58]">Sand Studio is an interior design studio focused on creating considered residential and commercial environments. From concept and space planning to custom detailing and turnkey execution, we bring each project together with care.</p>
          <Link href="/studio" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#d94c28]">Discover the Studio <ArrowRight size={16}/></Link>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
          <Image src={projects[0].image} alt="Sand Studio interior project" fill unoptimized className="object-cover"/>
        </div>
      </div>
    </section>
    <section className="bg-white py-16 md:py-20">
      <div className="container-main">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div><p className="eyebrow mb-2">Our capabilities</p><h2 className="text-3xl font-bold">Services</h2><p className="mt-2 text-sm text-[#625e58]">Comprehensive interior design and turnkey execution services across Kerala & India.</p></div>
          <Link href="/services" className="hidden text-sm font-semibold text-[#d94c28] sm:block">All Services →</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {services.slice(0,4).map((s) => <Link key={s.no} href="/services" className="group flex min-h-[175px] items-center justify-between gap-4 rounded-xl border border-[#e5dfd6] bg-[#fff] p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#ed4e24]">
            <div className="max-w-[70%]"><p className="text-sm font-bold"><span className="text-[#d94c28]">{s.no} / </span>{s.title}</p><p className="mt-3 text-xs leading-5 text-[#625e58]">{s.description}</p><span className="mt-4 inline-flex text-xs font-semibold text-[#d94c28]">Request Consultation →</span></div>
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-lg"><Image src={s.image} alt={s.title} fill unoptimized className="object-cover"/></div>
          </Link>)}
        </div>
      </div>
    </section>
    <section className="container-main py-16 md:py-20">
      <div className="mb-8 flex items-end justify-between"><div><p className="eyebrow mb-2">Our portfolio</p><h2 className="text-3xl font-bold">Selected Works</h2><p className="mt-2 text-sm text-[#625e58]">Completed interior design & execution across Kerala & India.</p></div><Link href="/works" className="text-sm font-semibold text-[#d94c28]">View All Works →</Link></div>
      <div className="grid gap-5 md:grid-cols-3">{projects.slice(0,3).map((p) => <Link href="/works" key={p.title} className="overflow-hidden rounded-xl border border-[#e5dfd6] bg-white shadow-sm"><div className="relative aspect-[16/10]"><Image src={p.image} alt={p.title} fill unoptimized className="object-cover transition duration-500 hover:scale-105"/></div><div className="p-4"><h3 className="text-sm font-bold">{p.title}</h3><p className="mt-1 text-xs text-[#77736e]">{p.type}</p></div></Link>)}</div>
    </section>
    <section className="border-y border-[#eadfd3] bg-[#f8eee5] py-8"><div className="container-main flex flex-col justify-between gap-4 md:flex-row md:items-center"><div><p className="text-sm font-bold uppercase">Ready to transform your space?</p><p className="mt-1 text-sm text-[#625e58]">Let's collaborate on your next residential or commercial project.</p></div><Link href="/contact" className="rounded-lg bg-[#ed4e24] px-5 py-3 text-center text-sm font-semibold text-white">Schedule a Consultation →</Link></div></section>
  </>;
}
