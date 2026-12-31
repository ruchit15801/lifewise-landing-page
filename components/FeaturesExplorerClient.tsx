"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bot, CheckCircle2, Layers, ShieldCheck, Sparkles, Users } from "lucide-react";
import { cn } from "@/components/cn";

type ModuleKey =
  | "medicines"
  | "stock"
  | "appointments"
  | "health"
  | "nearbyCare"
  | "emergency"
  | "diet"
  | "fitness"
  | "wellness"
  | "bills"
  | "subscriptions"
  | "expenses"
  | "insurance"
  | "digitalKeys"
  | "routine"
  | "tasks"
  | "checkin"
  | "work"
  | "travel"
  | "study"
  | "custom"
  | "vehicles"
  | "homeMaintenance"
  | "location";

type ModuleItem = {
  key: ModuleKey;
  name: string;
  group: "Care & Health" | "Money & Essentials" | "Daily Life & Productivity" | "Home & Safety";
  guideHref: string;
  coach?: string;
};

const ALL_24_MODULES: ModuleItem[] = [
  { key: "medicines", name: "Medicine Tracking", group: "Care & Health", guideHref: "/medicine-reminders" },
  { key: "stock", name: "Medication Stock", group: "Care & Health", guideHref: "/medicine-reminders" },
  { key: "appointments", name: "Doctor Appointments", group: "Care & Health", guideHref: "/medicine-reminders" },
  { key: "health", name: "Health Monitoring", group: "Care & Health", guideHref: "/family-safety" },
  { key: "nearbyCare", name: "Doctors & Nearby Care", group: "Care & Health", guideHref: "/medicine-reminders" },
  { key: "emergency", name: "Emergency Hub (SOS)", group: "Care & Health", guideHref: "/family-safety" },
  { key: "diet", name: "Diet & Food", group: "Care & Health", guideHref: "/life-score", coach: "Diet & Meal Coach" },
  { key: "fitness", name: "Fitness Tracking", group: "Care & Health", guideHref: "/family-safety", coach: "Fitness & Wellness Coach" },
  { key: "wellness", name: "Mental Wellness", group: "Care & Health", guideHref: "/life-score", coach: "Fitness & Wellness Coach" },
  { key: "bills", name: "Bill Management + Pay", group: "Money & Essentials", guideHref: "/autopilot" },
  { key: "subscriptions", name: "Subscription Tracking", group: "Money & Essentials", guideHref: "/autopilot", coach: "Subscription Optimizer" },
  { key: "expenses", name: "Family Money (2-Layer)", group: "Money & Essentials", guideHref: "/family-money" },
  { key: "insurance", name: "Insurance & Documents", group: "Money & Essentials", guideHref: "/insurance-vault" },
  { key: "digitalKeys", name: "Digital Keys", group: "Money & Essentials", guideHref: "/insurance-vault" },
  { key: "routine", name: "Daily Routine", group: "Daily Life & Productivity", guideHref: "/life-score", coach: "Routine & Pack Coach" },
  { key: "tasks", name: "Reminder Tasks", group: "Daily Life & Productivity", guideHref: "/life-score", coach: "Routine & Pack Coach" },
  { key: "checkin", name: "Call & Check-in", group: "Daily Life & Productivity", guideHref: "/nri-parents-care", coach: "Check-in Nudge Coach" },
  { key: "work", name: "Work & Shifts", group: "Daily Life & Productivity", guideHref: "/life-score" },
  { key: "travel", name: "Travel & Visits", group: "Daily Life & Productivity", guideHref: "/family-trips", coach: "Travel Compare & EMI Coach" },
  { key: "study", name: "Study & Education", group: "Daily Life & Productivity", guideHref: "/life-score", coach: "Study Tutor & Paper Gen" },
  { key: "custom", name: "Custom Feature", group: "Daily Life & Productivity", guideHref: "/wiseai", coach: "Custom Tracker Generator" },
  { key: "vehicles", name: "Assets & Vehicles", group: "Home & Safety", guideHref: "/insurance-vault" },
  { key: "homeMaintenance", name: "Home Maintenance", group: "Home & Safety", guideHref: "/family-safety" },
  { key: "location", name: "Family Location", group: "Home & Safety", guideHref: "/family-safety" }
];

type RoleId = "papa" | "mummy" | "parent" | "student" | "nri";

const ROLE_PRESETS: Record<
  RoleId,
  {
    label: string;
    roleTag: "Member" | "Caregiver" | "Admin" | "Owner";
    modeNote: string;
    active: ModuleKey[];
  }
> = {
  papa: {
    label: "Papa (Senior Mode)",
    roleTag: "Member",
    modeNote: "Clean 1-tap Taken & I'm OK interface. Hides finance, shift, and study clutter.",
    active: ["medicines", "stock", "appointments", "health", "nearbyCare", "emergency", "checkin", "insurance", "location"]
  },
  mummy: {
    label: "Mummy (Health & Home)",
    roleTag: "Member",
    modeNote: "Diet, thyroid/BP logs, household bills, and consent check-ins synced with caregivers.",
    active: ["medicines", "health", "diet", "wellness", "bills", "routine", "checkin", "homeMaintenance", "insurance"]
  },
  parent: {
    label: "Working Parent (Lead)",
    roleTag: "Owner",
    modeNote: "Runs Autopilot Safe to Spend, 2-Layer Family Money, Work Shifts, Vehicles, and Home AMC.",
    active: ["bills", "subscriptions", "expenses", "insurance", "digitalKeys", "work", "travel", "vehicles", "homeMaintenance", "nearbyCare"]
  },
  student: {
    label: "Student / First Job",
    roleTag: "Member",
    modeNote: "Study Tutor (20M/40M/80M papers), first salary EMIs, fitness streaks, and Safe Places.",
    active: ["study", "routine", "tasks", "fitness", "wellness", "bills", "subscriptions", "expenses", "digitalKeys", "location"]
  },
  nri: {
    label: "NRI Child (Caregiver)",
    roleTag: "Caregiver",
    modeNote: "Tracks India parents remotely with INR/USD/AED display, flight countdowns & Doctor Briefs.",
    active: ["medicines", "stock", "appointments", "nearbyCare", "checkin", "expenses", "insurance", "travel", "emergency"]
  }
};

const PERMISSION_LAYERS = [
  "1. Plan Seats",
  "2. Group Role",
  "3. Module Access",
  "4. Caregiver Consent",
  "5. Two-Layer Money"
] as const;

export function FeaturesExplorerClient() {
  const [role, setRole] = useState<RoleId>("papa");
  const [selected, setSelected] = useState<ModuleKey[]>(ROLE_PRESETS.papa.active);
  const [softDisabled, setSoftDisabled] = useState<ModuleKey[]>([]);

  const applyPreset = (nextRole: RoleId) => {
    setRole(nextRole);
    setSelected(ROLE_PRESETS[nextRole].active);
    setSoftDisabled([]);
  };

  const toggleModule = (key: ModuleKey) => {
    setSelected((prev) => {
      if (prev.includes(key)) {
        setSoftDisabled((sd) => (sd.includes(key) ? sd : [...sd, key]));
        return prev.filter((k) => k !== key);
      }
      setSoftDisabled((sd) => sd.filter((k) => k !== key));
      return [...prev, key];
    });
  };

  const analysis = useMemo(() => {
    const activeSet = new Set(selected);
    const activeCoaches = new Set<string>(["WiseAI App-Wide Assistant (49 actions)"]);
    for (const m of ALL_24_MODULES) {
      if (activeSet.has(m.key) && m.coach) activeCoaches.add(m.coach);
    }

    const bridges: string[] = [];
    if (activeSet.has("health") || activeSet.has("nearbyCare") || activeSet.has("diet")) {
      bridges.push("Health Alert → Diet Goal → Nearby Care Filter & Doctor Brief");
    }
    if (activeSet.has("medicines") || activeSet.has("stock")) {
      bridges.push("Low Stock Alert → 1-Tap Family Chat Refill Prompt");
    }
    if (activeSet.has("bills") || activeSet.has("homeMaintenance") || activeSet.has("expenses")) {
      bridges.push("Power Bill Spike (≥30%) → Trust-Scored AC Service Center Link");
    }
    if (activeSet.has("travel") && activeSet.has("expenses")) {
      bridges.push("Travel Plan Cost → Autopilot Budget & EMI Impact Verifier");
    }
    if (bridges.length === 0) {
      bridges.push("Cross-Module Voice Batch (Hindi / Gujarati / English to Reminders & Expenses)");
    }

    return {
      coaches: Array.from(activeCoaches),
      bridges
    };
  }, [selected]);

  const preset = ROLE_PRESETS[role];

  return (
    <section className="v12-s pt-4" aria-labelledby="module-builder-heading">
      <div className="v12-wrap">
        <div className="v12-card p-6 sm:p-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="pillb">Interactive PRD Module &amp; AI Bridge Configurator</span>
              <h2
                id="module-builder-heading"
                className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl"
              >
                Toggle all 24 modules per family member
              </h2>
              <p className="mt-1 text-sm text-[var(--mute)]">
                Matches the real Family Hub Step-3 setup flow: only selected modules appear on the member&apos;s card, while turning off a module soft-hides it without deleting historical logs.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2 self-start rounded-2xl border border-indigo-200 bg-[#EEEBFF] px-4 py-2.5 text-xs font-extrabold text-[#5B3FE4]">
              <span>Active: {selected.length} / 24</span>
              {softDisabled.length > 0 ? (
                <span className="rounded-full bg-white px-2 py-0.5 text-[11px] text-emerald-700">
                  {softDisabled.length} soft-disabled (history kept)
                </span>
              ) : null}
            </div>
          </div>

          {/* Role Preset Buttons */}
          <div className="mt-5 flex flex-wrap gap-2">
            {(Object.keys(ROLE_PRESETS) as RoleId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => applyPreset(id)}
                className={cn(
                  "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all",
                  role === id
                    ? "bg-[#5B3FE4] text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-[#5B3FE4]/50"
                )}
              >
                <Users className="h-3.5 w-3.5" aria-hidden />
                {ROLE_PRESETS[id].label}
              </button>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-[#F6F7FB] px-4 py-3 text-xs">
            <span className="font-medium text-slate-700">{preset.modeNote}</span>
            <span className="rounded-full bg-white px-2.5 py-1 font-bold text-[#5B3FE4]">
              Group Role: {preset.roleTag}
            </span>
          </div>

          {/* 24 Module Toggles */}
          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {ALL_24_MODULES.map((m) => {
              const on = selected.includes(m.key);
              const isSoft = softDisabled.includes(m.key);
              return (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => toggleModule(m.key)}
                  aria-pressed={on}
                  className={cn(
                    "flex min-h-[44px] items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition-all",
                    on
                      ? "border-[#5B3FE4]/45 bg-[#EEEBFF]/65 text-slate-950 shadow-sm"
                      : "border-slate-200/80 bg-white text-slate-500 hover:border-slate-300"
                  )}
                >
                  <span className="min-w-0">
                    <span className="block truncate">{m.name}</span>
                    <span className="block text-[10px] font-medium text-slate-500">
                      {isSoft ? "Soft-disabled · history safe" : m.group}
                    </span>
                  </span>
                  <CheckCircle2
                    className={cn("h-4 w-4 shrink-0", on ? "text-[#5B3FE4]" : "text-slate-300")}
                    aria-hidden
                  />
                </button>
              );
            })}
          </div>

          {/* Live AI Coaches + Permission Layers + Cross-Module Bridges Output */}
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-indigo-200/70 bg-[#F8F7FF] p-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5B3FE4]">
                <Bot className="h-4 w-4" aria-hidden />
                Active AI Coaches ({analysis.coaches.length})
              </div>
              <ul className="mt-2.5 space-y-1.5 text-xs font-medium text-slate-700">
                {analysis.coaches.map((c) => (
                  <li key={c} className="flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#5B3FE4]" aria-hidden />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                <Layers className="h-4 w-4" aria-hidden />
                Super-App Bridges ({analysis.bridges.length})
              </div>
              <ul className="mt-2.5 space-y-1.5 text-xs font-medium text-slate-700">
                {analysis.bridges.map((b) => (
                  <li key={b} className="flex items-start gap-1.5">
                    <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-700">
                <ShieldCheck className="h-4 w-4 text-[#5B3FE4]" aria-hidden />
                5 Separated Permission Layers
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {PERMISSION_LAYERS.map((layer) => (
                  <span
                    key={layer}
                    className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700"
                  >
                    {layer}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-slate-600">
                Owner/Admin status never exposes personal transactions, health logs, or private chats without consent.
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3 text-xs font-bold text-[#5B3FE4]">
            <Link href="/family-hub" className="inline-flex items-center gap-1 hover:underline">
              Explore Family Hub &amp; Group Chat <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
            <Link href="/autopilot" className="inline-flex items-center gap-1 hover:underline">
              Test Autopilot &amp; Loan Killer <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
            <Link href="/wiseai" className="inline-flex items-center gap-1 hover:underline">
              Try Bilingual Voice Batch &amp; 9 AI Coaches <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
