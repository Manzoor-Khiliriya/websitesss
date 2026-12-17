"use client";
import { useState } from "react";
import { MapPin, Phone, Mail, ExternalLink, CheckCircle2 } from "lucide-react";
import PageIntro from "@/components/common/PageIntro";
import { siteData } from "@/data/siteData";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", location: "", property: "", notes: "" });
  const [sent, setSent] = useState(false);
  const update = (e) => setForm(v => ({ ...v, [e.target.name]: e.target.value }));
  const submit = (e) => { e.preventDefault(); setSent(true); };
  return <section className="container-main page-section">
    <PageIntro eyebrow="GET IN TOUCH" title="Let's Design Your Space" description="Get in touch for bespoke residential & commercial interior design in India." centered/>
    <div className="mt-10 grid gap-6 lg:grid-cols-2">
      <div className="rounded-xl border border-[#e5dfd6] bg-white p-6 shadow-sm md:p-7">
        <h2 className="text-xl font-bold">Project Inquiry Form</h2>
        {sent ? <div className="mt-8 rounded-lg bg-green-50 p-6 text-center"><CheckCircle2 className="mx-auto text-green-600" size={36}/><h3 className="mt-3 font-semibold">Thank you for your enquiry</h3><p className="mt-2 text-sm text-[#625e58]">This is currently a UI demo. The enquiry has not been sent to the studio yet.</p><button onClick={() => setSent(false)} className="mt-4 text-sm font-semibold text-[#bd4828]">Submit another enquiry</button></div> :
        <form onSubmit={submit} className="mt-5 space-y-4">
          <input className="form-control" required name="name" value={form.name} onChange={update} placeholder="Your Name & Phone / WhatsApp"/>
          <input className="form-control" required name="location" value={form.location} onChange={update} placeholder="City / Location (Kerala / India)"/>
          <select className="form-control" required name="property" value={form.property} onChange={update}><option value="">Property Type (Villa / Apartment / Commercial)</option><option>Villa</option><option>Apartment</option><option>Commercial</option><option>Other</option></select>
          <textarea className="form-control" rows={4} name="notes" value={form.notes} onChange={update} placeholder="Approximate Sq. Ft. & Notes"/>
          <button className="w-full rounded-lg bg-[#ed4e24] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#cf421c]">Book Consultation →</button>
        </form>}
      </div>
      <div className="rounded-xl border border-[#e5dfd6] bg-white p-6 shadow-sm md:p-7">
        <h2 className="text-sm font-bold uppercase tracking-wide">Studio Location</h2>
        <p className="mt-4 text-xs font-semibold text-[#77736e]">KERALA, INDIA</p>
        <p className="mt-1 text-sm leading-6">Spaces & Dimension,<br/>2nd Floor, Hi-Lite Business Park,<br/>Kozhikode, Kerala, India</p>
        <div className="mt-5 space-y-4 text-sm">
          <div><p className="text-xs text-[#77736e]">Phone / WhatsApp</p>{siteData.phones.map(p => <a key={p} href={`tel:${p.replaceAll(" ","")}`} className="mt-1 block">{p}</a>)}</div>
          <div><p className="text-xs text-[#77736e]">Email</p><a href={`mailto:${siteData.email}`} className="mt-1 block">{siteData.email}</a></div>
        </div>
        <hr className="my-6 border-[#e9e4dc]"/>
        <h3 className="text-sm font-bold uppercase">Parent Brand</h3>
        <p className="mt-2 text-sm font-semibold">A venture by Spaces & Dimension</p>
        <a href={siteData.parentUrl} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-sm text-[#bd4828]">spacesanddimension.com <ExternalLink size={13}/></a>
        <p className="mt-3 text-xs leading-5 text-[#625e58]">Serving Kozhikode, Kochi, Bengaluru & across South India.</p>
        <div className="mt-5 flex items-center gap-2 text-[#df4e27]"><MapPin size={20}/><span className="text-xs text-[#625e58]">{siteData.location}</span></div>
      </div>
    </div>
  </section>;
}
