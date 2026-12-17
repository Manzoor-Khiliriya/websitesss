
"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import PageHero from "@/components/common/PageHero";
import SectionHeading from "@/components/common/SectionHeading";
import { siteData } from "@/data/siteData";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // API integration will be added later.
    console.log("Contact enquiry:", form);
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        eyebrow="GET IN TOUCH"
        title="Let's talk about your next space."
        description="Have an idea, a project or simply a question? We'd love to hear from you."
        image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85"
      />

      <section id="page-content" className="section-padding">
        <div className="container-main grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">

          <div>
            <SectionHeading
              eyebrow="CONTACT SANDS STUDIO"
              title="Start a conversation."
              description="Tell us what you have in mind. Our team would be happy to discuss your interior design requirements."
            />

            <div className="mt-12 space-y-9">

              <div className="flex gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F36B32]/10 text-[#F36B32]">
                  <Mail size={21} />
                </span>
                <div>
                  <h3 className="font-semibold">Email Us</h3>
                  <a
                    href={`mailto:${siteData.contact.email}`}
                    className="mt-2 block text-sm text-[#77736E] hover:text-[#F36B32]"
                  >
                    {siteData.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F36B32]/10 text-[#F36B32]">
                  <Phone size={21} />
                </span>
                <div>
                  <h3 className="font-semibold">Call Us</h3>
                  <a
                    href={`tel:${siteData.contact.phone}`}
                    className="mt-2 block text-sm text-[#77736E] hover:text-[#F36B32]"
                  >
                    {siteData.contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F36B32]/10 text-[#F36B32]">
                  <MapPin size={21} />
                </span>
                <div>
                  <h3 className="font-semibold">Visit Us</h3>
                  <p className="mt-2 text-sm text-[#77736E]">
                    {siteData.contact.address}
                  </p>
                </div>
              </div>

            </div>
          </div>

          <div className="bg-white p-7 shadow-sm md:p-12">
            <h2 className="text-2xl font-semibold">
              Tell us about your project.
            </h2>

            <p className="mt-3 text-sm text-[#77736E]">
              Fill in the details below and we'll get back to you.
            </p>

            {submitted ? (
              <div className="mt-12 rounded-xl bg-green-50 p-8 text-center">
                <CheckCircle2
                  size={42}
                  className="mx-auto text-green-600"
                />
                <h3 className="mt-5 text-xl font-semibold">
                  Enquiry captured in this demo
                </h3>
                <p className="mt-3 text-sm text-gray-600">
                  The form is not connected to the backend yet. Your
                  information has not been sent.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm font-semibold text-[#F36B32]"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-9 space-y-7">

                <div className="grid gap-7 md:grid-cols-2">
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name *"
                    className="form-input"
                  />

                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email address *"
                    className="form-input"
                  />
                </div>

                <div className="grid gap-7 md:grid-cols-2">
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Phone number"
                    className="form-input"
                  />

                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="form-input"
                  >
                    <option value="">Select a service</option>
                    <option>Residential Interiors</option>
                    <option>Commercial Interiors</option>
                    <option>Interior Consultation</option>
                    <option>Other</option>
                  </select>
                </div>

                <textarea
                  required
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell us about your project *"
                  className="form-input resize-none"
                />

                <button
                  type="submit"
                  className="inline-flex items-center gap-3 rounded-full bg-[#F36B32] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#dc5824]"
                >
                  Send Enquiry <ArrowUpRight size={18} />
                </button>

              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
