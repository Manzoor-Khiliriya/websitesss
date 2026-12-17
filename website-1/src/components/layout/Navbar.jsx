"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Businesses", href: "/business" },
  { label: "Newsroom", href: "/newsroom" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[#f7f6f3]/95 backdrop-blur-xl">
      <nav className="container-main flex h-20 items-center justify-between">
        <Link href="/" className="text-2xl font-black tracking-tight">
          SandS<span className="text-orange">.</span>
          <span className="ml-1 text-xs font-medium tracking-widest text-gray-500">
            STUDIO
          </span>
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-700 transition hover:text-[#f36b32]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="/contact"
          className="hidden items-center gap-2 rounded-full bg-[#f36b32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#d95520] md:flex"
        >
          Let's Talk <ArrowUpRight size={17} />
        </Link>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-black/5 bg-[#f7f6f3] p-6 md:hidden">
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-medium"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="font-semibold text-[#f36b32]"
            >
              Contact Us →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}