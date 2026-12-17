
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/common/SectionHeading";
import { ArrowUpRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="section-padding">
      <div className="container-main grid items-center gap-16 lg:grid-cols-2">

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <Image
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85"
              alt="Modern interior design by SandS Studio"
              fill
              unoptimized
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-7 -right-5 hidden bg-[#F36B32] p-8 text-white sm:block">
            <p className="text-3xl font-bold">SandS.</p>
            <p className="mt-2 text-xs tracking-widest">
              DESIGN WITH PURPOSE
            </p>
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="ABOUT SANDS STUDIO"
            title="We believe every space has a story."
            description="At SandS Studio, we believe great interiors go beyond appearance. They reflect personalities, support lifestyles and create experiences that last."
          />

          <p className="mt-6 text-sm leading-8 text-[#77736E]">
            Our approach combines creativity, thoughtful planning and
            attention to detail to create spaces that are both beautiful
            and functional.
          </p>

          <Link
            href="/about"
            className="mt-10 inline-flex items-center gap-3 border-b border-[#F36B32] pb-3 text-sm font-semibold transition hover:text-[#F36B32]"
          >
            Know More About Us <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}
