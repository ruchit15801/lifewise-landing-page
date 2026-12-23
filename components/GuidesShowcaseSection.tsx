"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Calculator } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";
import { GuideBadgeIcon } from "@/components/GuideAnimations";
import { GUIDES } from "@/lib/guides-data";
import { cn } from "@/components/cn";

export function GuidesShowcaseSection() {
  return (
    <SectionShell
      id="guides"
      eyebrow="Deep-dive guides & tools"
      center
      title="Explore every LifeWise module in detail."
      subtitle="Try working Autopilot Safe-to-Spend & Loan Killer calculators, caregiver simulators, insurance vaults and EN / Hindi / Gujarati guides."
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border border-emerald-200/80 bg-gradient-to-r from-[#DCF7EC]/80 via-white to-[#EEEBFF]/80 p-5 shadow-sm dark:border-emerald-500/25 dark:from-emerald-950/35 dark:via-slate-800 dark:to-indigo-950/35 sm:p-6">
        <div className="max-w-2xl text-left">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCF7EC] px-3 py-1 text-xs font-extrabold text-[#059669] dark:bg-emerald-500/20 dark:text-emerald-300">
            <Calculator className="h-3.5 w-3.5" aria-hidden />
            Live: Autopilot Safe-to-Spend &amp; Loan Killer
          </span>
          <h3 className="mt-2 font-display text-xl font-extrabold text-slate-950 dark:text-white">
            Test Safe to Spend Today, Bounce Shield &amp; Extra EMI Savings live
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Enter any salary, locked EMIs, or active loan balance in English, हिंदी or ગુજરાતી.
          </p>
        </div>
        <Link href="/autopilot" className="btn-primary whitespace-nowrap">
          <span>Open Autopilot Calculator</span>
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GUIDES.map((g, i) => (
          <Link
            key={g.slug}
            href={g.path}
            className={cn(
              "group flex flex-col justify-between rounded-[28px] border border-slate-200/80 bg-white p-5 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#5B3FE4]/40 hover:shadow-premium dark:border-white/10 dark:bg-slate-800/95",
              (i === 0 || i === GUIDES.length - 1) && "lg:col-span-2"
            )}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#EEEBFF] px-3 py-1 text-xs font-bold text-[#5B3FE4] dark:bg-[#5B3FE4]/20 dark:text-[#C4B5FD]">
                  <GuideBadgeIcon slug={g.slug} />
                  {g.category}
                </span>
                <span className="shrink-0 whitespace-nowrap text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {g.readTime}
                </span>
              </div>
              <h3 className="mt-3 font-display text-lg font-extrabold text-slate-950 transition-colors group-hover:text-[#5B3FE4] dark:text-white dark:group-hover:text-[#C4B5FD]">
                {g.definitionTerm}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {g.cardSummary}
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#5B3FE4] dark:text-[#C4B5FD]">
              <span>Read full guide &amp; try demo</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-6 flex justify-center">
        <Link href="/guides" className="btn-secondary">
          <BookOpen className="h-4 w-4 text-[#5B3FE4]" aria-hidden />
          <span>Browse All 10 Feature Guides &amp; Tools</span>
        </Link>
      </div>
    </SectionShell>
  );
}
