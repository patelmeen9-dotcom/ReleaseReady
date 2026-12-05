"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Check, CircleAlert, CircleCheck, ClipboardCheck, Search, X } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { StatusBadge } from "@/components/status-badge";
import { fieldClassName } from "@/components/dialog";
import { uatCases } from "@/lib/mock-data";

export default function UatPage() {
  const [status, setStatus] = useState("All test statuses");
  const [search, setSearch] = useState("");
  const visibleCases = useMemo(() => uatCases
    .filter((testCase) => `${testCase.id} ${testCase.changeRequestId} ${testCase.title} ${testCase.project} ${testCase.tester}`.toLowerCase().includes(search.toLowerCase()))
    .filter((testCase) => status === "All test statuses" || testCase.status === status), [search, status]);

  return (
    <div className="space-y-6">
      <PageHeading title="UAT Management" description="Plan and track acceptance testing with clear ownership and evidence." />
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">{[
        { label: "Total test cases", value: uatCases.length, icon: ClipboardCheck, tone: "bg-indigo-50 text-indigo-700" },
        { label: "Passed", value: uatCases.filter((item) => item.status === "Passed").length, icon: CircleCheck, tone: "bg-emerald-50 text-emerald-700" },
        { label: "Failed or blocked", value: uatCases.filter((item) => item.status === "Failed" || item.status === "Blocked").length, icon: CircleAlert, tone: "bg-rose-50 text-rose-700" },
        { label: "Not run", value: uatCases.filter((item) => item.status === "Not run").length, icon: X, tone: "bg-slate-100 text-slate-600" },
      ].map(({ label, value, icon: Icon, tone }) => <div key={label} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4"><span className={`flex size-9 items-center justify-center rounded-md ${tone}`}><Icon size={17} /></span><div><div className="text-[19px] font-bold leading-none text-slate-900">{value}</div><div className="mt-1 text-[10px] text-slate-500">{label}</div></div></div>)}</section>
      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center"><div><h2 className="text-sm font-semibold text-slate-900">Test cases <span className="ml-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">{visibleCases.length}</span></h2><p className="mt-0.5 text-[11px] text-slate-500">Acceptance scenarios across active change requests</p></div><div className="flex flex-wrap gap-2"><label className="relative"><Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" /><input aria-label="Search UAT cases" className={`${fieldClassName} w-full pl-8 sm:w-[210px]`} placeholder="Search test cases" value={search} onChange={(event) => setSearch(event.target.value)} /></label><select aria-label="Filter test cases by status" className={`${fieldClassName} w-auto min-w-[145px]`} value={status} onChange={(event) => setStatus(event.target.value)}><option>All test statuses</option><option>Passed</option><option>Failed</option><option>Blocked</option><option>Not run</option></select></div></div>
        <div className="table-scroll"><table className="w-full text-left"><thead><tr className="border-b border-slate-100 bg-slate-50/60 text-[10px] font-semibold uppercase tracking-[0.7px] text-slate-400"><th className="px-5 py-3">Test case</th><th className="px-4 py-3">Change request</th><th className="px-4 py-3">Assigned tester</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Due date</th><th className="px-4 py-3" /></tr></thead><tbody className="divide-y divide-slate-100">{visibleCases.map((testCase) => <tr key={testCase.id} className="group hover:bg-slate-50/70"><td className="px-5 py-3.5"><Link href={`/uat/${testCase.id}`} className="block min-w-[250px]"><span className="text-[10px] font-semibold text-indigo-700">{testCase.id} <span className="font-normal text-slate-400">· {testCase.project}</span></span><span className="mt-0.5 block truncate text-xs font-medium text-slate-800 group-hover:text-indigo-800">{testCase.title}</span></Link></td><td className="px-4 py-3.5"><Link href={`/change-requests/${testCase.changeRequestId}`} className="text-[11px] font-semibold text-indigo-700 hover:text-indigo-900">{testCase.changeRequestId}</Link></td><td className="px-4 py-3.5"><div className="flex items-center gap-2 whitespace-nowrap"><span className="flex size-6 items-center justify-center rounded-full bg-slate-100 text-[8px] font-bold text-slate-600">{testCase.initials}</span><span className="text-[11px] text-slate-600">{testCase.tester}</span></div></td><td className="px-4 py-3.5"><StatusBadge>{testCase.status}</StatusBadge></td><td className="whitespace-nowrap px-4 py-3.5 text-[11px] text-slate-500">{testCase.due}</td><td className="px-4 py-3.5"><Link href={`/uat/${testCase.id}`} aria-label={`Open ${testCase.id}`} className="text-slate-400 hover:text-indigo-700"><ArrowRight size={15} /></Link></td></tr>)}</tbody></table></div>
        {visibleCases.length === 0 && <div className="p-12 text-center text-sm text-slate-500">No test cases match these filters.</div>}
      </section>
      <div className="flex items-center gap-2 rounded-md border border-indigo-100 bg-indigo-50/70 px-4 py-3 text-[11px] text-indigo-900"><Check size={14} className="shrink-0 text-indigo-700" /><span>UAT results are kept in local page state for this prototype; no test evidence is sent to a service.</span></div>
    </div>
  );
}