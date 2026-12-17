
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteData } from "@/data/siteData";
import SectionHeading from "@/components/common/SectionHeading";

export default function BusinessSection() {
  return (
    <section className="section-padding bg-[#F0EDE7]">
      <div className="container-main">

        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="WHAT WE DO"
            title="Our areas of expertise."
            description="Thoughtfully designed spaces for the way people live and work."
          />

          <Link
            href="/business"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#F36B32]"
          >
            Explore Our Business <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {siteData.businesses.map((business) => (
            <Link
              href="/business"
              key={business.number}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={business.image}
                  alt={business.title}
                  fill
                  unoptimized
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                <span className="absolute left-6 top-6 text-sm text-white">
                  {business.number}
                </span>

                <div className="absolute bottom-7 left-7 right-7 text-white">
                  <h3 className="text-2xl font-semibold">
                    {business.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-white/75">
                    {business.description}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#F36B32]">
                    Discover More <ArrowUpRight size={17} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
