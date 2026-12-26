"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services, projects } from "@/data/siteData";

// Optional: put a looping reel here (e.g. "/videos/reel.mp4") and it replaces
// the image slideshow in the hero. Leave empty to use project images.
const HERO_VIDEO = "";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

// Moves its children at a different speed from the page scroll.
// y / x = how many px the element drifts across one viewport of scrolling.
function Drift({ y = 0, x = 0, className = "", innerClassName = "", children }) {
  const outer = useRef(null);
  const inner = useRef(null);

  useEffect(() => {
    const o = outer.current;
    const n = inner.current;
    if (!o || !n || prefersReducedMotion()) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = o.getBoundingClientRect(); // outer never moves, so no feedback loop
      const t =
        (window.innerHeight / 2 - (r.top + r.height / 2)) / window.innerHeight;
      n.style.transform = `translate3d(${x * t}px, ${y * t}px, 0)`;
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
    };
  }, [x, y]);

  return (
    <div ref={outer} className={className}>
      <div ref={inner} className={`will-change-transform ${innerClassName}`}>
        {children}
      </div>
    </div>
  );
}

// Fades and lifts its children in the first time they scroll into view.
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition duration-[900ms] ease-out ${
        shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function PillLink({ href, children }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-3 rounded-full border border-white/20 px-5 py-2.5 text-xs text-[#d5d1cb] transition hover:border-[#e65332] hover:text-white"
    >
      {children}
      <ArrowRight
        size={13}
        className="text-[#ed7658] transition-transform group-hover:translate-x-0.5"
      />
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Hero reel                                                           */
/* ------------------------------------------------------------------ */

function HeroReel({ images }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (HERO_VIDEO || images.length < 2 || prefersReducedMotion()) return;
    const id = setInterval(() => setActive((i) => (i + 1) % images.length), 3600);
    return () => clearInterval(id);
  }, [images.length]);

  if (HERO_VIDEO) {
    return (
      <video
        src={HERO_VIDEO}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      />
    );
  }

  return (
    <>
      {images.map((src, i) => (
        <img
          key={`${src}-${i}`}
          src={src}
          alt=""
          aria-hidden="true"
          loading={i === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[2400ms] ease-out ${
            i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"
          }`}
        />
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

// Scattered images next to the statement: position, size, and drift per image
const scatter = [
  { n: 1, cls: "left-[3%] top-[26%] w-[30vw] sm:w-[16vw] aspect-[3/4]", y: -90, x: 140 },
  { n: 2, cls: "hidden sm:block left-[34%] top-[14%] w-[24vw] aspect-[5/4]", y: 50, x: 0 },
  { n: 3, cls: "right-[3%] top-[6%] w-[28vw] sm:w-[17vw] aspect-[3/4]", y: -140, x: -120 },
  { n: 4, cls: "left-[8%] top-[64%] w-[26vw] sm:w-[14vw] aspect-[4/5]", y: 100, x: 90 },
  { n: 5, cls: "right-[6%] top-[60%] w-[34vw] sm:w-[20vw] aspect-[4/3]", y: 60, x: -80 },
];

export default function HomePage() {
  const imgs = projects.map((p) => p.image);
  const pick = (i) => imgs[i % imgs.length];
  const heroImages = imgs.slice(0, 6);

  return (
    <>
      {/* 1. Full-screen hero reel */}
      <section className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-[#111]">
        <Drift
          y={160}
          className="absolute inset-x-0 -top-[10%] h-[120%]"
          innerClassName="relative h-full"
        >
          <HeroReel images={heroImages} />
        </Drift>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />
        <div className="absolute inset-x-0 bottom-10 px-6 text-center">
          <p className="mx-auto max-w-xs text-sm font-light leading-snug text-white">
            3D architectural and interior visualization for design studios and
            developers worldwide.
          </p>
        </div>
      </section>

      {/* 2. Statement with drifting images */}
      <section className="relative h-[130vh] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6">
          <div className="max-w-xs text-center sm:max-w-sm">
            <span className="mx-auto mb-5 flex w-1.5 flex-col gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e65332]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#e65332]" />
            </span>
            <Reveal>
              <p className="text-lg font-light leading-snug sm:text-xl">
                Architectural and interior visualization projects across Dubai,
                India, and beyond.
              </p>
            </Reveal>
          </div>
        </div>

        {scatter.map((s) => (
          <Drift key={s.n} x={s.x} y={s.y} className={`absolute ${s.cls}`} innerClassName="h-full w-full">
            <img
              src={pick(s.n)}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </Drift>
        ))}
      </section>

      {/* 3. Featured works: 2 columns, names underneath */}
      <section className="mx-auto max-w-[1750px] px-4 pb-24 sm:px-5">
        <Reveal className="mb-12 text-center">
          <p className="eyebrow mb-3">SELECTED PORTFOLIO</p>
          <h2 className="text-2xl font-light leading-snug sm:text-4xl">
            discover some of our
            <br />
            finest works
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-x-2 gap-y-10 sm:grid-cols-2">
          {projects.slice(0, 6).map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 120}>
              <Link href="/works" className="group block">
                <div className="aspect-[9/8] overflow-hidden bg-[#1b1b1b]">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-4 text-center text-xs text-[#d5d1cb]">
                  <span className="mr-1 text-[#e65332]">:</span>
                  {p.title}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 text-center">
          <h3 className="text-xl font-light leading-snug sm:text-3xl">
            find the project that
            <br />
            fits your vision
          </h3>
          <div className="mt-6">
            <PillLink href="/works">explore works</PillLink>
          </div>
        </Reveal>
      </section>

      {/* 4. Services */}
      <section className="border-y border-white/10 bg-[#171717] py-20">
        <div className="mx-auto max-w-[1750px] px-4 sm:px-5">
          <Reveal className="mb-12 text-center">
            <p className="eyebrow mb-3">OUR CAPABILITIES</p>
            <h2 className="text-2xl font-light sm:text-4xl">our services</h2>
          </Reveal>

          <div>
            {services.map((s) => (
              <Reveal key={s.no}>
                <Link
                  href="/services"
                  className="group grid items-center gap-4 border-t border-white/10 py-8 md:grid-cols-[70px_1fr_1.3fr_140px_auto] md:gap-8"
                >
                  <p className="text-lg font-bold text-[#e65332]">{s.no}</p>
                  <h3 className="text-xl font-light transition-colors group-hover:text-[#ed7658]">
                    {s.title}
                  </h3>
                  <p className="text-xs leading-5 text-[#aaa6a0]">
                    {s.description}
                  </p>
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    className="hidden h-24 w-full object-cover md:block"
                  />
                  <ArrowRight
                    size={16}
                    className="hidden text-[#ed7658] transition-transform group-hover:translate-x-1 md:block"
                  />
                </Link>
              </Reveal>
            ))}
            <div className="border-t border-white/10" />
          </div>
        </div>
      </section>

      {/* 5. About: parallax photo band, then text beside drifting images */}
      <section>
        <div className="relative h-[75vh] overflow-hidden">
          <Drift
            y={120}
            className="absolute inset-x-0 -top-[10%] h-[120%]"
            innerClassName="h-full"
          >
            <img
              src={ABOUT_IMAGE}
              alt="Visualization studio workspace"
              className="h-full w-full object-cover"
            />
          </Drift>
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">
            <Reveal>
              <h2 className="mx-auto max-w-2xl text-2xl font-light leading-snug sm:text-4xl">
                Visualizing ideas. Bringing architecture to life.
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="mx-auto grid max-w-[1750px] gap-12 px-4 py-24 sm:px-5 md:grid-cols-2">
          <Reveal className="self-center md:max-w-md md:pl-[6%]">
            <p className="eyebrow mb-4">ABOUT THE STUDIO</p>
            <p className="text-sm leading-7 text-[#aaa6a0]">
              We partner with architectural practices and interior design firms
              across Dubai, UAE, and India to translate raw blueprints and
              concept drawings into evocative, photorealistic 3D visual
              experiences.
            </p>
            <div className="mt-7">
              <PillLink href="/studio">discover our studio</PillLink>
            </div>
          </Reveal>

          <div className="relative h-[80vh] sm:h-[100vh]">
            <Drift x={-40} y={-70} className="absolute left-0 top-[4%] w-[46%] aspect-[3/4]" innerClassName="h-full w-full">
              <img src={pick(1)} alt="" aria-hidden="true" loading="lazy" className="h-full w-full object-cover" />
            </Drift>
            <Drift x={50} y={60} className="absolute right-0 top-[22%] w-[48%] aspect-[4/3]" innerClassName="h-full w-full">
              <img src={pick(3)} alt="" aria-hidden="true" loading="lazy" className="h-full w-full object-cover" />
            </Drift>
            <Drift x={-20} y={110} className="absolute bottom-[2%] left-[18%] w-[40%] aspect-[4/5]" innerClassName="h-full w-full">
              <img src={pick(5)} alt="" aria-hidden="true" loading="lazy" className="h-full w-full object-cover" />
            </Drift>
          </div>
        </div>
      </section>

      {/* 6. Closing enquiry */}
      <section className="px-4 pb-28 pt-8 sm:px-5">
        <div className="mx-auto grid max-w-[1750px] items-center gap-10 md:grid-cols-[auto_1fr]">
          <Drift y={-60} className="mx-auto md:ml-[6%]" innerClassName="h-40 w-40 sm:h-52 sm:w-52">
            <img
              src={pick(2)}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </Drift>
          <Reveal className="text-center">
            <h2 className="text-2xl font-light leading-snug sm:text-4xl">
              ready to visualize
              <br />
              your next project?
            </h2>
            <div className="mt-7">
              <PillLink href="/contact">enquire</PillLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}