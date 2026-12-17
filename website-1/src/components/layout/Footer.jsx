
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Businesses", href: "/business" },
  { label: "Newsroom", href: "/newsroom" },
  { label: "Contact Us", href: "/contact" },
];

const businesses = [
  {
    name: "Sand Studio",
    description: "Interior Design & Execution",
    href: "https://sandstudio.in",
  },
  {
    name: "Spaces & Dimension",
    description: "3D Architectural Visualization",
    href: "https://sandstudio.com",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#171717] text-white">
      <div className="container-main py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">

          {/* Brand */}
          <div>
            <Link href="/" className="text-3xl font-black">
              SandS<span className="text-[#f36b32]">.</span>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-white/55">
              Building ideas, creating opportunities and bringing businesses
              together through innovation and meaningful work.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-white/40">
              EXPLORE
            </h3>

            <div className="flex flex-col gap-4">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/75 transition hover:text-[#f36b32]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Our Businesses */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-white/40">
              OUR BUSINESSES
            </h3>

            <div className="flex flex-col gap-5">
              {businesses.map((business) => (
                <a
                  key={business.name}
                  href={business.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3"
                >
                  <div>
                    <h4 className="text-sm font-semibold text-white/85 transition group-hover:text-[#f36b32]">
                      {business.name}
                    </h4>

                    <p className="mt-1 text-xs text-white/45">
                      {business.description}
                    </p>
                  </div>

                  <ExternalLink
                    size={16}
                    className="mt-1 shrink-0 text-white/40 transition group-hover:text-[#f36b32]"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="mt-12 border-t border-white/10 pt-7">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm text-white/75 transition hover:text-[#f36b32]"
          >
            Contact our team <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Copyright */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/40 md:flex-row">
          <p>
            © {new Date().getFullYear()} SandS Studio. All rights reserved.
          </p>
          <p>Designed with purpose.</p>
        </div>
      </div>
    </footer>
  );
}
