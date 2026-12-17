"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { siteData } from "@/data/siteData";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-[#e9e5de] bg-white">
      <nav className="container-main flex min-h-[76px] items-center justify-between gap-5">
        <Link href="/" className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center text-[#df4e27]">
            <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10" aria-hidden="true">
              <path d="M5 15 23 5v18L5 33V15Z" stroke="currentColor" strokeWidth="2.4"/>
              <path d="m25 5 18 10v18L25 23V5Z" stroke="currentColor" strokeWidth="2.4"/>
              <path d="m5 35 18-10v18L5 35Z" stroke="currentColor" strokeWidth="2.4"/>
              <path d="m25 25 18 10-18 10V25Z" stroke="currentColor" strokeWidth="2.4"/>
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block text-[19px] font-bold tracking-tight">Sand Studio</span>
            <span className="block text-[8px] font-semibold tracking-[.13em] text-[#77736e]">INTERIOR DESIGN STUDIO</span>
            <span className="block text-[7px] text-[#77736e]">A VENTURE BY SPACES & DIMENSION</span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 xl:flex">
          {siteData.navigation.map((item) => (
            <Link key={item.href} href={item.href}
              className={`border-b-2 py-7 text-[14px] transition ${pathname === item.href ? "border-[#df4e27] font-semibold text-[#df4e27]" : "border-transparent text-[#292725] hover:text-[#df4e27]"}`}>
              {item.label}
            </Link>
          ))}
        </div>

        <Link href="/contact" className="hidden shrink-0 items-center gap-2 rounded-lg bg-[#ed4e24] px-5 py-3 text-[13px] font-semibold text-white transition hover:bg-[#cf421c] md:inline-flex">
          Start a Project <ArrowUpRight size={16}/>
        </Link>

        <button className="xl:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X/> : <Menu/>}
        </button>
      </nav>

      {open && <div className="border-t border-[#eee9e2] bg-white px-6 py-4 xl:hidden">
        <div className="flex flex-col">
          {siteData.navigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}
              className={`border-b border-[#f0ede8] py-3 text-sm ${pathname === item.href ? "font-semibold text-[#df4e27]" : "text-[#292725]"}`}>
              {item.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} className="mt-4 rounded-lg bg-[#ed4e24] px-5 py-3 text-center text-sm font-semibold text-white">Start a Project</Link>
        </div>
      </div>}
    </header>
  );
}
