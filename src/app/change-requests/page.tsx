"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowDownUp, ArrowRight, Download, Plus, Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/page-heading";
import { StatusBadge } from "@/components/status-badge";
import { Dialog, fieldClassName, FormField, textareaClassName } from "@/components/dialog";
import { changeRequests as initialRequests, projects, type ChangeRequest } from "@/lib/mock-data";

export default function ChangeRequestsPage() {
  const [requests, setRequests] = useState(initialRequests);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [priority, setPriority] = useState("All priorities");
  const [projectId, setProjectId] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [ascending, setAscending] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setSearch(params.get("search") ?? "");
    setProjectId(params.get("project") ?? "");
    setDialogOpen(params.get("create") === "1");
  }, []);

  const visibleRequests = useMemo(() => requests
    .filter((request) => `${request.id} ${request.title} ${request.project} ${request.requester}`.toLowerCase().includes(search.toLowerCase()))
    .filter((request) => !projectId || request.projectId === projectId)
    .filter((request) => status === "All statuses" || request.status === status)
    .filter((request) => priority === "All priorities" || request.priority === priority)
    .sort((left, right) => ascending ? left.id.localeCompare(right.id) : right.id.localeCompare(left.id)), [requests, search, projectId, status, priority, ascending]);

  function createRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const title = String(formData.get("title") ?? "").trim();
    if (!title) return;
    const project = projects.find((item) => item.id === String(formData.get("project"))) ?? projects[0];
    const requester = String(formData.get("requester") ?? "Morgan Chen").trim() || "Morgan Chen";
    const id = `CR-${2422 + requests.length - initialRequests.length}`;
    const request: ChangeRequest = {
      id, title, project: project.name, projectId: project.id,
      priority: String(formData.get("priority") ?? "Medium") as ChangeRequest["priority"],
      status: "Draft", requester, initials: requester.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase(),
      created: "Oct 27, 2025", updated: "Just now",
      justification: String(formData.get("justification") ?? "Business justification to be completed."),
      proposed: "Proposed changes to be scoped by the project team.", impact: "Impact assessment pending.", uat: "UAT plan not started",
    };
    setRequests((current) => [request, ...current]);
    sessionStorage.setItem(`release-ready:cr:${id}`, JSON.stringify(request));
    setDialogOpen(false);
    window.history.replaceState(null, "", "/change-requests");
  }

  function exportRequests() {
    const header = ["CR ID", "Title", "Project", "Priority", "Status", "Requester", "Created"];
    const rows = visibleRequests.map((request) => [request.id, request.title, request.project, request.priority, request.status, request.requester, request.created]);
    const csv = [header, ...rows].map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "release-ready-change-requests.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <PageHeading title="Change Requests" description="Track proposed changes from intake through approval, UAT, and release." actions={<><Button variant="secondary" onClick={exportRequests}><Download size={15} /> Export</Button><Button onClick={() => setDialogOpen(true)}><Plus size={15} /> Create request</Button></>} />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{[
        { label: "Open requests", value: requests.filter((request) => request.status !== "Approved").length, note: "Across all projects" },
        { label: "Awaiting review", value: requests.filter((request) => request.status === "In review").length, note: "Needs a decision" },
        { label: "High priority", value: requests.filter((request) => request.priority === "High" || request.priority === "Critical").length, note: "Requires attention" },
        { label: "Approved this month", value: requests.filter((request) => request.status === "Approved").length, note: "Ready for release" },
      ].map((item) => <div key={item.label} className="rounded-lg border border-slate-200 bg-white p-4"><div className="text-[10px] font-medium text-slate-500">{item.label}</div><div className="mt-2 text-[22px] font-bold leading-none text-slate-900">{item.value}</div><div className="mt-1.5 text-[10px] text-slate-400">{item.note}</div></div>)}</div>
      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 xl:flex-row xl:items-center xl:justify-between">
          <div><h2 className="text-sm font-semibold text-slate-900">All requests <span className="ml-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">{visibleRequests.length}</span></h2><p className="mt-0.5 text-[11px] text-slate-500">Review, prioritize, and track incoming changes</p></div>
          <div className="flex flex-wrap gap-2">
            <label className="relative min-w-[180px] flex-1 xl:flex-none"><Search size={15} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" /><input aria-label="Search change requests" className={`${fieldClassName} pl-8 xl:w-[205px]`} placeholder="Search requests" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
            <select aria-label="Filter by project" className={`${fieldClassName} w-auto min-w-[150px]`} value={projectId} onChange={(event) => setProjectId(event.target.value)}><option value="">All projects</option>{projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}</select>
            <select aria-label="Filter by status" className={`${fieldClassName} w-auto min-w-[135px]`} value={status} onChange={(event) => setStatus(event.target.value)}><option>All statuses</option><option>In review</option><option>UAT in progress</option><option>Impact assessment</option><option>Approved</option><option>Draft</option></select>
            <select aria-label="Filter by priority" className={`${fieldClassName} w-auto min-w-[130px]`} value={priority} onChange={(event) => setPriority(event.target.value)}><option>All priorities</option><option>Critical</option><option>High</option><option>Medium</option><option>Low</option></select>
            <Button variant="secondary" size="icon" aria-label="Sort by request ID" title="Sort by request ID" onClick={() => setAscending(!ascending)}><ArrowDownUp size={15} /></Button>
          </div>
        </div>
        <div className="table-scroll"><table className="w-full text-left"><thead><tr className="border-b border-slate-100 bg-slate-50/60 text-[10px] font-semibold uppercase tracking-[0.7px] text-slate-400"><th className="px-5 py-3">Change request</th><th className="px-4 py-3">Project</th><th className="px-4 py-3">Priority</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Requester</th><th className="px-4 py-3">Created</th><th className="px-4 py-3" /></tr></thead>
          <tbody className="divide-y divide-slate-100">{visibleRequests.map((request) => <tr key={request.id} className="group hover:bg-slate-50/70"><td className="px-5 py-3.5"><Link href={`/change-requests/${request.id}`} className="block min-w-[230px]"><span className="text-[10px] font-semibold text-indigo-700">{request.id}</span><span className="mt-0.5 block truncate text-xs font-medium text-slate-800 group-hover:text-indigo-800">{request.title}</span></Link></td><td className="px-4 py-3.5 text-[11px] text-slate-600">{request.project}</td><td className="px-4 py-3.5"><StatusBadge>{request.priority}</StatusBadge></td><td className="px-4 py-3.5"><StatusBadge>{request.status}</StatusBadge></td><td className="px-4 py-3.5"><div className="flex items-center gap-2 whitespace-nowrap"><span className="flex size-6 items-center justify-center rounded-full bg-slate-100 text-[8px] font-bold text-slate-600">{request.initials}</span><span className="text-[11px] text-slate-600">{request.requester}</span></div></td><td className="whitespace-nowrap px-4 py-3.5 text-[11px] text-slate-500">{request.created}</td><td className="px-4 py-3.5"><Link href={`/change-requests/${request.id}`} aria-label={`Open ${request.id}`} className="text-slate-400 hover:text-indigo-700"><ArrowRight size={15} /></Link></td></tr>)}</tbody>
        </table></div>
        {visibleRequests.length === 0 && <div className="p-12 text-center text-sm text-slate-500"><SlidersHorizontal size={19} className="mx-auto mb-2 text-slate-300" />No requests match these filters.</div>}
      </section>
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="Create change request" description="Add a proposed change to the review queue.">
        <form className="space-y-4" onSubmit={createRequest}>
          <FormField label="Request title"><input required name="title" className={fieldClassName} placeholder="Describe the proposed change" /></FormField>
          <div className="grid gap-4 sm:grid-cols-2"><FormField label="Project"><select name="project" className={fieldClassName} value={projectId || projects[0].id} onChange={(event) => setProjectId(event.target.value)}>{projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}</select></FormField><FormField label="Priority"><select name="priority" className={fieldClassName}><option>Medium</option><option>Low</option><option>High</option><option>Critical</option></select></FormField></div>
          <FormField label="Business justification"><textarea name="justification" className={textareaClassName} placeholder="Why is this change needed?" /></FormField>
          <FormField label="Requester"><input name="requester" className={fieldClassName} placeholder="Morgan Chen" /></FormField>
          <div className="flex justify-end gap-2 pt-2"><Button type="button" variant="secondary" onClick={() => setDialogOpen(false)}>Cancel</Button><Button type="submit">Create draft</Button></div>
        </form>
      </Dialog>
    </div>
  );
}