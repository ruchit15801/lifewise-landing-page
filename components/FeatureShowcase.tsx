"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BellRing,
  Bot,
  CheckCircle2,
  Gauge,
  HeartPulse,
  PieChart,
  Receipt,
  RotateCcw,
  ScanLine,
  ShieldCheck,
  Users,
  Wallet,
  Workflow
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/components/cn";
import { Reveal } from "@/components/Reveal";
import { SectionShell } from "@/components/SectionShell";
import { LifeWisePhoneScene, screenBeat, type PhoneScreen } from "@/components/LifeWisePhoneScene";

type Feature = {
  key: string;
  icon: LucideIcon;
  title: string;
  point: string;
  detail: string;
  screens: PhoneScreen[];
};

const features: Feature[] = [
  {
    key: "hub",
    icon: Users,
    title: "Family Hub",
    point: "Every member gets a card. Medicines, bills and check-ins sit on the person.",
    detail: "Papa, Mummy and you share one Hub. The update is live for whoever is connected.",
    screens: [
      {
        type: "hub",
        people: [
          { name: "Papa", note: "Medicine due · 8 PM", ok: false },
          { name: "Mummy", note: "I'm OK · 9:03 AM", ok: true },
          { name: "Ruchit", note: "Bijli paid · ₹2,458", ok: true }
        ]
      }
    ]
  },
  {
    key: "meds",
    icon: BellRing,
    title: "Medicines",
    point: "Papa gets the reminder. If he misses it, you and Priya get the alert.",
    detail: "Senior Mode is one Taken button. Caregivers are not guessing in WhatsApp.",
    screens: [
      { type: "dose", person: "Papa", medicine: "Amlodipine 5mg", when: "8:00 AM" },
      { type: "dose", person: "Papa", medicine: "Amlodipine 5mg", when: "8:12 AM", taken: true },
      {
        type: "caregiver",
        person: "Papa",
        title: "Marked Taken",
        body: "8:12 AM · synced to you and Priya",
        done: true
      }
    ]
  },
  {
    key: "bills",
    icon: Receipt,
    title: "Autopilot & Bills",
    point: "Locks savings, EMIs, and fixed bills upfront. Safe to Spend Today updates live with 3d/1d alerts.",
    detail: "Bounce Shield warns before low-balance auto-debits fail, and paid bills never double-deduct.",
    screens: [
      { type: "bill", name: "UGVCL Electricity", amount: "₹2,458", due: "15 Oct" },
      { type: "lock", clock: "9:10", title: "Autopilot · Safe ₹1,000 today", body: "EMIs & bills locked · Electricity due in 3d" },
      { type: "bill", name: "UGVCL Electricity", amount: "₹2,458", due: "15 Oct", paid: true }
    ]
  },
  {
    key: "money",
    icon: Wallet,
    title: "Family Money",
    point: "Who paid, for whom, and where the salary went. Money Leak flags unused subscriptions.",
    detail: "Not a roommate splitter. It is the household khata on the same Hub.",
    screens: [
      {
        type: "hub",
        people: [
          { name: "Food", note: "₹8,400 this month", ok: false },
          { name: "Bills", note: "₹2,458 paid", ok: true },
          { name: "Meds", note: "₹1,200", ok: true }
        ]
      },
      {
        type: "caregiver",
        person: "Money Leak",
        title: "2 unused subscriptions",
        body: "Still on autopay · ₹399 + ₹299",
        done: false
      }
    ]
  },
  {
    key: "checkin",
    icon: HeartPulse,
    title: "Check-in",
    point: "Mummy taps I'm OK. SOS reaches the family circle with location.",
    detail: "For parents who live alone. You stop calling ten times a night.",
    screens: [
      { type: "checkin", person: "Mummy" },
      { type: "checkin", person: "Mummy", ok: true },
      {
        type: "caregiver",
        person: "Mummy",
        title: "I'm OK · 9:03 AM",
        body: "Family notified. No extra call needed.",
        done: true
      }
    ]
  },
  {
    key: "ai",
    icon: Bot,
    title: "WiseAI",
    point: "Ask in English or Hindi. It answers from your family's data.",
    detail: "Documents stay private. Images are never sent to the assistant.",
    screens: [
      {
        type: "ai",
        question: "Papa ki next medicine kab hai?",
        answer: "Amlodipine tonight at 8:00 PM. Last dose was marked Taken at 8:12 AM."
      },
      {
        type: "ai",
        question: "How much on food this month?",
        answer: "₹8,400 on food. Two unused subscriptions are still on autopay."
      }
    ]
  },
  {
    key: "reports",
    icon: PieChart,
    title: "Reports",
    point: "One month on one page: spend, medicines, bills, then a PDF you can share.",
    detail: "Family and Pro export the PDF. Starter keeps the in-app monthly view.",
    screens: [
      {
        type: "report",
        spend: "₹32,400",
        score: 52,
        rows: [
          { label: "Papa medicines", value: "80% taken" },
          { label: "Bills on time", value: "1 due" },
          { label: "Food", value: "₹8,400" }
        ]
      },
      {
        type: "report",
        spend: "₹32,400",
        score: 68,
        pdf: true,
        rows: [
          { label: "Papa medicines", value: "80% taken" },
          { label: "Bills on time", value: "Paid" },
          { label: "PDF", value: "Oct family report" }
        ]
      }
    ]
  },
  {
    key: "automation",
    icon: Workflow,
    title: "Automation",
    point: "Missed medicine waits 30 minutes, then routes to caregivers. You do not have to remember to ping.",
    detail: "The Hub keeps working when nobody is looking at the phone.",
    screens: [
      { type: "dose", person: "Papa", medicine: "Amlodipine 5mg", when: "8:00 PM" },
      {
        type: "lock",
        clock: "8:30",
        title: "Papa missed the 8 PM dose",
        body: "Automation waited 30 min. Alerting you and Priya."
      },
      {
        type: "caregiver",
        person: "Papa",
        title: "Missed · family alerted",
        body: "You and Priya. Call him, or wait for Taken.",
        done: false
      }
    ]
  },
  {
    key: "score",
    icon: Gauge,
    title: "Life Score",
    point: "One number for household value: budget kept, bills paid, leaks closed.",
    detail: "Same score on Home and Reports. It moves when the family actually acts.",
    screens: [
      { type: "score", value: 52, budget: "48 / 50", bills: "0 / 30", leaks: "4 / 20" },
      { type: "score", value: 71, budget: "48 / 50", bills: "30 / 30", leaks: "12 / 20" }
    ]
  },
  {
    key: "conversion",
    icon: ScanLine,
    title: "Autopilot Engine",
    point: "Detects recurring EMIs and bills, shows Safe to Spend Today, and tests new EMIs + Loan Killer savings.",
    detail: "Confirm Yes / Edit / Ignore on recurring items, pay via GPay/UPI, and stay ahead of every 1st–10th salary-week crunch.",
    screens: [
      { type: "scan", label: "Fixed Money Shield · EMIs Locked" },
      { type: "scan", label: "Safe to Spend Today calculated", amount: "₹1,000/day", due: "₹15k locked", ready: true },
      { type: "bill", name: "Home Loan EMI + Utility", amount: "₹15,000", due: "10th · Protected", paid: true },
      {
        type: "caregiver",
        person: "Loan Killer",
        title: "+₹1,000/mo saves ₹1.42L interest",
        body: "Autopilot keeps you bounce-free",
        done: true
      }
    ]
  },
  {
    key: "e2e",
    icon: Workflow,
    title: "End to end",
    point: "Remind → miss → family alert → pay the bill → the month lands in Reports.",
    detail: "This is the advanced loop. One OS, not five apps glued with screenshots.",
    screens: [
      { type: "dose", person: "Papa", medicine: "Amlodipine 5mg", when: "8:00 AM" },
      {
        type: "lock",
        clock: "8:31",
        title: "Missed dose · family loop",
        body: "Automation already told you. Bill is still due 15 Oct."
      },
      { type: "bill", name: "UGVCL Electricity", amount: "₹2,458", due: "15 Oct", paid: true },
      {
        type: "report",
        spend: "₹32,400",
        score: 71,
        pdf: true,
        rows: [
          { label: "Loop closed", value: "Meds + bill" },
          { label: "PDF", value: "Ready" }
        ]
      }
    ]
  }
];

export function FeatureShowcase({
  embedded = false
}: {
  /** When true, nest under FeatureFocus without duplicating #in-the-app */
  embedded?: boolean;
}) {
  const [active, setActive] = useState(features[0].key);
  const [run, setRun] = useState(0);
  const [step, setStep] = useState(0);
  const activeIndex = Math.max(features.findIndex((f) => f.key === active), 0);
  const feature = features[activeIndex] ?? features[0];
  const Icon = feature.icon;

  useEffect(() => {
    setStep(0);
  }, [active, run]);

  return (
    <SectionShell
      id={embedded ? "all-features" : "in-the-app"}
      className="py-6 sm:py-8"
      eyebrow={embedded ? "All features" : "Inside the app"}
      title={
        embedded
          ? "Every module. Pick one, and the phone shows the loop."
          : "The main features. Then reports, automation, and the full loop."
      }
      subtitle="Hub, medicines, bills, money, check-in, WiseAI, plus Reports, Automation, Life Score, Conversion, and end-to-end. Pick one. The phone is the product."
    >
      {/* Feature Selector Pill Bar */}
      <div
        role="tablist"
        aria-label="Main LifeWise features"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0"
      >
        {features.map((f) => {
          const selected = f.key === active;
          const TabIcon = f.icon;
          return (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setActive(f.key);
                setRun(0);
              }}
              className={cn(
                "inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-150",
                selected
                  ? "border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:border-indigo-500 dark:bg-indigo-500"
                  : "border-slate-200/80 bg-white/90 text-slate-700 shadow-sm hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-indigo-700 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-indigo-400/30 dark:hover:text-indigo-300"
              )}
            >
              <TabIcon
                className={cn(
                  "h-3.5 w-3.5 shrink-0",
                  selected ? "text-indigo-100" : "text-indigo-600 dark:text-indigo-400"
                )}
                aria-hidden
              />
              <span>{f.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main Feature Preview Card */}
      <Reveal>
        <div
          role="tabpanel"
          className="mt-4 overflow-hidden rounded-3xl border border-slate-200/80 bg-white/95 shadow-premium backdrop-blur dark:border-white/10 dark:bg-slate-900/80"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={feature.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-8"
            >
              {/* Left Column: Details & Step Timeline */}
              <div className="flex min-h-0 flex-col">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-200/70 dark:bg-indigo-500/15 dark:text-indigo-300 dark:ring-indigo-400/25">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                        {feature.title}
                      </h3>
                      <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                        Live phone walkthrough
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-slate-200/80 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 dark:border-white/10 dark:bg-slate-800 dark:text-slate-300">
                    {activeIndex + 1} / {features.length}
                  </span>
                </div>

                <p className="mt-4 text-base font-semibold leading-snug text-slate-900 sm:text-[17px] dark:text-white">
                  {feature.point}
                </p>

                <div className="mt-3 flex items-start gap-2.5 rounded-2xl border border-emerald-200/70 bg-emerald-50/70 px-3.5 py-2.5 text-[13px] leading-snug text-slate-700 dark:border-emerald-400/20 dark:bg-emerald-950/25 dark:text-slate-200">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden
                  />
                  <span>{feature.detail}</span>
                </div>

                {/* Live Phone Steps */}
                <div className="mt-4">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400">
                    Screen loop steps
                  </p>
                  <ol className="flex flex-col gap-2">
                    {feature.screens.map((screen, i) => {
                      const beat = screenBeat(screen);
                      const BeatIcon = beat.icon;
                      const on = i === step;
                      const passed = i < step;
                      return (
                        <li
                          key={`${feature.key}-${beat.label}-${i}`}
                          className={cn(
                            "flex items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-sm transition-all duration-200",
                            on
                              ? "border-indigo-200 bg-indigo-50/90 shadow-sm dark:border-indigo-400/30 dark:bg-indigo-500/15"
                              : passed
                                ? "border-emerald-200/70 bg-emerald-50/60 dark:border-emerald-400/20 dark:bg-emerald-500/10"
                                : "border-slate-200/70 bg-slate-50/75 dark:border-white/10 dark:bg-slate-800/45"
                          )}
                        >
                          <span
                            className={cn(
                              "grid h-8 w-8 shrink-0 place-items-center rounded-xl transition-colors",
                              on
                                ? "bg-indigo-600 text-white shadow-sm dark:bg-indigo-500"
                                : passed
                                  ? "bg-emerald-600 text-white"
                                  : "bg-white text-slate-500 ring-1 ring-slate-200/70 dark:bg-slate-900 dark:text-slate-300 dark:ring-white/10"
                            )}
                          >
                            <BeatIcon className="h-4 w-4" aria-hidden />
                          </span>
                          <span className="min-w-0 flex-1 font-medium text-slate-800 dark:text-slate-100">
                            {beat.label}
                          </span>
                          {on ? (
                            <span className="h-2 w-2 shrink-0 animate-ping rounded-full bg-indigo-500" />
                          ) : passed ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <span className="text-[11px] font-semibold text-slate-400">{i + 1}</span>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setRun((n) => n + 1)}
                    className="btn-primary inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-md shadow-indigo-600/20 sm:w-auto"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden />
                    Replay {feature.title}
                  </button>
                </div>
              </div>

              {/* Right Column: Interactive Phone Canvas */}
              <div className="flex items-center justify-center rounded-2xl border border-slate-100 bg-gradient-to-br from-slate-50 via-indigo-50/40 to-emerald-50/30 px-4 py-5 dark:border-white/5 dark:from-slate-800/50 dark:via-indigo-950/20 dark:to-slate-900/50">
                <LifeWisePhoneScene
                  sceneKey={`${feature.key}-${run}`}
                  screens={feature.screens}
                  playing
                  interval={2800}
                  onStep={setStep}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </SectionShell>
  );
}
