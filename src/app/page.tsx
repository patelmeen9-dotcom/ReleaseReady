import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CircleAlert,
  CircleCheck,
  Clock3,
  GitPullRequest,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { label: "Total projects", value: "12", detail: "+2 this quarter", change: "+20%", positive: true, icon: ShieldCheck, color: "indigo" },
  { label: "Open change requests", value: "28", detail: "6 need review", change: "+4", positive: false, icon: GitPullRequest, color: "blue" },
  { label: "Pending UATs", value: "14", detail: "3 due this week", change: "−2", positive: true, icon: CircleCheck, color: "amber" },
  { label: "Releases at risk", value: "3", detail: "1 critical blocker", change: "−1", positive: true, icon: CircleAlert, color: "rose" },
];

const requests = [
  { id: "CR-2421", title: "Add multi-currency settlement support", project: "Payments Platform", priority: "High", status: "In review", requester: "Ava Patel", date: "Dec 04", initials: "AP", tone: "bg-rose-100 text-rose-700" },
  { id: "CR-2418", title: "Customer profile data export", project: "Customer Hub", priority: "Medium", status: "UAT in progress", requester: "Noah Williams", date: "Dec 04", initials: "NW", tone: "bg-sky-100 text-sky-700" },
  { id: "CR-2415", title: "Update SSO token refresh policy", project: "Identity & Access", priority: "Low", status: "Approved", requester: "Mia Thompson", date: "Dec 03", initials: "MT", tone: "bg-violet-100 text-violet-700" },
  { id: "CR-2412", title: "Invoice reconciliation automation", project: "Billing Modernization", priority: "High", status: "Impact assessment", requester: "Ethan Brooks", date: "Dec 03", initials: "EB", tone: "bg-amber-100 text-amber-800" },
];

const releases = [
  { name: "Payments 2.8.0", project: "Payments Platform", date: "Dec 12, 2026", progress: 82, state: "At risk", tone: "rose" },
  { name: "Customer Hub 4.2", project: "Customer Hub", date: "Dec 16, 2026", progress: 94, state: "On track", tone: "emerald" },
  { name: "Identity 3.1.0", project: "Identity & Access", date: "Dec 22, 2026", progress: 68, state: "On track", tone: "emerald" },
];

const activities = [
  { initials: "JR", name: "Jordan Rivera", action: "approved", target: "CR-2415 · SSO token refresh", time: "18 min ago", tone: "bg-emerald-100 text-emerald-700" },
  { initials: "KL", name: "Kai Liu", action: "completed UAT for", target: "CR-2418 · Customer data export", time: "1 hour ago", tone: "bg-sky-100 text-sky-700" },
  { initials: "MC", name: "Morgan Chen", action: "flagged a blocker on", target: "Payments 2.8.0 release", time: "2 hours ago", tone: "bg-amber-100 text-amber-800" },
];

function StatusBadge({ children, tone = "slate" }: { children: React.ReactNode; tone?: string }) {
  const styles: Record<string, string> = {
    slate: "bg-slate-100 text-slate-600",
    indigo: "bg-indigo-50 text-indigo-700",
    blue: "bg-sky-50 text-sky-700",
    amber: "bg-amber-50 text-amber-800",
    rose: "bg-rose-50 text-rose-700",
    emerald: "bg-emerald-50 text-emerald-700",
  };
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ${styles[tone] ?? styles.slate}`}>{children}</span>;
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-1.5 flex items-center gap-2 text-xs font-medium text-slate-500"><span className="size-2 rounded-full bg-emerald-500" /> Saturday, December 5, 2026</div>
          <h1 className="text-[25px] font-bold tracking-[-0.6px] text-slate-900">Good morning, Morgan</h1>
          <p className="mt-1 text-sm text-slate-500">Here&apos;s what&apos;s happening across your releases today.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" asChild><Link href="/projects?create=1"><Plus size={15} /> New project</Link></Button>
          <Button asChild><Link href="/change-requests?create=1"><Plus size={15} /> New change request</Link></Button>
        </div>
      </section>

      <section aria-label="Workspace summary" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, detail, change, positive, icon: Icon, color }) => (
          <div key={label} className="rounded-lg border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:p-5">
            <div className="flex items-start justify-between">
              <div className="text-xs font-medium text-slate-500">{label}</div>
              <span className={`flex size-8 items-center justify-center rounded-md ${color === "rose" ? "bg-rose-50 text-rose-600" : color === "amber" ? "bg-amber-50 text-amber-700" : color === "blue" ? "bg-sky-50 text-sky-700" : "bg-indigo-50 text-indigo-700"}`}><Icon size={16} /></span>
            </div>
            <div className="mt-3 flex items-end justify-between">
              <div><div className="text-[27px] font-bold leading-none tracking-[-0.7px] text-slate-900">{value}</div><div className="mt-2 text-[11px] text-slate-500">{detail}</div></div>
              <span className={`mb-0.5 inline-flex items-center gap-0.5 text-[10px] font-semibold ${positive ? "text-emerald-700" : "text-rose-700"}`}>{positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}{change}</span>
            </div>
          </div>
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.9fr)]">
        <div className="rounded-lg border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div><h2 className="text-sm font-semibold text-slate-900">Change request overview</h2><p className="mt-0.5 text-[11px] text-slate-500">Current status across all active projects</p></div>
            <Link href="/change-requests" className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-700 hover:text-indigo-900">View all <ArrowRight size={13} /></Link>
          </div>
          <div className="grid gap-5 p-5 sm:grid-cols-[176px_minmax(0,1fr)] sm:items-center">
            <div className="flex flex-col items-center justify-center">
              <div className="relative flex size-[150px] items-center justify-center rounded-full" style={{ background: "conic-gradient(#4f46e5 0 25%, #0ea5e9 25% 48%, #f59e0b 48% 67%, #10b981 67% 84%, #cbd5e1 84% 100%)" }}>
                <div className="flex size-[112px] flex-col items-center justify-center rounded-full bg-white"><span className="text-[28px] font-bold leading-none text-slate-900">68</span><span className="mt-1 text-[10px] text-slate-500">Total requests</span></div>
              </div>
              <div className="mt-3 flex items-center gap-1 text-[10px] font-medium text-slate-500"><span className="size-1.5 rounded-full bg-emerald-500" /> 8% fewer open requests this month</div>
            </div>
            <div className="space-y-3.5">
              {[
                { label: "In review", value: 17, total: 68, count: "17", color: "bg-indigo-600" },
                { label: "UAT in progress", value: 16, total: 68, count: "16", color: "bg-sky-500" },
                { label: "Impact assessment", value: 13, total: 68, count: "13", color: "bg-amber-500" },
                { label: "Approved", value: 11, total: 68, count: "11", color: "bg-emerald-500" },
                { label: "Other", value: 11, total: 68, count: "11", color: "bg-slate-300" },
              ].map((item) => <div key={item.label} className="grid grid-cols-[116px_minmax(0,1fr)_26px] items-center gap-3"><span className="truncate text-[11px] text-slate-600">{item.label}</span><div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${item.color}`} style={{ width: `${(item.value / item.total) * 100}%` }} /></div><span className="text-right text-[11px] font-semibold tabular-nums text-slate-700">{item.count}</span></div>)}
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 className="text-sm font-semibold text-slate-900">Upcoming releases</h2><p className="mt-0.5 text-[11px] text-slate-500">Next 30 days</p></div><Link href="/release-readiness" aria-label="View release readiness" className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"><ArrowRight size={16} /></Link></div>
          <div className="divide-y divide-slate-100">
            {releases.map((release) => <div key={release.name} className="px-5 py-4">
              <div className="flex items-start justify-between gap-2"><div className="min-w-0"><div className="truncate text-xs font-semibold text-slate-800">{release.name}</div><div className="mt-0.5 truncate text-[10px] text-slate-500">{release.project}</div></div><StatusBadge tone={release.tone}>{release.tone === "rose" ? <CircleAlert size={11} /> : <CircleCheck size={11} />}{release.state}</StatusBadge></div>
              <div className="mt-3 flex items-center justify-between text-[10px] text-slate-500"><span className="inline-flex items-center gap-1"><CalendarDays size={12} />{release.date}</span><span>{release.progress}% ready</span></div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${release.tone === "rose" ? "bg-rose-500" : "bg-emerald-500"}`} style={{ width: `${release.progress}%` }} /></div>
            </div>)}
          </div>
          <Link href="/release-readiness" className="flex items-center justify-center gap-1 border-t border-slate-100 py-3 text-[11px] font-semibold text-indigo-700 hover:bg-slate-50">Release calendar <ArrowRight size={13} /></Link>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.9fr)]">
        <div className="rounded-lg border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 className="text-sm font-semibold text-slate-900">Recent change requests</h2><p className="mt-0.5 text-[11px] text-slate-500">Latest updates from your teams</p></div><Link href="/change-requests" className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-700 hover:text-indigo-900">All requests <ArrowRight size={13} /></Link></div>
          <div className="table-scroll"><table className="w-full text-left"><thead><tr className="border-b border-slate-100 text-[10px] font-semibold uppercase tracking-[0.7px] text-slate-400"><th className="px-5 py-3">Request</th><th className="px-4 py-3">Project</th><th className="px-4 py-3">Priority</th><th className="px-4 py-3">Status</th><th className="px-5 py-3">Created</th></tr></thead><tbody className="divide-y divide-slate-50">{requests.map((request) => <tr key={request.id} className="hover:bg-slate-50/70"><td className="px-5 py-3"><Link href={`/change-requests/${request.id}`} className="block"><div className="text-[10px] font-semibold text-indigo-700">{request.id}</div><div className="mt-0.5 max-w-[230px] truncate text-xs font-medium text-slate-800">{request.title}</div></Link></td><td className="px-4 py-3 text-[11px] text-slate-600">{request.project}</td><td className="px-4 py-3"><span className={`text-[10px] font-semibold ${request.priority === "High" ? "text-rose-700" : request.priority === "Medium" ? "text-amber-700" : "text-slate-500"}`}>{request.priority}</span></td><td className="px-4 py-3"><StatusBadge tone={request.status === "Approved" ? "emerald" : request.status.includes("UAT") ? "blue" : request.status.includes("Impact") ? "amber" : "indigo"}>{request.status}</StatusBadge></td><td className="whitespace-nowrap px-5 py-3 text-[11px] text-slate-500">{request.date}</td></tr>)}</tbody></table></div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 className="text-sm font-semibold text-slate-900">Recent activity</h2><p className="mt-0.5 text-[11px] text-slate-500">Across your workspace</p></div><span aria-hidden="true" className="rounded-md p-1.5 text-slate-400"><Clock3 size={15} /></span></div>
          <div className="divide-y divide-slate-100">{activities.map((activity) => <div key={activity.name} className="flex gap-3 px-5 py-4"><div className={`flex size-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${activity.tone}`}>{activity.initials}</div><div className="min-w-0 flex-1"><div className="text-[11px] leading-5 text-slate-600"><span className="font-semibold text-slate-800">{activity.name}</span> {activity.action} <span className="font-semibold text-slate-800">{activity.target}</span></div><div className="mt-1 text-[10px] text-slate-400">{activity.time}</div></div></div>)}</div>
          <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3"><div className="flex items-center gap-1.5 text-[10px] text-slate-500"><span className="size-1.5 rounded-full bg-emerald-500" /> All systems operational</div><Link href="/impact-analysis" className="text-[10px] font-semibold text-indigo-700 hover:text-indigo-900">View impact queue</Link></div>
        </div>
      </section>
    </div>
  );
}