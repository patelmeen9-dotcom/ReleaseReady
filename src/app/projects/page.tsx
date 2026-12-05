"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowDownUp, ArrowRight, FolderKanban, Plus, Search, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/page-heading";
import { StatusBadge } from "@/components/status-badge";
import { Dialog, fieldClassName, FormField, textareaClassName } from "@/components/dialog";
import { projects as initialProjects, type Project } from "@/lib/mock-data";

export default function ProjectsPage() {
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [sortDescending, setSortDescending] = useState(true);

  useEffect(() => {
    setDialogOpen(new URLSearchParams(window.location.search).get("create") === "1");
  }, []);
  const visibleProjects = useMemo(() => projects
    .filter((project) => `${project.name} ${project.description} ${project.owner}`.toLowerCase().includes(search.toLowerCase()))
    .filter((project) => status === "All statuses" || project.status === status)
    .sort((left, right) => sortDescending ? right.updated.localeCompare(left.updated) : left.updated.localeCompare(right.updated)), [projects, search, status, sortDescending]);

  function createProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    if (!name) return;
    const owner = String(formData.get("owner") ?? "Morgan Chen").trim() || "Morgan Chen";
    const project: Project = {
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      name,
      description: String(formData.get("description") ?? "New project workspace"),
      owner,
      initials: owner.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase(),
      team: String(formData.get("team") ?? "New team"),
      status: "Planning",
      requests: 0,
      updated: "Oct 27, 2025",
      color: "bg-indigo-100 text-indigo-800",
    };
    setProjects((current) => [project, ...current]);
    setDialogOpen(false);
  }

  return (
    <div className="space-y-6">
      <PageHeading title="Projects" description="Coordinate change across every product team and delivery stream." actions={<Button onClick={() => setDialogOpen(true)}><Plus size={15} /> Create project</Button>} />
      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { label: "Active projects", value: projects.filter((project) => project.status === "Active").length, icon: FolderKanban },
          { label: "In planning", value: projects.filter((project) => project.status === "Planning").length, icon: ArrowDownUp },
          { label: "Change requests", value: projects.reduce((total, project) => total + project.requests, 0), icon: ArrowRight },
          { label: "Teams involved", value: new Set(projects.map((project) => project.team)).size, icon: Users },
        ].map(({ label, value, icon: Icon }) => <div key={label} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4"><span className="flex size-9 items-center justify-center rounded-md bg-indigo-50 text-indigo-700"><Icon size={17} /></span><div><div className="text-[19px] font-bold leading-none text-slate-900">{value}</div><div className="mt-1 text-[10px] text-slate-500">{label}</div></div></div>)}
      </section>
      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center">
          <div><h2 className="text-sm font-semibold text-slate-900">All projects <span className="ml-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">{visibleProjects.length}</span></h2><p className="mt-0.5 text-[11px] text-slate-500">Portfolio view across product and platform teams</p></div>
          <div className="flex flex-wrap gap-2">
            <label className="relative"><Search size={15} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" /><input aria-label="Search projects" className={`${fieldClassName} w-full pl-8 sm:w-[210px]`} placeholder="Search projects" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
            <select aria-label="Filter projects by status" className={`${fieldClassName} w-auto min-w-[135px]`} value={status} onChange={(event) => setStatus(event.target.value)}><option>All statuses</option><option>Active</option><option>Planning</option><option>On hold</option></select>
          </div>
        </div>
        <div className="table-scroll"><table className="w-full text-left">
          <thead><tr className="border-b border-slate-100 bg-slate-50/60 text-[10px] font-semibold uppercase tracking-[0.7px] text-slate-400"><th className="px-5 py-3">Project</th><th className="px-4 py-3">Owner</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Change requests</th><th className="px-4 py-3"><button className="inline-flex items-center gap-1" onClick={() => setSortDescending(!sortDescending)}>Last updated <ArrowDownUp size={12} /></button></th><th className="px-4 py-3" /></tr></thead>
          <tbody className="divide-y divide-slate-100">{visibleProjects.map((project) => <tr key={project.id} className="group hover:bg-slate-50/70">
            <td className="px-5 py-4"><Link href={`/projects/${project.id}`} className="flex min-w-[270px] items-center gap-3"><span className={`flex size-9 shrink-0 items-center justify-center rounded-md text-xs font-bold ${project.color}`}>{project.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("")}</span><span className="min-w-0"><span className="block truncate text-xs font-semibold text-slate-800 group-hover:text-indigo-800">{project.name}</span><span className="mt-1 block max-w-[330px] truncate text-[10px] text-slate-500">{project.description}</span></span></Link></td>
            <td className="px-4 py-4"><div className="flex items-center gap-2"><span className="flex size-7 items-center justify-center rounded-full bg-slate-100 text-[9px] font-bold text-slate-600">{project.initials}</span><span><span className="block text-[11px] font-medium text-slate-700">{project.owner}</span><span className="block text-[10px] text-slate-400">{project.team}</span></span></div></td>
            <td className="px-4 py-4"><StatusBadge>{project.status}</StatusBadge></td>
            <td className="px-4 py-4"><Link href={`/change-requests?project=${project.id}`} className="text-xs font-semibold text-slate-700 hover:text-indigo-700">{project.requests}<span className="ml-1 text-[10px] font-normal text-slate-400">requests</span></Link></td>
            <td className="whitespace-nowrap px-4 py-4 text-[11px] text-slate-500">{project.updated}</td>
            <td className="px-4 py-4"><Link href={`/projects/${project.id}`} aria-label={`Open ${project.name}`} className="rounded-md p-1.5 text-slate-400 opacity-0 hover:bg-slate-100 hover:text-slate-700 group-hover:opacity-100"><ArrowRight size={15} /></Link></td>
          </tr>)}</tbody>
        </table></div>
        {visibleProjects.length === 0 && <div className="p-12 text-center text-sm text-slate-500">No projects match these filters.</div>}
      </section>
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="Create project" description="Set up a new workspace for change and release coordination.">
        <form className="space-y-4" onSubmit={createProject}>
          <FormField label="Project name"><input required name="name" className={fieldClassName} placeholder="e.g. Data Platform" /></FormField>
          <FormField label="Description"><textarea name="description" className={textareaClassName} placeholder="What is this project responsible for?" /></FormField>
          <div className="grid gap-4 sm:grid-cols-2"><FormField label="Owner"><input name="owner" className={fieldClassName} placeholder="Morgan Chen" /></FormField><FormField label="Team"><input name="team" className={fieldClassName} placeholder="Product team" /></FormField></div>
          <div className="flex justify-end gap-2 pt-2"><Button type="button" variant="secondary" onClick={() => setDialogOpen(false)}>Cancel</Button><Button type="submit">Create project</Button></div>
        </form>
      </Dialog>
    </div>
  );
}