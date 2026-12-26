"use client";
import { useState } from "react";
import { ArrowDownRight, CheckCircle2 } from "lucide-react";
import { siteData, projects } from "@/data/siteData";

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "idea", label: "Tell us your idea", textarea: true },
];

const locations = ["Dubai", "India"];

function validate(name, value) {
  if (!value.trim()) return "Required field";
  if (name === "email" && !/^\S+@\S+\.\S+$/.test(value.trim())) {
    return "Enter a valid email";
  }
  return "";
}

export default function ContactPage() {
  const [values, setValues] = useState({ name: "", email: "", idea: "" });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);

  const heroImage = projects?.[0]?.image;

  const update = (e) =>
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  const blur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  const submit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const hasError = fields.some((f) => validate(f.name, values[f.name]));
    if (!hasError) setSent(true);
  };

  const reset = () => {
    setValues({ name: "", email: "", idea: "" });
    setTouched({});
    setSubmitted(false);
    setSent(false);
  };

  return (
    <section className="relative min-h-screen w-full bg-[#151515] px-6 pb-10 pt-[104px] text-white sm:px-8">
      <div className="grid gap-y-12 lg:min-h-[calc(100vh-144px)] lg:grid-cols-[minmax(0,1fr)_391px] lg:grid-rows-[1fr_auto] lg:gap-x-16">
        {/* Heading + locations */}
        <div className="lg:col-start-1 lg:row-start-1 lg:pt-12">
          <h1 className="text-right text-[clamp(42px,6.4vw,88px)] font-normal uppercase leading-[0.95] tracking-[-0.01em]">
            <span className="block">Let&apos;s work</span>
            <span className="flex items-center justify-end gap-[0.12em]">
             
              <span>Together</span>
            </span>
          </h1>

          <ul className="mt-12 flex justify-end gap-5 font-serif text-base font-semibold italic">
            {locations.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>

        {/* Form */}
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {sent ? (
            <div className="bg-[#1d1d1d] p-6 text-center">
              <CheckCircle2 className="mx-auto text-green-500" size={34} />
              <h2 className="mt-3 font-semibold">Thank you for your enquiry</h2>
              <p className="mt-2 text-sm text-[#aaa6a0]">
                This is currently a UI demo. Your enquiry has not been sent to
                the studio yet.
              </p>
              <button
                onClick={reset}
                className="mt-4 text-sm font-semibold text-[#ed7658]"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={submit}
              noValidate
              className="flex h-full flex-col"
            >
              <div className="space-y-5">
                {fields.map((f) => {
                  const id = `contact-${f.name}`;
                  const error = validate(f.name, values[f.name]);
                  const showError = (touched[f.name] || submitted) && error;
                  const base =
                    "w-full bg-[#222] px-3 text-sm text-white outline-none placeholder:text-[#555] focus:bg-[#272727] focus:ring-1 focus:ring-white/25";

                  return (
                    <div key={f.name}>
                      <label htmlFor={id} className="mb-2 block text-sm">
                        {f.label}
                      </label>
                      {f.textarea ? (
                        <textarea
                          id={id}
                          name={f.name}
                          value={values[f.name]}
                          onChange={update}
                          onBlur={blur}
                          placeholder={f.label}
                          aria-invalid={!!showError}
                          aria-describedby={`${id}-error`}
                          className={`${base} h-[140px] resize-none py-3`}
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
                          placeholder={f.label}
                          aria-invalid={!!showError}
                          aria-describedby={`${id}-error`}
                          className={`${base} h-[45px]`}
                        />
                      )}
                      <p
                        id={`${id}-error`}
                        className="mt-2.5 min-h-5 text-sm text-[#ff1a1a]"
                      >
                        {showError ? error : ""}
                      </p>
                    </div>
                  );
                })}
              </div>

              <button
                type="submit"
                className="group mt-12 inline-flex items-center gap-1.5 self-end text-xs font-medium lg:mt-auto"
              >
                Send
                <ArrowDownRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </button>
            </form>
          )}
        </div>

        {/* Contact details, bottom left */}
        <div className="lg:col-start-1 lg:row-start-2 lg:self-end">
          <address className="text-sm not-italic leading-[17px]">
            <a
              href={`mailto:${siteData.email}`}
              className="block hover:text-[#ed7658]"
            >
              {siteData.email}
            </a>
            <a href="tel:+97140000000" className="block hover:text-[#ed7658]">
              +971 4 000 0000
            </a>
            <a href="tel:+919000000000" className="block hover:text-[#ed7658]">
              +91 90000 00000
            </a>
            <span className="block">Business Bay, Dubai, UAE</span>
            <span className="block">Kasaragod / Kerala, India</span>
          </address>

          <p className="mt-4 text-xs text-[#aaa6a0]">
            A venture by Spaces &amp; Dimension ·{" "}
            <a
              href={siteData.parentUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#ed7658]"
            >
              spacesanddimension.com ↗
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}