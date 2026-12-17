
import Link from "next/link";
import { ArrowDown } from "lucide-react";

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
}) {
  return (
    <section className="relative overflow-hidden bg-[#1B1B1B] text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-50"
        style={{ backgroundImage: `url('${image}')` }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/20" />

      <div className="container-main relative flex min-h-[480px] flex-col justify-center py-24 md:min-h-[580px]">
        <p className="mb-7 text-xs font-bold uppercase tracking-[0.3em] text-[#F36B32]">
          {eyebrow}
        </p>

        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.1] tracking-tight md:text-7xl">
          {title}
        </h1>

        {description && (
          <p className="mt-8 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            {description}
          </p>
        )}

        <Link
          href="#page-content"
          className="mt-12 inline-flex w-fit items-center gap-3 text-sm font-semibold text-white transition hover:text-[#F36B32]"
        >
          Explore <ArrowDown size={18} />
        </Link>
      </div>
    </section>
  );
}
