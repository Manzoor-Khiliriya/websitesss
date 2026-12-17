import { siteData } from "@/data/siteData";
export default function Footer() {
  return <footer className="border-t border-white/10 bg-[#101010]">
    <div className="container-main flex flex-col items-center justify-between gap-2 py-6 text-center text-[11px] text-[#898580] md:flex-row">
      <p>SPACES & DIMENSION — Dubai · India</p>
      <p>{siteData.parentBrand} · <a className="text-[#e46a4b] hover:text-white" href={siteData.parentUrl} target="_blank" rel="noreferrer">spacesanddimension.com</a></p>
      <p>© {new Date().getFullYear()} Spaces & Dimension. All rights reserved.</p>
    </div>
  </footer>;
}
