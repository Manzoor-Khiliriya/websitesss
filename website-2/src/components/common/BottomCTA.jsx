import Link from "next/link";
import { ArrowRight } from "lucide-react";
export default function BottomCTA() {
  return (
    <section className="border-y border-[#eadfd3] bg-[#f8eee5]">
      <div className="container-main flex flex-col justify-between gap-4 py-6 md:flex-row md:items-center">
        <div>
          <p className="text-sm font-bold uppercase">Ready to transform your space?</p>
          <p className="mt-1 text-sm text-[#625e58]">Let's collaborate on your next residential or commercial project.</p>
        </div>
        <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#ed4e24] px-5 py-3 text-sm font-semibold text-white hover:bg-[#cf421c]">Schedule a Consultation <ArrowRight size={16}/></Link>
      </div>
    </section>
  );
}
