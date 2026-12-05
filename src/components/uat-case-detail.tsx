"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Check, CircleCheck, ClipboardCheck, RotateCcw, X } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { uatCases } from "@/lib/mock-data";

export function UatCaseDetail({ testId }: { testId: string }) {
  const testCase = uatCases.find((item) => item.id === testId) ?? uatCases[0];
  const [checks, setChecks] = useState<boolean[]>(testCase.steps.map(() => false));
  const [status, setStatus] = useState(testCase.status);
  const completed = checks.filter(Boolean).length;

  return (
    <div className="space-y-6">
      <Link href="/uat" className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-indigo-700"><ArrowLeft size={14} /> UAT management</Link>
      <PageHeading title={testCase.title} description={`${testCase.id} · ${testCase.project} · Linked to ${testCase.changeRequestId}`} actions={<StatusBadge>{status}</StatusBadge>} />
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(270px,0.75fr)]">
        <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><div className="flex items-center gap-2"><ClipboardCheck size={16} className="text-indigo-700" /><h2 className="text-sm font-semibold text-slate-900">Acceptance checklist</h2></div><p className="mt-1 text-[11px] text-slate-500">Complete each step and record the outcome</p></div><span className="text-xs font-semibold tabular-nums text-slate-600">{completed}/{checks.length}</span></div>
          <div className="divide-y divide-slate-100">{testCase.steps.map((step, index) => <label key={step} className="flex cursor-pointer items-start gap-3 px-5 py-4 hover:bg-slate-50"><input type="checkbox" checked={checks[index]} onChange={(event) => setChecks((current) => current.map((checked, itemIndex) => itemIndex === index ? event.target.checked : checked))} className="mt-0.5 size-4 rounded border-slate-300 accent-indigo-700" /><span className="flex-1 text-xs leading-5 text-slate-700">{step}</span>{checks[index] && <Check size={14} className="mt-0.5 text-emerald-600" />}</label>)}</div>
          <div className="border-t border-slate-100 bg-slate-50/60 p-4"><div className="mb-2 flex items-center justify-between text-[10px] text-slate-500"><span>Checklist progress</span><span>{Math.round((completed / checks.length) * 100)}%</span></div><div className="h-1.5 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-indigo-600 transition-all" style={{ width: `${(completed / checks.length) * 100}%` }} /></div></div>
        </section>
        <div className="space-y-5">
          <section className="rounded-lg border border-slate-200 bg-white p-5"><h2 className="text-sm font-semibold text-slate-900">Test details</h2><p className="mt-3 text-xs leading-5 text-slate-600">{testCase.description}</p><div className="mt-5 space-y-3 border-t border-slate-100 pt-4"><div className="flex justify-between gap-3 text-[11px]"><span className="text-slate-500">Assigned tester</span><span className="font-medium text-slate-700">{testCase.tester}</span></div><div className="flex justify-between gap-3 text-[11px]"><span className="text-slate-500">Due date</span><span className="font-medium text-slate-700">{testCase.due}, 2025</span></div><div className="flex justify-between gap-3 text-[11px]"><span className="text-slate-500">Change request</span><Link href={`/change-requests/${testCase.changeRequestId}`} className="font-semibold text-indigo-700 hover:text-indigo-900">{testCase.changeRequestId}</Link></div></div></section>
          <section className="rounded-lg border border-slate-200 bg-white p-5"><h2 className="text-sm font-semibold text-slate-900">Record outcome</h2><p className="mt-1 text-[11px] text-slate-500">Choose the result for this test case.</p><div className="mt-4 grid grid-cols-2 gap-2"><Button variant="secondary" className="border-emerald-200 text-emerald-700 hover:bg-emerald-50" onClick={() => setStatus("Passed")}><CircleCheck size={14} /> Pass</Button><Button variant="secondary" className="border-rose-200 text-rose-700 hover:bg-rose-50" onClick={() => setStatus("Failed")}><X size={14} /> Fail</Button><Button variant="secondary" className="border-amber-200 text-amber-800 hover:bg-amber-50" onClick={() => setStatus("Blocked")}><RotateCcw size={14} /> Block</Button><Button variant="ghost" onClick={() => { setStatus("Not run"); setChecks(testCase.steps.map(() => false)); }}>Reset</Button></div></section>
          <div className="rounded-md border border-slate-200 bg-slate-50 px-4 py-3 text-[10px] leading-4 text-slate-500">Checklist and outcome changes are held in memory and reset on refresh.</div>
        </div>
      </div>
    </div>
  );
}