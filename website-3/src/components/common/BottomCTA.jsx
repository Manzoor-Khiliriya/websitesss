import Link from "next/link";
import { ArrowRight } from "lucide-react";
export default function BottomCTA({ title = "READY TO COLLABORATE?", text = "Send us your CAD drawings or 3D base models." }) {
  return <section className="container-main pb-14">
    <div className="dark-card flex flex-col justify-between gap-4 rounded-xl p-5 md:flex-row md:items-center md:px-6">
      <div><p className="text-sm font-bold">{title}</p><p className="mt-1 text-sm text-[#aaa6a0]">{text}</p></div>
      <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#e65332] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c94327]">Start Your Project <ArrowRight size={16}/></Link>
    </div>
  </section>;
}
