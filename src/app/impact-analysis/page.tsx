"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Activity, ArrowRight, Boxes, ChevronRight, CircleAlert, Network, Search, ShieldCheck } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { StatusBadge } from "@/components/status-badge";
import { fieldClassName } from "@/components/dialog";
import { impactAssessments } from "@/lib/mock-data";

export default function ImpactAnalysisPage() {
  const [selectedId, setSelectedId] = useState(impactAssessments[0].id);
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState("All risk levels");
  const visibleAssessments = useMemo(() => impactAssessments
    .filter((assessment) => `${assessment.id} ${assessment.title} ${assessment.project} ${assessment.owner}`.toLowerCase().includes(search.toLowerCase()))
    .filter((assessment) => riskFilter === "All risk levels" || assessment.risk === riskFilter), [search, riskFilter]);
  const selected = visibleAssessments.find((assessment) => assessment.id === selectedId) ?? visibleAssessments[0];

  return (
    <div className="space-y-6">
      <PageHeading title="Impact Analysis" description="Understand affected systems, dependencies, and risk before changes move forward." />
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[
        { label: "Assessments in queue", value: impactAssessments.length, icon: Activity, tone: "bg-indigo-50 text-indigo-700" },
        { label: "High-risk changes", value: impactAssessments.filter((item) => item.risk === "High").length, icon: CircleAlert, tone: "bg-rose-50 text-rose-700" },
        { label: "Modules affected", value: new Set(impactAssessments.flatMap((item) => item.modules)).size, icon: Boxes, tone: "bg-sky-50 text-sky-700" },
        { label: "Assessments complete", value: impactAssessments.filter((item) => item.status === "Complete").length, icon: ShieldCheck, tone: "bg-emerald-50 text-emerald-700" },
      ].map(({ label, value, icon: Icon, tone }) => <div key={label} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4"><span className={`flex size-9 items-center justify-center rounded-md ${tone}`}><Icon size={17} /></span><div><div className="text-[19px] font-bold leading-none text-slate-900">{value}</div><div className="mt-1 text-[10px] text-slate-500">{label}</div></div></div>)}</section>
      <section className="grid min-h-[570px] gap-5 xl:grid-cols-[minmax(300px,0.82fr)_minmax(0,1.55fr)]">
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          <div className="border-b border-slate-100 p-4"><div className="mb-3"><h2 className="text-sm font-semibold text-slate-900">Assessment queue</h2><p className="mt-0.5 text-[11px] text-slate-500">Select a request to inspect its footprint</p></div><div className="flex gap-2"><label className="relative min-w-0 flex-1"><Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" /><input aria-label="Search assessments" className={`${fieldClassName} pl-8`} placeholder="Search assessments" value={search} onChange={(event) => setSearch(event.target.value)} /></label><select aria-label="Filter by risk" className={`${fieldClassName} w-auto min-w-[125px]`} value={riskFilter} onChange={(event) => setRiskFilter(event.target.value)}><option>All risk levels</option><option>High</option><option>Medium</option><option>Low</option></select></div></div>
          <div className="divide-y divide-slate-100">{visibleAssessments.map((assessment) => <button key={assessment.id} onClick={() => setSelectedId(assessment.id)} className={`w-full px-4 py-4 text-left transition-colors ${selected?.id === assessment.id ? "bg-indigo-50/70" : "hover:bg-slate-50"}`}><div className="flex items-start justify-between gap-2"><div className="min-w-0"><div className="text-[10px] font-semibold text-indigo-700">{assessment.id} <span className="font-normal text-slate-400">· {assessment.project}</span></div><div className="mt-1 truncate text-xs font-semibold text-slate-800">{assessment.title}</div></div><ChevronRight size={15} className={`mt-1 shrink-0 ${selected?.id === assessment.id ? "text-indigo-700" : "text-slate-300"}`} /></div><div className="mt-3 flex items-center justify-between"><StatusBadge>{assessment.status}</StatusBadge><span className="text-[10px] text-slate-500">{assessment.updated}</span></div></button>)}</div>
          {visibleAssessments.length === 0 && <div className="p-8 text-center text-xs text-slate-500">No assessments match your filters.</div>}
        </div>
        {selected ? <div className="space-y-5">
          <section className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6"><div className="flex flex-wrap items-start justify-between gap-3"><div><div className="text-[10px] font-semibold uppercase tracking-[0.8px] text-indigo-700">{selected.id} · {selected.project}</div><h2 className="mt-1.5 text-lg font-bold tracking-[-0.3px] text-slate-900">{selected.title}</h2><p className="mt-1 text-[11px] text-slate-500">Assessment owner: {selected.owner} · Updated {selected.updated}</p></div><div className="flex gap-2"><StatusBadge>{selected.status}</StatusBadge><StatusBadge>{selected.risk} risk</StatusBadge></div></div><div className="mt-5 rounded-md border border-slate-100 bg-slate-50/70 p-4"><div className="flex items-center gap-2 text-xs font-semibold text-slate-800"><Activity size={14} className="text-indigo-700" />Impact summary</div><p className="mt-2 text-xs leading-5 text-slate-600">{selected.summary}</p></div></section>
          <div className="grid gap-5 md:grid-cols-2">
            <TagList title="Affected modules" items={selected.modules} icon={Boxes} />
            <TagList title="Affected components" items={selected.components} icon={Network} mono />
            <section className="rounded-lg border border-slate-200 bg-white p-5 md:col-span-2"><div className="mb-4 flex items-center gap-2"><Network size={15} className="text-slate-400" /><h3 className="text-xs font-semibold text-slate-900">Dependencies & coordination</h3></div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{selected.dependencies.map((dependency, index) => <div key={dependency} className="flex items-start gap-2.5 rounded-md border border-slate-100 p-3"><span className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-[9px] font-bold ${index === 0 && selected.risk === "High" ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"}`}>{index + 1}</span><div><div className="text-[11px] font-medium text-slate-700">{dependency}</div><div className="mt-1 text-[10px] text-slate-400">{index === 0 && selected.risk === "High" ? "Confirm readiness" : "Dependency identified"}</div></div></div>)}</div></section>
          </div>
          <div className="flex items-center justify-between rounded-md border border-slate-200 bg-white px-4 py-3"><span className="text-[11px] text-slate-500">This assessment is static demonstration data.</span><Link href={`/change-requests/${selected.id}`} className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-700 hover:text-indigo-900">Open change request <ArrowRight size={13} /></Link></div>
        </div> : <div className="flex items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white text-xs text-slate-500">Choose an assessment from the queue.</div>}
      </section>
    </div>
  );
}

function TagList({ title, items, icon: Icon, mono = false }: { title: string; items: string[]; icon: typeof Boxes; mono?: boolean }) {
  return <section className="rounded-lg border border-slate-200 bg-white p-5"><div className="mb-4 flex items-center gap-2"><Icon size={15} className="text-slate-400" /><h3 className="text-xs font-semibold text-slate-900">{title}</h3></div><div className="space-y-2">{items.map((item) => <div key={item} className={`rounded-md border border-slate-100 bg-slate-50/60 px-3 py-2 text-[11px] text-slate-700 ${mono ? "font-mono" : "font-medium"}`}>{item}</div>)}</div></section>;
}