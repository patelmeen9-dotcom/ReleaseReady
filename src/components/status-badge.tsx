import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const tones: Record<string, string> = {
  active: "bg-emerald-50 text-emerald-700",
  approved: "bg-emerald-50 text-emerald-700",
  passed: "bg-emerald-50 text-emerald-700",
  complete: "bg-emerald-50 text-emerald-700",
  "on track": "bg-emerald-50 text-emerald-700",
  "in review": "bg-indigo-50 text-indigo-700",
  "in progress": "bg-indigo-50 text-indigo-700",
  "uat in progress": "bg-sky-50 text-sky-700",
  "impact assessment": "bg-amber-50 text-amber-800",
  "needs review": "bg-amber-50 text-amber-800",
  planning: "bg-sky-50 text-sky-700",
  medium: "bg-amber-50 text-amber-800",
  high: "bg-rose-50 text-rose-700",
  critical: "bg-rose-50 text-rose-700",
  "at risk": "bg-rose-50 text-rose-700",
  failed: "bg-rose-50 text-rose-700",
  blocked: "bg-rose-50 text-rose-700",
  low: "bg-slate-100 text-slate-600",
  draft: "bg-slate-100 text-slate-600",
  "on hold": "bg-slate-100 text-slate-600",
  "not run": "bg-slate-100 text-slate-600",
};

export function StatusBadge({ children, className }: { children: ReactNode; className?: string }) {
  const key = String(children).toLowerCase();
  return <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold", tones[key] ?? "bg-slate-100 text-slate-600", className)}>{children}</span>;
}