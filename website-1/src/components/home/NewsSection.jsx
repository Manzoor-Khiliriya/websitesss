
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteData } from "@/data/siteData";
import SectionHeading from "@/components/common/SectionHeading";

export default function NewsSection() {
  return (
    <section className="section-padding bg-[#F0EDE7]">
      <div className="container-main">

        <div className="mb-14 flex items-end justify-between gap-5">
          <SectionHeading
            eyebrow="NEWSROOM"
            title="Ideas, insights and inspiration."
          />

          <Link
            href="/newsroom"
            className="hidden items-center gap-2 text-sm font-semibold text-[#F36B32] sm:flex"
          >
            View All <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {siteData.news.map((item) => (
            <Link
              href="/newsroom"
              key={item.title}
              className="group"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  unoptimized
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="mt-6 flex items-center gap-4 text-xs font-semibold uppercase tracking-widest text-[#F36B32]">
                {item.category}
                <span className="text-[#77736E]">{item.date}</span>
              </div>

              <h3 className="mt-4 max-w-xl text-2xl font-semibold leading-snug transition group-hover:text-[#F36B32]">
                {item.title}
              </h3>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
