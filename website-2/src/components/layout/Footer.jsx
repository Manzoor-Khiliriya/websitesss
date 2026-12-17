import { siteData } from "@/data/siteData";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#e6e1d8] bg-[#f7f5f0]">
      <div className="container-main flex flex-col justify-between gap-3 py-5 text-[11px] text-[#5f5a53] md:flex-row md:items-center">
        <p className="uppercase tracking-wide">SAND STUDIO — India</p>
        <p className="text-center">
          {siteData.parentBrand} · <a className="hover:text-[#df4e27]" href={siteData.parentUrl} target="_blank" rel="noreferrer">spacesanddimension.com</a>
        </p>
        <p>© {new Date().getFullYear()} Sand Studio. All rights reserved.</p>
      </div>
    </footer>
  );
}
