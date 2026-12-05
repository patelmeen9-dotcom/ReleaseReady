"use client";

import { useState } from "react";
import { Bell, Check, CircleUserRound, LockKeyhole, Save, SlidersHorizontal } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  const [preferences, setPreferences] = useState({ emailUpdates: true, releaseAlerts: true, weeklyDigest: false, compactTables: false });
  const [saved, setSaved] = useState(false);

  function toggle(key: keyof typeof preferences) {
    setPreferences((current) => ({ ...current, [key]: !current[key] }));
    setSaved(false);
  }

  return (
    <div className="space-y-6">
      <PageHeading title="Settings" description="Manage workspace preferences for your ReleaseReady experience." actions={<Button onClick={() => setSaved(true)}><Save size={14} /> Save changes</Button>} />
      <div className="grid gap-5 lg:grid-cols-[210px_minmax(0,1fr)]">
        <nav aria-label="Settings sections" className="flex gap-1 overflow-x-auto lg:block lg:space-y-1">{[{ label: "Profile", icon: CircleUserRound }, { label: "Notifications", icon: Bell }, { label: "Preferences", icon: SlidersHorizontal }, { label: "Security", icon: LockKeyhole }].map(({ label, icon: Icon }, index) => <button key={label} className={`flex h-9 shrink-0 items-center gap-2.5 rounded-md px-3 text-xs font-medium ${index === 1 ? "bg-indigo-50 text-indigo-800" : "text-slate-600 hover:bg-slate-100"}`}><Icon size={15} />{label}</button>)}</nav>
        <div className="space-y-5">
          <section className="rounded-lg border border-slate-200 bg-white"><div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-semibold text-slate-900">Notifications</h2><p className="mt-0.5 text-[11px] text-slate-500">Choose which updates you receive in this prototype.</p></div><div className="divide-y divide-slate-100">{[
            { key: "emailUpdates" as const, label: "Change request updates", description: "Get notified when a request you follow changes status." },
            { key: "releaseAlerts" as const, label: "Release risk alerts", description: "Receive an alert when a release moves into an at-risk state." },
            { key: "weeklyDigest" as const, label: "Weekly workspace summary", description: "A weekly digest of request, UAT, and release activity." },
          ].map((item) => <PreferenceRow key={item.key} label={item.label} description={item.description} enabled={preferences[item.key]} onToggle={() => toggle(item.key)} />)}</div></section>
          <section className="rounded-lg border border-slate-200 bg-white"><div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-semibold text-slate-900">Display preferences</h2><p className="mt-0.5 text-[11px] text-slate-500">Tune how information is presented.</p></div><PreferenceRow label="Compact data tables" description="Reduce row height to show more records at once." enabled={preferences.compactTables} onToggle={() => toggle("compactTables")} /></section>
          {saved && <div role="status" className="flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800"><Check size={15} /> Preferences saved in this session.</div>}
          <div className="rounded-md border border-slate-200 bg-slate-50 px-4 py-3 text-[11px] text-slate-500">Preferences are local to this prototype session and are not synced to an account.</div>
        </div>
      </div>
    </div>
  );
}

function PreferenceRow({ label, description, enabled, onToggle }: { label: string; description: string; enabled: boolean; onToggle: () => void }) {
  return <div className="flex items-center justify-between gap-4 px-5 py-4"><div><div className="text-xs font-medium text-slate-800">{label}</div><div className="mt-1 text-[11px] text-slate-500">{description}</div></div><button role="switch" aria-checked={enabled} aria-label={label} onClick={onToggle} className={`relative h-[22px] w-10 shrink-0 rounded-full transition-colors ${enabled ? "bg-indigo-700" : "bg-slate-300"}`}><span className={`absolute top-[3px] size-4 rounded-full bg-white shadow-sm transition-transform ${enabled ? "left-[21px]" : "left-[3px]"}`} /></button></div>;
}