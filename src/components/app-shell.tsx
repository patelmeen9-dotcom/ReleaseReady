"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import {
  Activity,
  Bell,
  ChevronDown,
  ChevronsLeft,
  ChevronsRight,
  ClipboardCheck,
  Command,
  FolderKanban,
  Gauge,
  GitPullRequest,
  LayoutDashboard,
  Menu,
  Search,
  Settings2,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const primaryNavigation: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Overview", href: "/", icon: LayoutDashboard },
  { label: "Projects", href: "/projects", icon: FolderKanban },
  { label: "Change Requests", href: "/change-requests", icon: GitPullRequest },
  { label: "Impact Analysis", href: "/impact-analysis", icon: Activity },
  { label: "UAT Management", href: "/uat", icon: ClipboardCheck },
  { label: "Release Readiness", href: "/release-readiness", icon: Gauge },
];

const titleByPath: Record<string, string> = {
  "/": "Overview",
  "/projects": "Projects",
  "/change-requests": "Change Requests",
  "/impact-analysis": "Impact Analysis",
  "/uat": "UAT Management",
  "/release-readiness": "Release Readiness",
  "/settings": "Settings",
};

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const title = titleByPath[pathname] ?? (pathname.startsWith("/projects/") ? "Project details" : pathname.startsWith("/change-requests/") ? "Change request" : pathname.startsWith("/uat/") ? "UAT case" : "Workspace");

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(`/change-requests?search=${encodeURIComponent(searchValue)}`);
    setSearchOpen(false);
  }

  return (
    <div className="flex min-h-screen bg-[var(--canvas)]">
      {mobileOpen && <button aria-label="Close navigation" className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden" onClick={() => setMobileOpen(false)} />}
      <aside className={cn(
        "sidebar-scroll fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col border-r border-slate-200 bg-white transition-[width,transform] duration-200 lg:static lg:translate-x-0",
        collapsed && "lg:w-[76px]",
        mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
      )}>
        <div className={cn("flex h-[68px] shrink-0 items-center gap-3 border-b border-slate-100 px-5", collapsed && "lg:justify-center lg:px-0")}>
          <div className="flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-indigo-800 text-white shadow-sm">
            <Command size={17} strokeWidth={2.2} />
          </div>
          <div className={cn("min-w-0", collapsed && "lg:hidden")}>
            <div className="truncate text-[15px] font-bold tracking-[-0.2px] text-slate-900">ReleaseReady</div>
            <div className="text-[10px] font-semibold uppercase tracking-[1.1px] text-slate-400">Workspace</div>
          </div>
          <button aria-label="Close navigation" className="ml-auto rounded-md p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden" onClick={() => setMobileOpen(false)}><X size={17} /></button>
        </div>

        <div className={cn("px-3 pt-5", collapsed && "lg:px-2")}>
          <div className={cn("mb-2 px-2 text-[10px] font-bold uppercase tracking-[1.2px] text-slate-400", collapsed && "lg:hidden")}>Workspace</div>
          <nav aria-label="Main navigation" className="space-y-1">
            {primaryNavigation.map(({ label, href, icon: Icon }) => {
              const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  title={collapsed ? label : undefined}
                  className={cn(
                    "group flex h-10 items-center gap-3 rounded-md px-3 text-[13px] font-medium transition-colors",
                    active ? "bg-indigo-50 text-indigo-800" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                    collapsed && "lg:justify-center lg:px-0",
                  )}
                >
                  <Icon size={17} strokeWidth={active ? 2.2 : 1.8} className={cn("shrink-0", active ? "text-indigo-700" : "text-slate-400 group-hover:text-slate-600")} />
                  <span className={cn("truncate", collapsed && "lg:hidden")}>{label}</span>
                  {label === "Change Requests" && <span className={cn("ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500", collapsed && "lg:hidden")}>28</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className={cn("mt-auto border-t border-slate-100 p-3", collapsed && "lg:px-2")}>
          <div className="mb-3 rounded-md border border-slate-200 bg-slate-50 p-3">
            <div className={cn("mb-2 flex items-center justify-between", collapsed && "lg:hidden")}>
              <span className="text-[11px] font-semibold text-slate-600">Release health</span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700"><span className="size-1.5 rounded-full bg-emerald-500" /> Stable</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-200"><div className="h-full w-[78%] rounded-full bg-emerald-500" /></div>
            <div className={cn("mt-2 text-[10px] text-slate-500", collapsed && "lg:hidden")}>78% of active releases on track</div>
          </div>
          <Link href="/settings" title={collapsed ? "Settings" : undefined} onClick={() => setMobileOpen(false)} className={cn("flex h-10 items-center gap-3 rounded-md px-3 text-[13px] font-medium text-slate-600 hover:bg-slate-50", collapsed && "lg:justify-center lg:px-0")}>
            <Settings2 size={17} className="shrink-0 text-slate-400" /><span className={cn(collapsed && "lg:hidden")}>Settings</span>
          </Link>
          <div className={cn("mt-2 flex items-center gap-3 rounded-md px-2 py-2", collapsed && "lg:justify-center lg:px-0")}>
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-amber-100 text-[11px] font-bold text-amber-900">MC</div>
            <div className={cn("min-w-0 flex-1", collapsed && "lg:hidden")}>
              <div className="truncate text-xs font-semibold text-slate-800">Morgan Chen</div>
              <div className="truncate text-[10px] text-slate-500">Release manager</div>
            </div>
            <ChevronDown size={15} className={cn("text-slate-400", collapsed && "lg:hidden")} />
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-[68px] shrink-0 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-7">
          <div className="flex min-w-0 items-center gap-3">
            <button aria-label="Open navigation" className="-ml-1 rounded-md p-2 text-slate-600 hover:bg-slate-100 lg:hidden" onClick={() => setMobileOpen(true)}><Menu size={19} /></button>
            <button aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} title={collapsed ? "Expand sidebar" : "Collapse sidebar"} className="hidden rounded-md p-2 text-slate-500 hover:bg-slate-100 lg:inline-flex" onClick={() => setCollapsed(!collapsed)}>{collapsed ? <ChevronsRight size={17} /> : <ChevronsLeft size={17} />}</button>
            <div className="hidden items-center gap-2 text-xs text-slate-400 sm:flex"><span>Workspace</span><span>/</span><span className="truncate font-semibold text-slate-700">{title}</span></div>
            <div className="truncate text-sm font-semibold text-slate-800 sm:hidden">{title}</div>
          </div>
          <div className="flex items-center gap-1.5">
            {searchOpen ? (
              <form onSubmit={submitSearch} className="flex h-9 items-center gap-2 rounded-md border border-slate-200 bg-white px-2.5 shadow-sm">
                <Search size={15} className="text-slate-400" />
                <input autoFocus aria-label="Search change requests" className="w-36 bg-transparent text-xs outline-none placeholder:text-slate-400 sm:w-48" placeholder="Search change requests" value={searchValue} onChange={(event) => setSearchValue(event.target.value)} onKeyDown={(event) => { if (event.key === "Escape") setSearchOpen(false); }} />
                <button aria-label="Close search" type="button" className="text-slate-400 hover:text-slate-700" onClick={() => setSearchOpen(false)}><X size={14} /></button>
              </form>
            ) : <button aria-label="Search" title="Search change requests" className="rounded-md p-2 text-slate-500 hover:bg-slate-100" onClick={() => setSearchOpen(true)}><Search size={17} /></button>}
            <div className="relative">
              <button aria-label="Notifications" title="Notifications" className="relative rounded-md p-2 text-slate-500 hover:bg-slate-100" onClick={() => setNotificationsOpen(!notificationsOpen)}><Bell size={17} />{unreadNotifications && <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-rose-500 ring-2 ring-white" />}</button>
              {notificationsOpen && <div className="absolute right-0 top-11 z-50 w-[290px] rounded-lg border border-slate-200 bg-white p-3 shadow-xl">
                <div className="mb-2 flex items-center justify-between"><span className="text-sm font-semibold text-slate-900">Notifications</span><span className="text-[10px] font-semibold text-indigo-700">3 new</span></div>
                <div className="space-y-1">
                  <div className="flex gap-2.5 rounded-md p-2 hover:bg-slate-50"><span className="mt-1 size-2 shrink-0 rounded-full bg-rose-500" /><div><div className="text-xs font-medium text-slate-800">Release 2.8 needs attention</div><div className="mt-0.5 text-[10px] text-slate-500">A blocker was added · 12 min ago</div></div></div>
                  <div className="flex gap-2.5 rounded-md p-2 hover:bg-slate-50"><span className="mt-1 size-2 shrink-0 rounded-full bg-indigo-500" /><div><div className="text-xs font-medium text-slate-800">UAT cycle completed</div><div className="mt-0.5 text-[10px] text-slate-500">CR-2418 · 1 hour ago</div></div></div>
                  <div className="flex gap-2.5 rounded-md p-2 hover:bg-slate-50"><span className="mt-1 size-2 shrink-0 rounded-full bg-amber-500" /><div><div className="text-xs font-medium text-slate-800">New impact assessment assigned</div><div className="mt-0.5 text-[10px] text-slate-500">Payments platform · Yesterday</div></div></div>
                </div>
                <button className="mt-2 flex w-full items-center justify-center gap-1 rounded-md py-2 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-50" onClick={() => { setUnreadNotifications(false); setNotificationsOpen(false); }}>Mark all as read <ChevronDown size={13} className="-rotate-90" /></button>
              </div>}
            </div>
            <div className="ml-1 hidden h-7 w-px bg-slate-200 sm:block" />
            <div className="ml-1 flex items-center gap-2 py-1 pl-1"><span className="flex size-8 items-center justify-center rounded-full bg-amber-100 text-[11px] font-bold text-amber-900">MC</span><span className="hidden text-xs font-semibold text-slate-700 md:inline">Morgan Chen</span></div>
          </div>
        </header>
        <main className="content-scroll min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-7 sm:py-7 lg:px-9">
          <div className="mx-auto w-full max-w-[1440px] animate-in">{children}</div>
        </main>
      </div>
    </div>
  );
}