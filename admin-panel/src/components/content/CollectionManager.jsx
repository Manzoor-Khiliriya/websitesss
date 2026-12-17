"use client";

import { useMemo, useState } from "react";
import SiteSelect from "@/components/common/SiteSelect";
import useSelectedSite from "@/hooks/useSelectedSite";

const emptyProject = { title:"", slug:"", category:"", location:"", description:"", image:"", videoUrl:"", featured:false, published:false, sortOrder:0 };
const emptyService = { title:"", slug:"", number:"", description:"", image:"", videoUrl:"", published:false, sortOrder:0 };
const emptyReview = { clientName:"", clientRole:"", company:"", quote:"", projectType:"", image:"", rating:5, published:false, sortOrder:0 };

const configs = {
  projects: { title:"Works / Projects", singular:"Project", empty:emptyProject, fields:[
    ["title","Project title","text",true],["slug","URL slug","text",true],["category","Category","text",true],["location","Location","text"],["image","Cover image URL (Cloudinary)","url",true],["videoUrl","Video URL","url"],["description","Description","textarea"],["sortOrder","Display order","number"]
  ], toggles:["featured","published"] },
  services: { title:"Services", singular:"Service", empty:emptyService, fields:[
    ["title","Service title","text",true],["slug","URL slug","text",true],["number","Number (e.g. 01)","text"],["image","Image URL (Cloudinary)","url"],["videoUrl","Video URL","url"],["description","Description","textarea",true],["sortOrder","Display order","number"]
  ], toggles:["published"] },
  reviews: { title:"Client Stories", singular:"Review", empty:emptyReview, fields:[
    ["clientName","Client name","text",true],["clientRole","Client role","text"],["company","Company / Studio","text"],["projectType","Project type","text"],["image","Client / project image URL","url"],["rating","Rating (1–5)","number"],["quote","Review text","textarea",true],["sortOrder","Display order","number"]
  ], toggles:["published"] },
};

export default function CollectionManager({ kind, useList, useCreate, useUpdate, useDelete }) {
  const config = configs[kind];
  const { sites, site, siteId, select, isLoading: sitesLoading } = useSelectedSite();
  const query = useList(siteId, { skip: !siteId });
  const [createItem, createState] = useCreate();
  const [updateItem, updateState] = useUpdate();
  const [deleteItem] = useDelete();
  const [editing,setEditing] = useState(null);
  const [form,setForm] = useState(config.empty);
  const [search,setSearch] = useState("");
  const [error,setError] = useState("");

  const items = query.data?.[kind] || query.data?.data?.[kind] || [];
  const filtered = useMemo(() => items.filter(item => JSON.stringify(item).toLowerCase().includes(search.toLowerCase())),[items,search]);

  const openNew = () => { setEditing("new"); setForm(config.empty); setError(""); };
  const openEdit = item => { setEditing(item._id); setForm({...config.empty,...item}); setError(""); };
  const change = (key,value) => setForm(current => ({...current,[key]:value}));
  const save = async event => {
    event.preventDefault(); setError("");
    if (!siteId) return setError("Select a website first.");
    const payload = {...form,site:siteId};
    try {
      if(editing === "new") await createItem(payload).unwrap();
      else await updateItem({id:editing,...payload}).unwrap();
      setEditing(null);
    } catch(err) { setError(err?.data?.message || "Unable to save. Please check the required fields."); }
  };
  const remove = async id => {
    if(!window.confirm("Delete this item? This cannot be undone.")) return;
    try { await deleteItem(id).unwrap(); } catch(err) { setError(err?.data?.message || "Unable to delete item."); }
  };

  if(sitesLoading) return <div className="p-8 text-sm text-slate-500">Loading websites…</div>;

  return <div className="space-y-6">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div><p className="text-xs font-semibold uppercase tracking-[.16em] text-orange-600">Website content</p><h1 className="mt-1 text-2xl font-bold text-slate-900">{config.title}</h1><p className="mt-1 text-sm text-slate-500">Manage {config.title.toLowerCase()} separately for each website.</p></div>
      <button onClick={openNew} className="rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700">+ Add {config.singular}</button>
    </div>
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <label className="mb-2 block text-xs font-semibold text-slate-500">MANAGE WEBSITE</label>
      <SiteSelect sites={sites} value={siteId} onChange={select}/>
      {site && <p className="mt-2 text-xs text-slate-500">Editing content for <strong>{site.name}</strong></p>}
    </div>
    <div className="flex flex-col gap-3 sm:flex-row">
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={`Search ${config.title.toLowerCase()}…`} className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-orange-400"/>
      <span className="self-center whitespace-nowrap text-sm text-slate-500">{filtered.length} items</span>
    </div>
    {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
    {query.isLoading ? <p className="py-10 text-center text-sm text-slate-500">Loading content…</p> :
      !siteId ? <p className="rounded-xl border border-dashed p-10 text-center text-sm text-slate-500">Select a website to manage its content.</p> :
      filtered.length === 0 ? <p className="rounded-xl border border-dashed p-10 text-center text-sm text-slate-500">No {config.title.toLowerCase()} yet. Add your first one.</p> :
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{filtered.map(item=><article key={item._id} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {item.image && <img src={item.image} alt={item.title || item.clientName || "Content image"} className="h-44 w-full object-cover"/>}
        <div className="space-y-3 p-4"><div className="flex items-start justify-between gap-3"><div><h2 className="font-semibold text-slate-900">{item.title || item.clientName}</h2><p className="mt-1 text-xs text-slate-500">{item.category || item.company || item.projectType || item.slug}</p></div><span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${item.published?"bg-green-50 text-green-700":"bg-amber-50 text-amber-700"}`}>{item.published?"Published":"Draft"}</span></div>
        <p className="line-clamp-3 text-sm text-slate-600">{item.description || item.quote || item.clientRole}</p>
        <div className="flex justify-end gap-2 border-t border-slate-100 pt-3"><button onClick={()=>openEdit(item)} className="rounded-md border px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">Edit</button><button onClick={()=>remove(item._id)} className="rounded-md border border-red-100 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50">Delete</button></div>
        </div></article>)}</div>}
    {editing !== null && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"><div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
      <div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-bold text-slate-900">{editing==="new"?"Add": "Edit"} {config.singular}</h2><button onClick={()=>setEditing(null)} className="text-2xl text-slate-400">×</button></div>
      <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
        {config.fields.map(([key,label,type,required])=><label key={key} className={type==="textarea"?"sm:col-span-2":""}><span className="mb-1.5 block text-xs font-semibold text-slate-600">{label}{required?" *":""}</span>{type==="textarea"?<textarea required={!!required} rows={4} value={form[key]||""} onChange={e=>change(key,e.target.value)} className="w-full rounded-lg border border-slate-200 p-3 text-sm outline-none focus:border-orange-400"/>:<input required={!!required} type={type} min={type==="number"?0:undefined} value={form[key]??(type==="number"?0:"")} onChange={e=>change(key,type==="number"?Number(e.target.value):e.target.value)} className="w-full rounded-lg border border-slate-200 p-3 text-sm outline-none focus:border-orange-400"/>}</label>)}
        {config.toggles.map(key=><label key={key} className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={!!form[key]} onChange={e=>change(key,e.target.checked)} className="h-4 w-4 accent-orange-600"/>{key==="published"?"Published on website":"Feature on homepage"}</label>)}
        <div className="flex justify-end gap-2 border-t border-slate-100 pt-4 sm:col-span-2"><button type="button" onClick={()=>setEditing(null)} className="rounded-lg border px-4 py-2 text-sm">Cancel</button><button disabled={createState.isLoading||updateState.isLoading} className="rounded-lg bg-orange-600 px-5 py-2 text-sm font-semibold text-white disabled:opacity-50">{createState.isLoading||updateState.isLoading?"Saving…":"Save"}</button></div>
      </form>
    </div></div>}
  </div>;
}
