import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, GitPullRequest, Users } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { changeRequests, projects } from "@/lib/mock-data";

export default async function ProjectDetailsPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const project = projects.find((item) => item.id === projectId) ?? {
    id: projectId,
    name: projectId.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" "),
    description: "New project workspace. Add a project brief and team details to get started.",
    owner: "Morgan Chen",
    initials: "MC",
    team: "New team",
    status: "Planning" as const,
    requests: 0,
    updated: "Just now",
    color: "bg-indigo-100 text-indigo-800",
  };
  const projectRequests = changeRequests.filter((request) => request.projectId === project.id);

  return (
    <div className="space-y-6">
      <Link href="/projects" className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-indigo-700"><ArrowLeft size={14} /> All projects</Link>
      <PageHeading title={project.name} description={project.description} actions={<><Button variant="secondary" asChild><Link href={`/change-requests?project=${project.id}`}><GitPullRequest size={15} /> View requests</Link></Button><Button asChild><Link href={`/change-requests?create=1&project=${project.id}`}>New change request <ArrowRight size={14} /></Link></Button></>} />
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-4"><div className="text-[11px] font-medium text-slate-500">Project status</div><div className="mt-2"><StatusBadge>{project.status}</StatusBadge></div></div>
        <div className="rounded-lg border border-slate-200 bg-white p-4"><div className="text-[11px] font-medium text-slate-500">Project owner</div><div className="mt-2 flex items-center gap-2"><span className="flex size-7 items-center justify-center rounded-full bg-slate-100 text-[9px] font-bold text-slate-600">{project.initials}</span><span className="text-xs font-semibold text-slate-800">{project.owner}</span></div></div>
        <div className="rounded-lg border border-slate-200 bg-white p-4"><div className="text-[11px] font-medium text-slate-500">Last updated</div><div className="mt-2 flex items-center gap-2 text-xs font-semibold text-slate-800"><CalendarDays size={14} className="text-slate-400" />{project.updated}</div></div>
      </div>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(260px,0.7fr)]">
        <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 className="text-sm font-semibold text-slate-900">Change requests</h2><p className="mt-0.5 text-[11px] text-slate-500">Recent activity for this project</p></div><span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-600">{project.requests} total</span></div>
          {projectRequests.length ? <div className="divide-y divide-slate-100">{projectRequests.map((request) => <Link key={request.id} href={`/change-requests/${request.id}`} className="flex items-center justify-between gap-3 px-5 py-4 hover:bg-slate-50"><span className="min-w-0"><span className="block text-[10px] font-semibold text-indigo-700">{request.id}</span><span className="mt-1 block truncate text-xs font-medium text-slate-800">{request.title}</span></span><span className="flex shrink-0 items-center gap-3"><StatusBadge>{request.status}</StatusBadge><ArrowRight size={14} className="text-slate-400" /></span></Link>)}</div> : <div className="p-8 text-center text-xs text-slate-500">No demo change requests are linked to this project yet.</div>}
        </section>
        <section className="rounded-lg border border-slate-200 bg-white p-5"><h2 className="text-sm font-semibold text-slate-900">Project details</h2><div className="mt-4 space-y-4 text-xs"><div><div className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">Team</div><div className="flex items-center gap-2 text-slate-700"><Users size={14} className="text-slate-400" />{project.team}</div></div><div><div className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">Project ID</div><div className="font-mono text-slate-700">{project.id.toUpperCase()}</div></div><div><div className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">Description</div><p className="leading-5 text-slate-600">{project.description}</p></div></div></section>
      </div>
    </div>
  );
}