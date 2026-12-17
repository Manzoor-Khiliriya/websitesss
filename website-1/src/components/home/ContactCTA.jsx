
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="bg-[#F36B32] py-24 text-white">
      <div className="container-main flex flex-col justify-between gap-10 md:flex-row md:items-end">

        <div>
          <p className="mb-6 text-xs font-bold tracking-[0.3em] text-white/75">
            LET'S CREATE SOMETHING BEAUTIFUL
          </p>

          <h2 className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
            Have a space in mind?
            <br />
            Let's talk about it.
          </h2>
        </div>

        <Link
          href="/contact"
          className="inline-flex w-fit items-center gap-4 rounded-full bg-white px-8 py-5 text-sm font-bold text-[#1B1B1B] transition hover:bg-[#1B1B1B] hover:text-white"
        >
          Contact Us <ArrowUpRight size={20} />
        </Link>

      </div>
    </section>
  );
}
