"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { SlidersHorizontal, Play } from "lucide-react";
import { projects } from "@/data/siteData";

const filters = [
  "All",
  "Interior Visualization",
  "Exterior & Architecture",
  "3D Walkthrough & Animation",
  "Concept & Mood Visuals",
];

// How far (px) each of the 3 columns drifts over the full scroll of the grid.
// Middle column moves up a bit, so the columns slowly shift against each other.
const PARALLAX = [0, -70, 0];

function useColumnCount() {
  const [count, setCount] = useState(3);
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setCount(w >= 1024 ? 3 : w >= 640 ? 2 : 1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return count;
}

function Tile({ project, number }) {
  return (
    <article className="group relative overflow-hidden bg-[#1b1b1b]">
      {/* Natural aspect ratio: no fixed height, no cropping */}
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        decoding="async"
        className="block h-auto min-h-40 w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
      />

      {/* Caption: always visible on touch screens, on hover for desktop */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-100 transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100" />
      <div className="pointer-events-none absolute bottom-4 left-4 right-4 opacity-100 transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100">
        <p className="text-[10px] uppercase tracking-widest text-[#f07858]">
          {String(number).padStart(2, "0")} / {project.category}
        </p>
        <h2 className="mt-1 text-sm font-semibold text-white">{project.title}</h2>
        <p className="mt-1 text-[11px] text-white/65">{project.location}</p>
      </div>

      {project.video && (
        <span className="pointer-events-none absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#e65332] text-white shadow-lg">
          <Play size={17} fill="currentColor" />
        </span>
      )}
    </article>
  );
}

export default function WorksPage() {
  const [filter, setFilter] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const count = useColumnCount();

  const gridRef = useRef(null);
  const colRefs = useRef([]);

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  // Deal the projects out to the columns one by one (1st, 2nd, 3rd, 1st, ...)
  const columns = useMemo(() => {
    const cols = Array.from({ length: count }, () => []);
    visible.forEach((project, i) => cols[i % count].push({ project, number: i + 1 }));
    return cols;
  }, [visible, count]);

  // Slow drift of the columns while scrolling (desktop, 3 columns only)
  useEffect(() => {
    const reset = () =>
      colRefs.current.forEach((c) => c && (c.style.transform = ""));

    if (
      count !== 3 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      reset();
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = gridRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const range = Math.max(rect.height - window.innerHeight, 1);
      const progress = Math.min(Math.max(-rect.top / range, 0), 1);
      colRefs.current.forEach((c, i) => {
        if (c) c.style.transform = `translate3d(0, ${PARALLAX[i] * progress}px, 0)`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reset();
    };
  }, [count, visible.length]);

  return (
    <section className="w-full bg-[#111] text-white">
      {/* Intro: small centered heading, faint guide lines */}
      <div className="relative flex min-h-[2vh] flex-col items-center px-4 pb-8 pt-[68px]">
        {/* <span className="pointer-events-none absolute left-1/2 top-0 h-full w-px bg-white/10" /> */}
        <span className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-white/10" />

        <h1 className="relative bg-[#111] px-1 text-center text-[11px] font-semibold leading-tight">
          Our Featured
          <br />
          Projects
        </h1>

        <div className="relative mt-auto flex flex-col items-center gap-4 pt-10">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="inline-flex items-center gap-2 border border-white/20 bg-[#111] px-3 py-2 text-[11px] text-[#d5d1cb] transition hover:border-[#e65332]"
          >
            <SlidersHorizontal size={14} /> Filter
          </button>

          {showFilters && (
            <div className="flex flex-wrap justify-center gap-2 bg-[#111]">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-full border px-4 py-2 text-xs ${
                    filter === f
                      ? "border-[#e65332] bg-[#e65332] text-white"
                      : "border-white/15 text-[#aaa6a0] hover:border-[#e65332]"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Edge-to-edge masonry */}
      {visible.length > 0 ? (
        <div ref={gridRef} className="flex items-start gap-2.5 px-2.5 pb-2.5">
          {columns.map((col, ci) => (
            <div
              key={ci}
              ref={(el) => (colRefs.current[ci] = el)}
              className={`flex min-w-0 flex-1 flex-col gap-2.5 will-change-transform ${
                count === 3 && ci !== 1 ? "mt-11" : ""
              }`}
            >
              {col.map(({ project, number }) => (
                <Tile key={project.title} project={project} number={number} />
              ))}
            </div>
          ))}
        </div>
      ) : (
        <p className="px-4 pb-24 text-center text-xs text-white/50">
          No projects in this category yet.
        </p>
      )}
    </section>
  );
}