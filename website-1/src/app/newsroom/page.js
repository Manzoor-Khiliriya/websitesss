
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import PageHero from "@/components/common/PageHero";
import SectionHeading from "@/components/common/SectionHeading";
import { siteData } from "@/data/siteData";

export default function NewsroomPage() {
  return (
    <>
      <PageHero
        eyebrow="NEWSROOM"
        title="Stories, ideas and inspiration."
        description="Discover design perspectives, studio updates and inspiration from the world of interiors."
        image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85"
      />

      <section id="page-content" className="section-padding">
        <div className="container-main">
          <SectionHeading
            eyebrow="LATEST UPDATES"
            title="The latest from our studio."
            description="Explore ideas, insights and updates that reflect our approach to interior design."
          />

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            {siteData.news.map((item, index) => (
              <article key={item.title} className="group">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    unoptimized
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="mt-6 flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-[#F36B32]">
                  {item.category}
                  <span className="text-[#77736E]">
                    {item.date}
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-semibold leading-snug transition group-hover:text-[#F36B32]">
                  {item.title}
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#77736E]">
                  Discover ideas and inspiration for creating thoughtful,
                  functional and beautiful spaces.
                </p>

                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold"
                >
                  Learn More <ArrowUpRight size={17} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
