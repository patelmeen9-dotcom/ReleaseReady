"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Check, CircleAlert, ClipboardCheck, FileText, GitPullRequest, ShieldCheck } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { changeRequests, type ChangeRequest } from "@/lib/mock-data";

export default function ChangeRequestDetailPage() {
  const { requestId } = useParams<{ requestId: string }>();
  const [localRequest, setLocalRequest] = useState<ChangeRequest | null>(null);
  const request = localRequest ?? changeRequests.find((item) => item.id === requestId) ?? changeRequests[0];
  const [status, setStatus] = useState(request.status);
  const steps = ["Submitted", "Impact assessment", "Review", "UAT", "Approved"];
  const activeStep = status === "Approved" ? 4 : status === "UAT in progress" ? 3 : status === "In review" ? 2 : status === "Impact assessment" ? 1 : 0;
  useEffect(() => {
    const stored = sessionStorage.getItem(`release-ready:cr:${requestId}`);
    setLocalRequest(stored ? JSON.parse(stored) as ChangeRequest : null);
  }, [requestId]);

  useEffect(() => {
    setStatus(request.status);
  }, [request.id, request.status]);

  return (
    <div className="space-y-6">
      <Link href="/change-requests" className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-indigo-700"><ArrowLeft size={14} /> All change requests</Link>
      <PageHeading title={request.title} description={`${request.id} · ${request.project}`} actions={<><Button variant="secondary" asChild><Link href="/impact-analysis"><ShieldCheck size={15} /> Impact analysis</Link></Button>{status !== "Approved" ? <Button onClick={() => setStatus("Approved")}><Check size={15} /> Approve request</Button> : <Button variant="subtle" disabled><Check size={15} /> Approved</Button>}</>} />
      <section className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-2"><StatusBadge>{status}</StatusBadge><StatusBadge>{request.priority} priority</StatusBadge></div><div className="flex items-center gap-1.5 text-[11px] text-slate-500"><CalendarDays size={13} />Created {request.created}</div></div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">{[
          { label: "Requested by", value: request.requester, initials: request.initials },
          { label: "Project", value: request.project },
          { label: "Last updated", value: request.updated },
          { label: "UAT status", value: request.uat.split("·")[0].trim() },
        ].map((item) => <div key={item.label}><div className="text-[10px] font-medium text-slate-400">{item.label}</div><div className="mt-1.5 flex items-center gap-2 text-xs font-semibold text-slate-700">{item.initials && <span className="flex size-6 items-center justify-center rounded-full bg-slate-100 text-[8px] font-bold text-slate-600">{item.initials}</span>}{item.value}</div></div>)}</div>
        <div className="mt-6 border-t border-slate-100 pt-5"><div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.8px] text-slate-400">Request lifecycle</div><div className="grid grid-cols-5">{steps.map((step, index) => <div key={step} className="relative flex flex-col items-center text-center"><div className={`z-10 flex size-7 items-center justify-center rounded-full border-2 ${index <= activeStep ? "border-indigo-700 bg-indigo-700 text-white" : "border-slate-200 bg-white text-slate-400"}`}>{index < activeStep ? <Check size={13} /> : <span className="text-[10px] font-bold">{index + 1}</span>}</div><span className={`mt-2 text-[9px] font-medium sm:text-[10px] ${index <= activeStep ? "text-slate-700" : "text-slate-400"}`}>{step}</span>{index < steps.length - 1 && <span className={`absolute left-1/2 top-3.5 h-px w-full ${index < activeStep ? "bg-indigo-600" : "bg-slate-200"}`} />}</div>)}</div></div>
      </section>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.8fr)]">
        <div className="space-y-4">
          <DetailSection icon={FileText} title="Business justification" content={request.justification} />
          <DetailSection icon={GitPullRequest} title="Proposed changes" content={request.proposed} />
          <DetailSection icon={ShieldCheck} title="Impact summary" content={request.impact} />
        </div>
        <div className="space-y-4">
          <section className="rounded-lg border border-slate-200 bg-white p-5"><div className="flex items-center gap-2"><span className="flex size-8 items-center justify-center rounded-md bg-sky-50 text-sky-700"><ClipboardCheck size={16} /></span><h2 className="text-sm font-semibold text-slate-900">UAT status</h2></div><p className="mt-4 text-xs leading-5 text-slate-600">{request.uat}</p><Link href="/uat" className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-700 hover:text-indigo-900">Open UAT management <ArrowRight size={13} /></Link></section>
          <section className="rounded-lg border border-amber-200 bg-amber-50/70 p-5"><div className="flex items-center gap-2 text-amber-800"><CircleAlert size={16} /><h2 className="text-xs font-semibold">Review considerations</h2></div><p className="mt-2 text-[11px] leading-5 text-amber-900/80">Confirm downstream owners have reviewed the impact summary and that UAT evidence is attached before scheduling release.</p></section>
          <section className="rounded-lg border border-slate-200 bg-white p-5"><h2 className="text-xs font-semibold text-slate-900">Recent activity</h2><div className="mt-4 border-l border-slate-200 pl-4"><div className="relative text-[11px] leading-5 text-slate-600"><span className="absolute -left-[21px] top-1.5 size-2 rounded-full bg-indigo-500 ring-4 ring-white" /><span className="font-semibold text-slate-800">{request.requester}</span> updated the request <span className="block text-[10px] text-slate-400">{request.updated}</span></div></div></section>
        </div>
      </div>
    </div>
  );
}

function DetailSection({ icon: Icon, title, content }: { icon: typeof FileText; title: string; content: string }) {
  return <section className="rounded-lg border border-slate-200 bg-white p-5"><div className="mb-3 flex items-center gap-2"><Icon size={15} className="text-slate-400" /><h2 className="text-sm font-semibold text-slate-900">{title}</h2></div><p className="text-xs leading-6 text-slate-600">{content}</p></section>;
}