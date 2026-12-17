"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return <header className="sticky top-0 z-50 border-b border-white/10 bg-[#141414]/95 backdrop-blur-xl">
    <nav className="container-main flex min-h-[76px] items-center justify-between gap-6">
      <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
        <span className="flex h-11 w-11 items-center justify-center text-[#e65332]">
          <svg viewBox="0 0 48 48" fill="none" className="h-11 w-11" aria-hidden="true">
            <path d="M5 15 23 5v18L5 33V15Z" stroke="currentColor" strokeWidth="2.4"/><path d="m25 5 18 10v18L25 23V5Z" stroke="currentColor" strokeWidth="2.4"/><path d="m5 35 18-10v18L5 35Z" stroke="currentColor" strokeWidth="2.4"/><path d="m25 25 18 10-18 10V25Z" stroke="currentColor" strokeWidth="2.4"/>
          </svg>
        </span>
        <span className="leading-tight"><span className="block text-[17px] font-semibold tracking-tight">Spaces & Dimension</span><span className="block text-[8px] tracking-[.13em] text-[#aaa6a0]">3D VISUALIZATION STUDIO</span></span>
      </Link>
      <div className="hidden items-center gap-8 md:flex">
        {siteData.navigation.map(item => <Link key={item.href} href={item.href} className={`relative py-7 text-[14px] transition hover:text-white ${pathname === item.href ? "text-white" : "text-[#aaa6a0]"}`}>{item.label}{pathname === item.href && <span className="absolute bottom-4 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#e65332]"/>}</Link>)}
      </div>
      <Link href="/contact" className="hidden rounded-lg border border-white/30 px-5 py-2.5 text-[13px] font-medium transition hover:border-[#e65332] hover:text-[#f06a49] md:inline-flex">Start a Project</Link>
      <button className="md:hidden" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </nav>
    {open && <div className="border-t border-white/10 bg-[#171717] px-6 py-4 md:hidden">{siteData.navigation.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={`block border-b border-white/10 py-3 text-sm ${pathname === item.href ? "text-[#f06a49]" : "text-white"}`}>{item.label}</Link>)}<Link href="/contact" onClick={() => setOpen(false)} className="mt-4 block rounded-lg bg-[#e65332] px-4 py-3 text-center text-sm font-semibold">Start a Project</Link></div>}
  </header>;
}
