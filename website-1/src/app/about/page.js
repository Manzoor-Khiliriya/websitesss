
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Target,
  Eye,
  Heart,
} from "lucide-react";

import PageHero from "@/components/common/PageHero";
import SectionHeading from "@/components/common/SectionHeading";
import ContactCTA from "@/components/home/ContactCTA";

const values = [
  {
    icon: Eye,
    title: "Vision",
    description:
      "To create inspiring spaces that make everyday living more meaningful.",
  },
  {
    icon: Target,
    title: "Mission",
    description:
      "To deliver thoughtful interior solutions through creativity, quality and attention to detail.",
  },
  {
    icon: Heart,
    title: "Our Values",
    description:
      "We believe in trust, innovation, collaboration and putting people at the heart of every design.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="GET TO KNOW US"
        title="Designing spaces with purpose and passion."
        description="Discover the philosophy, creativity and people behind SandS Studio."
        image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85"
      />

      <section id="page-content" className="section-padding">
        <div className="container-main grid items-center gap-16 lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
              alt="Elegant interior design"
              fill
              unoptimized
              className="object-cover"
            />
          </div>

          <div>
            <SectionHeading
              eyebrow="WHO WE ARE"
              title="More than interiors. We create experiences."
              description="At SandS Studio, we believe every space should tell a story. Our approach to interior design brings together creativity, thoughtful planning and a deep understanding of how people live and work."
            />

            <p className="mt-6 text-sm leading-8 text-[#77736E]">
              From the first idea to the final details, we focus on creating
              spaces that balance visual beauty, comfort and functionality.
              Every project is an opportunity to turn an idea into something
              meaningful.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 text-sm font-semibold text-[#F36B32]"
            >
              Work With Us <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#F0EDE7]">
        <div className="container-main">
          <SectionHeading
            eyebrow="WHAT DRIVES US"
            title="The principles behind our work."
            align="center"
          />

          <div className="mt-16 grid gap-7 md:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="bg-[#F8F7F4] p-9 transition duration-300 hover:-translate-y-2"
                >
                  <span className="mb-8 flex h-14 w-14 items-center justify-center rounded-full bg-[#F36B32]/10 text-[#F36B32]">
                    <Icon size={26} />
                  </span>

                  <p className="mb-4 text-xs font-bold tracking-widest text-[#F36B32]">
                    0{index + 1}
                  </p>

                  <h3 className="text-2xl font-semibold">
                    {value.title}
                  </h3>

                  <p className="mt-5 text-sm leading-7 text-[#77736E]">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
