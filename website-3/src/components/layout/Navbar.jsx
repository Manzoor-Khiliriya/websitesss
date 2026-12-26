"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { siteData } from "@/data/siteData";

const methods = ["phone", "whatsapp", "email"];

const formFields = [
  { name: "name", label: "name", type: "text", autoComplete: "name" },
  { name: "phone", label: "phone number", type: "tel", autoComplete: "tel" },
  { name: "email", label: "email", type: "email", autoComplete: "email", full: true },
  { name: "message", label: "message", textarea: true, full: true },
];

function validate(name, value) {
  const v = value.trim();
  if (name === "phone") return "";
  if (!v) return "Required field";
  if (name === "email" && !/^\S+@\S+\.\S+$/.test(v)) return "Enter a valid email";
  return "";
}

/* Compact enquiry form shown inside the top drawer (UI demo, nothing is sent) */
function DrawerForm() {
  const [values, setValues] = useState({ name: "", phone: "", email: "", message: "" });
  const [method, setMethod] = useState("email");
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);

  const update = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  const blur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  const submit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (!formFields.some((f) => validate(f.name, values[f.name]))) setSent(true);
  };

  const reset = () => {
    setValues({ name: "", phone: "", email: "", message: "" });
    setMethod("email");
    setTouched({});
    setSubmitted(false);
    setSent(false);
  };

  if (sent) {
    return (
      <div className="bg-[#1d1d1d] p-6 text-center">
        <CheckCircle2 className="mx-auto text-green-500" size={34} />
        <h3 className="mt-3 font-semibold">Thank you for your enquiry</h3>
        <p className="mt-2 text-sm text-[#aaa6a0]">
          This is currently a UI demo. Your enquiry has not been sent to the studio yet.
        </p>
        <button onClick={reset} className="mt-4 text-sm font-semibold text-[#ed7658]">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
      {formFields.map((f) => {
        const id = `drawer-${f.name}`;
        const error = validate(f.name, values[f.name]);
        const showError = (touched[f.name] || submitted) && error;
        const base =
          "w-full border-b border-white/20 bg-transparent py-2 text-sm text-white outline-none transition-colors placeholder:text-[#555] focus:border-[#e65332]";

        return (
          <div key={f.name} className={f.full ? "sm:col-span-2" : ""}>
            <label htmlFor={id} className="block text-xs text-[#aaa6a0]">
              {f.label}
            </label>
            {f.textarea ? (
              <textarea
                id={id}
                name={f.name}
                rows={3}
                value={values[f.name]}
                onChange={update}
                onBlur={blur}
                aria-invalid={!!showError}
                aria-describedby={`${id}-error`}
                className={`${base} resize-none`}
              />
            ) : (
              <input
                id={id}
                name={f.name}
                type={f.type}
                autoComplete={f.autoComplete}
                value={values[f.name]}
                onChange={update}
                onBlur={blur}
                aria-invalid={!!showError}
                aria-describedby={`${id}-error`}
                className={base}
              />
            )}
            <p id={`${id}-error`} className="mt-1.5 min-h-4 text-xs text-[#ff1a1a]">
              {showError ? error : ""}
            </p>
          </div>
        );
      })}

      <div className="sm:col-span-2">
        <p className="text-xs text-[#aaa6a0]">preferred contact method</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {methods.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMethod(m)}
              aria-pressed={method === m}
              className={`rounded-full border px-4 py-1.5 text-xs transition ${
                method === m
                  ? "border-[#e65332] bg-[#e65332] text-white"
                  : "border-white/15 text-[#aaa6a0] hover:border-[#e65332]"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          className="group inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-2.5 text-xs text-[#d5d1cb] transition hover:border-[#e65332] hover:text-white"
        >
          send
          <ArrowRight
            size={13}
            className="text-[#ed7658] transition-transform group-hover:translate-x-0.5"
          />
        </button>
      </div>
    </form>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const anyOpen = menuOpen || contactOpen;

  const closeAll = () => {
    setMenuOpen(false);
    setContactOpen(false);
  };
  const toggleMenu = () => {
    setContactOpen(false);
    setMenuOpen((v) => !v);
  };
  const toggleContact = () => {
    setMenuOpen(false);
    setContactOpen((v) => !v);
  };

  // Close panels after navigating
  useEffect(() => {
    closeAll();
  }, [pathname]);

  // Solid blurred bar once the page has scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll and allow Escape while a panel is open
  useEffect(() => {
    if (!anyOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") closeAll();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [anyOpen]);

  const slide = "transition-[transform,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled && !anyOpen ? "bg-[#141414]/80 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto grid h-16 max-w-[1750px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-5">
          {/* Logo */}
          <Link
            href="/"
            onClick={closeAll}
            className="flex items-center gap-3 justify-self-start text-white"
            aria-label="Spaces & Dimension, home"
          >
            <span className="flex h-9 w-9 items-center justify-center text-[#e65332]">
              <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9" aria-hidden="true">
                <path d="M5 15 23 5v18L5 33V15Z" stroke="currentColor" strokeWidth="2.4" />
                <path d="m25 5 18 10v18L25 23V5Z" stroke="currentColor" strokeWidth="2.4" />
                <path d="m5 35 18-10v18L5 35Z" stroke="currentColor" strokeWidth="2.4" />
                <path d="m25 25 18 10-18 10V25Z" stroke="currentColor" strokeWidth="2.4" />
              </svg>
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-[15px] font-semibold tracking-tight">
                Spaces &amp; Dimension
              </span>
              <span className="block text-[8px] tracking-[.13em] text-[#aaa6a0]">
                3D VISUALIZATION STUDIO
              </span>
            </span>
          </Link>

          {/* Centered pill: opens the contact drawer */}
          <button
            onClick={toggleContact}
            aria-expanded={contactOpen}
            aria-controls="contact-drawer"
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/30 px-4 py-2 text-xs text-white transition hover:border-[#e65332]"
          >
            {contactOpen ? "close" : "Start a Project"}
            {contactOpen ? (
              <X size={13} className="text-[#ed7658]" />
            ) : (
              <ArrowRight
                size={13}
                className="text-[#ed7658] transition-transform group-hover:translate-x-0.5"
              />
            )}
          </button>

          {/* Menu toggle */}
          <button
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            className="justify-self-end text-xs text-white transition hover:text-[#ed7658]"
          >
            {menuOpen ? "close" : "menu"}
          </button>
        </nav>
      </header>

      {/* Dim overlay behind the panels */}
      <div
        onClick={closeAll}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px] transition-opacity duration-500 ${
          anyOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Menu panel: slides in from the right */}
      <aside
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={`fixed inset-y-0 right-0 z-[45] flex w-full flex-col bg-[#171717] sm:w-[400px] ${slide} ${
          menuOpen ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <nav aria-label="Main" className="flex flex-1 flex-col items-center justify-center gap-1 pt-16">
          {siteData.navigation.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeAll}
                className={`group relative py-1.5 text-xl font-light transition-colors hover:text-white ${
                  active ? "text-white" : "text-[#aaa6a0]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-4 text-[#e65332] transition-opacity ${
                    active ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                >
                  :
                </span>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="px-6 pb-8 text-center text-xs text-[#aaa6a0]">
          <a href={`mailto:${siteData.email}`} className="transition hover:text-[#ed7658]">
            {siteData.email}
          </a>
        </div>
      </aside>

      {/* Contact drawer: slides down from the top */}
      <section
        id="contact-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Contact us"
        className={`fixed inset-x-0 top-0 z-[45] max-h-[100svh] overflow-y-auto bg-[#171717] ${slide} ${
          contactOpen ? "visible translate-y-0" : "invisible -translate-y-full"
        }`}
      >
        <div className="mx-auto grid max-w-[1750px] gap-10 px-4 pb-12 pt-28 sm:px-5 md:grid-cols-[1fr_2fr] md:gap-16">
          <div>
            <h2 className="text-2xl font-light leading-snug sm:text-3xl">
              get in touch
              <br />
              with our team
            </h2>
            <Link
              href="/contact"
              onClick={closeAll}
              className="mt-5 inline-block text-xs text-[#aaa6a0] transition hover:text-[#ed7658]"
            >
              or open the full contact page →
            </Link>
          </div>
          <DrawerForm />
        </div>
      </section>
    </>
  );
}