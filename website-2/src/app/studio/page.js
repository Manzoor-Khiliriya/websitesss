import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageIntro from "@/components/common/PageIntro";
import BottomCTA from "@/components/common/BottomCTA";

const steps = [
  ["01", "Consultation & Brief", "Understanding your lifestyle, space requirements, and vision."],
  ["02", "3D & Material Selection", "Photorealistic spatial design, material curation, and detailed specifications."],
  ["03", "Turnkey Handover", "On-site carpentry, coordination, execution, and final bespoke styling."],
];

export default function StudioPage() {
  return <>
    <section className="container-main page-section">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <p className="eyebrow mb-5">ABOUT THE STUDIO</p>
          <h1 className="text-5xl font-bold tracking-tight md:text-6xl">Studio</h1>
          <p className="mt-3 text-lg">Crafting Bespoke Interior Spaces Across Kerala & India.</p>
          <p className="mt-8 text-[15px] leading-7 text-[#393632]">We are an Indian interior design studio dedicated to transforming residential villas, contemporary apartments, and commercial spaces into thoughtful, functional realities. Our design philosophy centers on context, honest materiality, spatial harmony, and uncompromising craftsmanship.</p>
          <p className="mt-5 border-l-4 border-[#e6dfd5] pl-5 text-[15px] leading-7">From concept architecture and space planning to custom carpentry and turnkey site execution.</p>
          <div className="mt-7 border-l-4 border-[#df4e27] pl-4 text-xs leading-6 text-[#625e58]">A brand by Spaces & Dimension — <a className="font-semibold text-[#bd4828]" href="https://spacesanddimension.com" target="_blank" rel="noreferrer">spacesanddimension.com ↗</a></div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl"><Image src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85" alt="Interior design studio" fill unoptimized className="object-cover"/></div>
      </div>
      <div className="mt-14 grid gap-5 rounded-xl border border-[#e5dfd6] bg-white p-6 shadow-sm md:grid-cols-3 md:p-7">{steps.map(([n,t,d]) => <div key={n} className="flex gap-4 border-b border-[#eee9e2] pb-4 last:border-0 md:border-b-0 md:border-r md:pb-0 md:last:border-0"><span className="text-2xl font-bold text-[#d94c28]">{n}</span><div><h2 className="text-sm font-semibold">{t}</h2><p className="mt-2 text-xs leading-5 text-[#625e58]">{d}</p></div></div>)}</div>
    </section>
    <BottomCTA/>
  </>;
}
