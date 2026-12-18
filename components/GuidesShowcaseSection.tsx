"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Calculator } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionShell } from "@/components/SectionShell";
import { GuideBadgeIcon } from "@/components/GuideAnimations";
import { GUIDES } from "@/lib/guides-data";
import { cn } from "@/components/cn";

export function GuidesShowcaseSection() {
  return (
    <SectionShell
      id="guides"
      eyebrow="Deep-dive guides & interactive tools"
      title="Explore every module in detail."
      subtitle="See live how Autopilot locks savings & EMIs, how Family Hub organizes 22 modules per member, and how WiseAI & Caregiver alerts keep everyone safe."
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-emerald-200/80 bg-gradient-to-r from-emerald-50/90 via-white to-indigo-50/80 p-5 shadow-sm dark:border-emerald-500/25 dark:from-emerald-950/30 dark:via-slate-900/70 dark:to-indigo-950/30 sm:p-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
            <Calculator className="h-3.5 w-3.5" />
            New: Autopilot Safe-to-Spend &amp; Loan Killer
          </span>
          <h3 className="mt-2 font-display text-xl font-bold text-slate-950 dark:text-white">
            Test Safe to Spend Today, Bounce Shield &amp; Extra EMI Savings live
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Available in English, हिंदी &amp; ગુજરાતી: enter any salary, locked EMIs, or loan balance to preview your exact daily budget and interest saved.
          </p>
        </div>
        <Link
          href="/autopilot"
          className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition-transform hover:-translate-y-0.5 hover:bg-indigo-700"
        >
          Open Autopilot Calculator
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GUIDES.map((g, i) => (
          <Reveal
            key={g.slug}
            delay={Math.min(i * 0.04, 0.2)}
            className={cn((i === 0 || i === GUIDES.length - 1) && "lg:col-span-2")}
          >
            <Link
              href={g.path}
              className="group flex h-full flex-col justify-between rounded-3xl border border-slate-200/80 bg-white/85 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-premium dark:border-white/10 dark:bg-slate-800/75 dark:hover:border-indigo-500/40"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                    <GuideBadgeIcon slug={g.slug} />
                    {g.category}
                  </span>
                  <span className="shrink-0 whitespace-nowrap text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {g.readTime}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-slate-950 group-hover:text-indigo-700 dark:text-white dark:group-hover:text-indigo-300">
                  {g.definitionTerm}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {g.cardSummary}
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-300">
                Read full guide &amp; try demo
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <div className="mt-6 flex justify-center">
        <Link
          href="/guides"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 shadow-sm transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-white/10 dark:bg-slate-800 dark:text-slate-100"
        >
          <BookOpen className="h-4 w-4 text-indigo-500" />
          Browse All 10 Feature Guides &amp; Tools
        </Link>
      </div>
    </SectionShell>
  );
}
