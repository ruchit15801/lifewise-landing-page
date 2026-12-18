"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { DownloadCTA } from "@/components/DownloadCTA";
import { GuideBadgeIcon } from "@/components/GuideAnimations";
import { cn } from "@/components/cn";
import { GUIDES } from "@/lib/guides-data";
import { detectHeroLang, saveHeroLang, type HeroLang } from "@/lib/hero-locale";
import { HERO_LANG_LABELS } from "@/lib/hero-scenarios";

const LANGS: HeroLang[] = ["en", "hi", "gu"];

const CATEGORIES = [
  "All",
  "Money & EMIs",
  "Core Architecture",
  "Family Care & Health",
  "Household Finance",
  "AI & Privacy",
  "Safety & Wearables",
  "Vault & Assets",
  "Insights & Automation",
  "Travel & Visits",
  "NRI & Elder Care"
] as const;

export function GuidesHubClient() {
  const [lang, setLang] = useState<HeroLang>("en");
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");

  useEffect(() => {
    let cancelled = false;
    void detectHeroLang().then((detected) => {
      if (!cancelled) setLang(detected);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const pickLang = useCallback((next: HeroLang) => {
    setLang(next);
    saveHeroLang(next);
  }, []);

  const filtered = cat === "All" ? GUIDES : GUIDES.filter((g) => g.category === cat);

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-900 dark:text-slate-50">
      <AnimatedBackground />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[760px] bg-grid opacity-[0.3] dark:opacity-[0.16]" />

      <main id="main-content" className="relative z-10 pb-6 pt-24 sm:pb-8 sm:pt-28">
        <div className="section-max space-y-7 sm:space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-300">Home</Link>
              <span>/</span>
              <span className="text-slate-900 dark:text-white">Guides &amp; Product Library</span>
            </nav>

            <div className="inline-flex items-center gap-0.5 rounded-full border border-slate-200/90 bg-white/90 p-0.5 shadow-sm dark:border-white/10 dark:bg-slate-800/80">
              {LANGS.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => pickLang(l)}
                  aria-pressed={lang === l}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-xs font-bold transition-colors",
                    lang === l ? "bg-slate-900 text-white dark:bg-indigo-600" : "text-slate-600 dark:text-slate-300"
                  )}
                >
                  {HERO_LANG_LABELS[l]}
                </button>
              ))}
            </div>
          </div>

          <header className="glass p-6 sm:p-10">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
              <BookOpen className="h-3.5 w-3.5" />
              LifeWise Deep-Dive Guides &amp; Interactive Playbook
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
              How LifeWise Runs Your Money, EMIs, Medicines &amp; Family Hub
            </h1>
            <p className="mt-4 w-full text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              Explore every core capability of{" "}
              <strong className="text-slate-900 dark:text-white">LifeWise: Your Smart Life Assistant</strong>{" "}
              with live working calculators (Safe to Spend Today, Bounce Shield, Loan Killer, 0-100 Life Score),
              insurance &amp; DigiLocker vault tools, flight/IRCTC countdowns, NRI parent care, and EN / हिंदी / ગુજરાતી walkthroughs.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/autopilot"
                className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-700"
              >
                <Sparkles className="h-4 w-4" />
                Open Live Autopilot &amp; Loan Killer Calculator
              </Link>
              <Link
                href="/support"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 dark:border-white/10 dark:bg-slate-800 dark:text-white"
              >
                India Support &amp; Contact
              </Link>
            </div>
          </header>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                  cat === c
                    ? "bg-slate-900 text-white dark:bg-indigo-600"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-300 dark:border-white/10 dark:bg-slate-800 dark:text-slate-300"
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((guide, index) => (
              <Link
                key={guide.slug}
                href={guide.path}
                className={cn(
                  "group glass flex flex-col justify-between overflow-hidden p-6 transition-all hover:-translate-y-1 hover:border-indigo-300 dark:hover:border-indigo-500/40",
                  cat === "All" && (index === 0 || index === filtered.length - 1) && "lg:col-span-2"
                )}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                      <GuideBadgeIcon slug={guide.slug} />
                      {guide.category}
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {guide.readTime}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-slate-950 group-hover:text-indigo-700 dark:text-white dark:group-hover:text-indigo-300">
                    {guide.definitionTerm}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {guide.pitch[lang]}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-slate-200/70 pt-4 text-xs font-bold text-indigo-600 dark:border-white/10 dark:text-indigo-300">
                  <span>Open full guide &amp; interactive tools</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        <DownloadCTA embedded />
      </main>
    </div>
  );
}
