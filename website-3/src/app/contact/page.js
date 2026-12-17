"use client";
import { useState } from "react";
import { Mail, MapPin, Phone, CheckCircle2 } from "lucide-react";
import PageIntro from "@/components/common/PageIntro";
import { siteData } from "@/data/siteData";

export default function ContactPage() {
  const [form,setForm]=useState({studio:"",email:"",type:"",brief:""});
  const [sent,setSent]=useState(false);
  const update=e=>setForm(v=>({...v,[e.target.name]:e.target.value}));
  const submit=e=>{e.preventDefault();setSent(true);};
  return <section className="container-main page-section">
    <PageIntro title="Contact" description="Let's visualize your next project." centered/>
    <div className="mx-auto mt-10 grid max-w-[1050px] gap-5 lg:grid-cols-[1.5fr_.8fr]">
      <div className="dark-card rounded-xl p-6 md:p-7"><h2 className="text-xl font-semibold">Project Inquiry Form</h2>
        {sent?<div className="mt-8 rounded-lg border border-green-900 bg-green-950/30 p-6 text-center"><CheckCircle2 className="mx-auto text-green-500" size={34}/><h3 className="mt-3 font-semibold">Thank you for your enquiry</h3><p className="mt-2 text-sm text-[#aaa6a0]">This is currently a UI demo. Your enquiry has not been sent to the studio yet.</p><button onClick={()=>setSent(false)} className="mt-4 text-sm font-semibold text-[#ed7658]">Send another enquiry</button></div>:
        <form onSubmit={submit} className="mt-5 space-y-4"><input className="form-control" name="studio" value={form.studio} onChange={update} required placeholder="Studio / Name"/><input className="form-control" type="email" name="email" value={form.email} onChange={update} required placeholder="Work Email"/><select className="form-control" name="type" value={form.type} onChange={update} required><option value="">Project Type</option><option>Interior Visualization</option><option>Exterior & Architecture</option><option>3D Walkthrough & Animation</option><option>Concept & Mood Visuals</option><option>Other</option></select><textarea className="form-control" rows={5} name="brief" value={form.brief} onChange={update} placeholder="Brief / CAD or Model Notes"/><button className="w-full rounded-lg bg-[#e65332] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#c94327]">Send Inquiry →</button></form>}
      </div>
      <aside className="dark-card rounded-xl p-6 md:p-7"><h2 className="text-sm font-bold uppercase tracking-wide">Studio Locations</h2><div className="mt-5 border-t border-white/10 pt-4"><h3 className="text-sm font-semibold">Dubai</h3><p className="mt-2 text-sm leading-6 text-[#aaa6a0]">Business Bay, Dubai, UAE<br/>+971 4 000 0000</p></div><div className="mt-5 border-t border-white/10 pt-4"><h3 className="text-sm font-semibold">India</h3><p className="mt-2 text-sm leading-6 text-[#aaa6a0]">Kozhikode / Kerala, India<br/>+91 90000 00000</p></div><div className="mt-5 border-t border-white/10 pt-4"><h3 className="text-sm font-semibold">Direct Inquiries</h3><a href={`mailto:${siteData.email}`} className="mt-2 inline-flex items-center gap-2 text-sm text-[#aaa6a0] hover:text-[#ed7658]"><Mail size={15}/>{siteData.email}</a></div><div className="mt-5 border-t border-white/10 pt-4"><p className="text-xs text-[#aaa6a0]">A venture by Spaces & Dimension</p><a href={siteData.parentUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm text-[#ed7658]">spacesanddimension.com <ArrowUpRightIcon/></a></div></aside>
    </div>
  </section>;
}
function ArrowUpRightIcon(){return <span aria-hidden="true">↗</span>;}
