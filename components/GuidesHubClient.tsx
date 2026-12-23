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
    <div className="relative min-h-screen overflow-x-clip">
      <AnimatedBackground />

      <main id="main-content" className="relative z-10 pb-6 pt-24 sm:pb-8 sm:pt-28">
        <div className="section-max space-y-6 sm:space-y-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <Link href="/" className="hover:text-[#5B3FE4] dark:hover:text-[#C4B5FD]">Home</Link>
              <span>/</span>
              <span className="text-slate-900 dark:text-white">Guides &amp; Product Library</span>
            </nav>

            <div className="inline-flex items-center gap-0.5 rounded-full border border-slate-200/90 bg-white/95 p-0.5 shadow-sm dark:border-white/10 dark:bg-slate-800/85">
              {LANGS.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => pickLang(l)}
                  aria-pressed={lang === l}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-xs font-bold transition-colors",
                    lang === l ? "bg-[#5B3FE4] text-white" : "text-slate-600 dark:text-slate-300"
                  )}
                >
                  {HERO_LANG_LABELS[l]}
                </button>
              ))}
            </div>
          </div>

          <header className="v12-card p-6 sm:p-10">
            <span className="v12-pill-eyebrow">
              <BookOpen className="h-3.5 w-3.5" aria-hidden />
              LifeWise Deep-Dive Guides &amp; Interactive Playbook
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-5xl dark:text-white">
              How LifeWise runs your <span className="v12-grad-text">Money, EMIs, Medicines &amp; Family Hub.</span>
            </h1>
            <p className="mt-3 w-full text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Explore every capability of{" "}
              <strong className="text-slate-900 dark:text-white">LifeWise: Your Smart Life Assistant</strong>{" "}
              with live working calculators (Safe to Spend Today, Bounce Shield, Loan Killer, 0-100 Life Score),
              insurance &amp; DigiLocker vault tools, flight/IRCTC countdowns, NRI parent care, and EN / हिंदी / ગુજરાતી walkthroughs.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/autopilot" className="btn-primary">
                <Sparkles className="h-4 w-4" aria-hidden />
                <span>Open Live Autopilot &amp; Loan Killer</span>
              </Link>
              <Link href="/support" className="btn-secondary">
                India Support &amp; Contact
              </Link>
            </div>
          </header>

          {/* Filter Pills */}
          <div className="no-scrollbar flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors",
                  cat === c
                    ? "border-[#5B3FE4] bg-[#5B3FE4] text-white"
                    : "border-slate-200/85 bg-white text-slate-700 hover:border-[#5B3FE4]/40 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200"
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((guide, index) => (
              <Link
                key={guide.slug}
                href={guide.path}
                className={cn(
                  "group v12-card flex flex-col justify-between overflow-hidden p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#5B3FE4]/40",
                  cat === "All" && (index === 0 || index === filtered.length - 1) && "lg:col-span-2"
                )}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#EEEBFF] px-3 py-1 text-xs font-bold text-[#5B3FE4] dark:bg-[#5B3FE4]/20 dark:text-[#C4B5FD]">
                      <GuideBadgeIcon slug={guide.slug} />
                      {guide.category}
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                      {guide.readTime}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-xl font-extrabold text-slate-950 transition-colors group-hover:text-[#5B3FE4] dark:text-white dark:group-hover:text-[#C4B5FD]">
                    {guide.definitionTerm}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {guide.pitch[lang]}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-200/70 pt-3.5 text-xs font-bold text-[#5B3FE4] dark:border-white/10 dark:text-[#C4B5FD]">
                  <span>Open full guide &amp; interactive tools</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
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
