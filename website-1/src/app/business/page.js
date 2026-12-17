
import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";

import PageHero from "@/components/common/PageHero";
import SectionHeading from "@/components/common/SectionHeading";
import ContactCTA from "@/components/home/ContactCTA";

const businesses = [
  {
    number: "01",
    title: "Sand Studio",
    category: "INTERIOR DESIGN",
    description:
      "Creating beautiful, functional and thoughtfully designed residential and commercial spaces through bespoke interior design and execution.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
    website: "https://sandstudio.in",
    button: "Explore Sand Studio",
  },
  {
    number: "02",
    title: "Spaces & Dimension",
    category: "3D VISUALIZATION",
    description:
      "Bringing architectural concepts to life through photorealistic 3D visualization, interior renders, exterior renders and immersive walkthroughs.",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1000&q=85",
    website: "https://spacesanddimension.com",
    button: "Explore Spaces & Dimension",
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    text: "We identify opportunities and understand the needs of every business.",
  },
  {
    number: "02",
    title: "Innovate",
    text: "We combine creativity, expertise and technology to develop meaningful solutions.",
  },
  {
    number: "03",
    title: "Deliver",
    text: "We turn ideas into valuable experiences through quality and commitment.",
  },
];

export default function BusinessPage() {
  return (
    <>
      <PageHero
        eyebrow="OUR BUSINESSES"
        title="Different expertise. One vision."
        description="Discover the businesses under SandS Group, bringing together creativity, design and innovation."
        image="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85"
      />

      {/* Businesses */}
      <section id="page-content" className="section-padding">
        <div className="container-main">
          <SectionHeading
            eyebrow="OUR VENTURES"
            title="Explore what we do."
            description="Our businesses bring together specialized expertise to deliver thoughtful design solutions and creative experiences."
          />

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            {businesses.map((business) => (
              <article
                key={business.number}
                className="group"
              >
                <a
                  href={business.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${business.title} website`}
                  className="relative block aspect-[4/3] overflow-hidden"
                >
                  <Image
                    src={business.image}
                    alt={business.title}
                    fill
                    unoptimized
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-black/10 transition group-hover:bg-black/25" />

                  <span className="absolute left-5 top-5 bg-[#F36B32] px-4 py-2 text-sm font-bold text-white">
                    {business.number}
                  </span>

                  <span className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#F36B32] transition group-hover:bg-[#F36B32] group-hover:text-white">
                    <ExternalLink size={20} />
                  </span>
                </a>

                <div className="pt-6">
                  <p className="text-xs font-bold tracking-[0.15em] text-[#F36B32]">
                    {business.category}
                  </p>

                  <h3 className="mt-3 text-2xl font-semibold">
                    {business.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#77736E]">
                    {business.description}
                  </p>

                  <a
                    href={business.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#F36B32] transition hover:gap-3"
                  >
                    {business.button}
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Group Approach */}
      <section className="section-padding bg-[#1B1B1B] text-white">
        <div className="container-main">
          <SectionHeading
            eyebrow="OUR APPROACH"
            title="Different strengths. Shared ambition."
            description="Every business has its own expertise, while sharing our commitment to creativity, quality and meaningful work."
          />

          <div className="mt-16 grid gap-12 md:grid-cols-3">
            {process.map((item) => (
              <div key={item.number} className="border-t border-white/20 pt-7">
                <p className="text-sm font-bold text-[#F36B32]">
                  {item.number}
                </p>

                <h3 className="mt-5 text-3xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-5 text-sm leading-7 text-white/50">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
