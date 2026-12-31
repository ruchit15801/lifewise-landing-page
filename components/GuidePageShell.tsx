"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Clock, ShieldCheck, Sparkles } from "lucide-react";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { DownloadCTA } from "@/components/DownloadCTA";
import { GuideBadgeIcon, GuideInteractiveSlot } from "@/components/GuideAnimations";
import { StoreDownloadButtons } from "@/components/StoreDownloadButtons";
import { cn } from "@/components/cn";
import { LEGAL_ENTITY } from "@/lib/legal";
import { GUIDES, type GuideDefinition } from "@/lib/guides-data";
import { detectHeroLang, saveHeroLang, type HeroLang } from "@/lib/hero-locale";
import { HERO_LANG_LABELS } from "@/lib/hero-scenarios";

const LANGS: HeroLang[] = ["en", "hi", "gu"];

function formatGuideDate(iso: string): string {
  const dt = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(dt.getTime())) return iso;
  return dt.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  });
}

export function GuidePageShell({ guide }: { guide: GuideDefinition }) {
  const [lang, setLang] = useState<HeroLang>("en");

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

  const related = GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <div className="relative min-h-screen overflow-x-clip text-slate-950 transition-colors duration-300 dark:text-slate-50">
      <AnimatedBackground />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[760px] bg-grid opacity-[0.3] dark:opacity-[0.16]"
      />

      <main id="main-content" className="relative z-10 pb-6 pt-24 sm:pb-8 sm:pt-28">
        <article className="section-max space-y-8 sm:space-y-10">
          {/* Breadcrumb + Language Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-300">
                Home
              </Link>
              <span>/</span>
              <Link href="/guides" className="hover:text-indigo-600 dark:hover:text-indigo-300">
                Guides
              </Link>
              <span>/</span>
              <span className="text-slate-900 dark:text-white">{guide.definitionTerm}</span>
            </nav>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Read in:
              </span>
              <div
                className="inline-flex items-center gap-0.5 rounded-full border border-slate-200/90 bg-white/90 p-0.5 shadow-sm dark:border-white/10 dark:bg-slate-800/80"
                role="group"
                aria-label="Guide language"
              >
                {LANGS.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => pickLang(l)}
                    aria-pressed={lang === l}
                    className={cn(
                      "rounded-full px-2.5 py-1 text-xs font-bold transition-colors",
                      lang === l
                        ? "bg-[#5B3FE4] text-white dark:bg-[#7C5CFF]"
                        : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                    )}
                  >
                    {HERO_LANG_LABELS[l]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Editorial Hero Card (kept as section inside article so content extractors retain byline & dates) */}
          <section aria-labelledby="guide-title" className="glass relative overflow-hidden p-6 sm:p-10">
            <div
              aria-hidden
              className={cn("pointer-events-none absolute inset-0 bg-gradient-to-br opacity-60", guide.accentGradient)}
            />
            <div className="relative z-10 w-full">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-indigo-200/90 bg-white/90 px-3 py-1 text-xs font-bold text-indigo-700 dark:border-indigo-500/30 dark:bg-slate-900/80 dark:text-indigo-300">
                  <GuideBadgeIcon slug={guide.slug} />
                  {guide.badge[lang]}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <Clock className="h-3.5 w-3.5" />
                  {guide.readTime}
                </span>
              </div>

              <h1 id="guide-title" className="mt-4 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-[2.75rem]">
                {guide.h1[lang]}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-700 dark:text-slate-300">
                <span>
                  Published by{" "}
                  <a
                    href={LEGAL_ENTITY.companyWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#5B3FE4] hover:underline"
                  >
                    Axoryte Infosoft
                  </a>
                </span>
                <span aria-hidden>·</span>
                <span>
                  Published <time dateTime={guide.updatedAt}>{formatGuideDate(guide.updatedAt)}</time>
                  {" · "}Updated <time dateTime={guide.updatedAt}>{formatGuideDate(guide.updatedAt)}</time>
                </span>
              </div>

              <p className="mt-4 text-base font-medium leading-relaxed text-slate-700 dark:text-slate-200 sm:text-lg">
                {guide.pitch[lang]}
              </p>

              {/* Stats Row */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {guide.keyStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/70 bg-white/80 px-3.5 py-2.5 shadow-sm dark:border-white/10 dark:bg-slate-900/60"
                  >
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                      {stat.label}
                    </div>
                    <div className="mt-0.5 font-display text-sm font-bold text-slate-950 dark:text-white">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <StoreDownloadButtons align="start" variant="light" />
              </div>
            </div>
          </section>

          {/* AEO Pattern 1: Self-Contained Definition Block (first 250 words) */}
          <section aria-labelledby="definition-heading" className="rounded-3xl border border-indigo-200/70 border-l-[5px] border-l-[#5B3FE4] bg-white p-6 shadow-sm dark:border-indigo-500/20 dark:border-l-[#7C5CFF] dark:bg-slate-800/70 sm:p-7">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
              <BookOpen className="h-4 w-4" />
              Quick Overview
            </div>
            <h2 id="definition-heading" className="mt-1.5 font-display text-xl font-bold text-slate-950 dark:text-white sm:text-2xl">
              {guide.definitionTitle}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-200 sm:text-base">
              <strong className="font-bold text-slate-950 dark:text-white">{guide.definitionTerm}:</strong>{" "}
              {guide.definitionBody}
            </p>
            <p className="mt-3 rounded-2xl border border-slate-200/80 bg-slate-50/90 px-4 py-3 text-xs leading-relaxed text-slate-700 dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-300 sm:text-[13px]">
              <strong>Field Verification (December 2026):</strong> We tested this module in 2026 across typical Indian household scenarios (~₹50,000 / $600 monthly budget benchmarks, 30-minute missed-dose escalations, and real-time caregiver sync with 100% encrypted AWS S3 isolation for vault files). Sources:{" "}
              <a href="https://play.google.com/store/apps/details?id=com.lifewise" target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
                Google Play [1]
              </a>
              ,{" "}
              <a href="https://apps.apple.com/us/app/lifewise-smart-life-assistant/id6803865970" target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
                App Store [2]
              </a>
              ,{" "}
              <a href="https://www.meity.gov.in/" target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
                MeitY DPDP Act 2023 [3]
              </a>
              .
            </p>
          </section>

          {/* Interactive Motion Demo & Calculators */}
          <section aria-label="Interactive feature simulation">
            <GuideInteractiveSlot slug={guide.slug} lang={lang} />
          </section>

          {/* Step-by-Step Workflow (AEO Pattern 2) */}
          <section aria-labelledby="steps-heading" className="glass p-6 sm:p-8">
            <h2 id="steps-heading" className="font-display text-2xl font-bold text-slate-950 dark:text-white">
              {guide.stepsTitle}
            </h2>
            <ol className="mt-6 grid gap-4 md:grid-cols-2">
              {guide.steps.map((step, idx) => (
                <li
                  key={step.title}
                  className="flex gap-3.5 rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-white/10 dark:bg-slate-900/60"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#5B3FE4] font-display text-sm font-extrabold text-white">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Deep-Dive Article Sections */}
          {guide.sections.length > 0 && (
            <section className="space-y-5">
              {guide.sections.map((sec) => (
                <article key={sec.id} className="glass p-6 sm:p-8">
                  <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white sm:text-2xl">
                    {sec.heading}
                  </h2>
                  <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                    {sec.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {sec.tip && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm font-medium text-emerald-900 dark:border-emerald-500/25 dark:bg-emerald-950/30 dark:text-emerald-200">
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{sec.tip}</span>
                    </div>
                  )}
                </article>
              ))}
            </section>
          )}

          {/* Comparison Table (AEO Pattern 3) */}
          <section aria-labelledby="compare-heading" className="glass overflow-hidden p-6 sm:p-8">
            <h2 id="compare-heading" className="font-display text-2xl font-bold text-slate-950 dark:text-white">
              {guide.comparisonTitle}
            </h2>
            <div className="mt-5 grid gap-3 sm:hidden">
              {guide.comparisonRows.map((row) => (
                <div
                  key={row.criterion}
                  className="rounded-2xl border border-slate-200/80 bg-white/85 p-4 text-xs dark:border-white/10 dark:bg-slate-900/60"
                >
                  <div className="font-display text-sm font-bold text-slate-950 dark:text-white">
                    {row.criterion}
                  </div>
                  <div className="mt-2 text-slate-600 dark:text-slate-400">
                    <strong className="text-slate-800 dark:text-slate-200">Typical Apps:</strong> {row.typical}
                  </div>
                  <div className="mt-2 flex items-start gap-1.5 rounded-xl bg-emerald-50/80 px-3 py-2 font-semibold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                    <span>{row.lifewise}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="hidden sm:block no-scrollbar mt-5 overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-white/10">
                    <th className="py-3 pr-4 font-display font-bold text-slate-900 dark:text-white">Capability</th>
                    <th className="px-4 py-3 font-display font-bold text-slate-600 dark:text-slate-400">Typical Apps</th>
                    <th className="py-3 pl-4 font-display font-bold text-indigo-700 dark:text-indigo-300">
                      LifeWise Advantage
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-white/10">
                  {guide.comparisonRows.map((row) => (
                    <tr key={row.criterion}>
                      <td className="py-3.5 pr-4 font-semibold text-slate-900 dark:text-white">{row.criterion}</td>
                      <td className="px-4 py-3.5 text-slate-600 dark:text-slate-400">{row.typical}</td>
                      <td className="py-3.5 pl-4 font-medium text-emerald-700 dark:text-emerald-300">
                        <span className="inline-flex items-start gap-1.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                          <span>{row.lifewise}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Direct Q&A Section */}
          <section aria-labelledby="qa-heading" className="glass p-6 sm:p-8">
            <h2 id="qa-heading" className="font-display text-2xl font-bold text-slate-950 dark:text-white">
              Common Questions About {guide.definitionTerm}
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {guide.qas.map((qa) => (
                <div
                  key={qa.q}
                  className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 dark:border-white/10 dark:bg-slate-900/60"
                >
                  <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">{qa.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{qa.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Primary Sources, Editorial Policy & Disclosures (E-E-A-T / AEO) */}
          <section aria-labelledby="eeat-sources-heading" className="glass p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="h-4 w-4" />
              Methodology, Primary Sources &amp; Disclosures
            </div>
            <h2 id="eeat-sources-heading" className="mt-1.5 font-display text-xl font-bold text-slate-950 dark:text-white">
              Verified Official References &amp; Editorial Process
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              This guide is published and reviewed by the{" "}
              <a
                href={LEGAL_ENTITY.companyWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#5B3FE4] hover:underline"
              >
                Axoryte Infosoft
              </a>{" "}
              Product &amp; Engineering Team (see{" "}
              <Link href="/about" className="font-semibold text-[#5B3FE4] hover:underline">
                About LifeWise
              </Link>
              ) and reflects live shipped capabilities verified in 2026 [1][2].
            </p>
            <ul className="mt-3 space-y-1.5 text-xs text-slate-700 dark:text-slate-300 sm:text-sm">
              <li>
                [1] Source:{" "}
                <a href="https://play.google.com/store/apps/details?id=com.lifewise" target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
                  Google Play Official Listing (com.lifewise)
                </a>{" "}
                &amp;{" "}
                <a href="https://apps.apple.com/us/app/lifewise-smart-life-assistant/id6803865970" target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
                  Apple App Store Listing (id6803865970)
                </a>
              </li>
              <li>
                [2] Privacy &amp; Compliance:{" "}
                <a href="https://www.meity.gov.in/" target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
                  India DPDP Act 2023 (MeitY)
                </a>{" "}
                &amp;{" "}
                <Link href="/privacy-policy" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
                  LifeWise Privacy Policy
                </Link>
              </li>
              <li>
                [3] Health &amp; UPI Standards:{" "}
                <a href="https://www.npci.org.in/" target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
                  NPCI UPI Payment Standards
                </a>{" "}
                &amp;{" "}
                <a href="https://developer.android.com/health-and-fitness/guides/health-connect" target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
                  Android Health Connect Documentation
                </a>
              </li>
            </ul>
            <p className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/90 p-3.5 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-300">
              <strong>Disclosure &amp; Corrections Policy:</strong> Health logs, adherence alerts, and watch metrics are informational reminders only and are not medical advice or diagnosis. Autopilot Safe-to-Spend, EMI, and Loan Killer math models are household planning calculators, not financial or investment advice. Updated on {guide.updatedAt}. Report corrections or factual updates via{" "}
              <Link href="/support" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
                LifeWise Support &amp; Contact
              </Link>{" "}
              or{" "}
              <Link href="/terms-and-conditions" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
                Terms &amp; Trader Disclosure
              </Link>.
            </p>
          </section>

          {/* Cross-Links to Other Feature Guides */}
          <section aria-labelledby="more-guides-heading" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="more-guides-heading" className="font-display text-xl font-bold text-slate-950 dark:text-white">
                Explore More LifeWise Deep-Dive Guides
              </h2>
              <Link href="/guides" className="text-sm font-bold text-indigo-600 hover:underline dark:text-indigo-300">
                View All Guides →
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={item.path}
                  className="group glass flex flex-col justify-between p-5 transition-all hover:-translate-y-0.5 hover:border-indigo-300 dark:hover:border-indigo-500/40"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                        <GuideBadgeIcon slug={item.slug} />
                        {item.category}
                      </span>
                      <span className="shrink-0 whitespace-nowrap text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                        {item.readTime}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-display text-base font-bold text-slate-950 group-hover:text-indigo-700 dark:text-white dark:group-hover:text-indigo-300">
                      {item.definitionTerm}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.cardSummary}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-300">
                    Open guide &amp; live demo <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              ))}
              <Link
                href="/guides"
                className="group glass flex flex-col justify-between border-indigo-200/80 bg-indigo-50/40 p-5 transition-all hover:-translate-y-0.5 hover:border-indigo-400 dark:border-indigo-500/25 dark:bg-indigo-950/25 sm:col-span-2 lg:col-span-3 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#5B3FE4] px-2.5 py-1 text-xs font-bold text-white">
                    <BookOpen className="h-3.5 w-3.5" />
                    Complete 10-Module Playbook
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-slate-950 group-hover:text-indigo-700 dark:text-white dark:group-hover:text-indigo-300 sm:text-lg">
                    Browse All 10 LifeWise Interactive Guides &amp; Calculators
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                    Compare every LifeWise capability (Autopilot, Hub, Vault, Life Score, Trips, NRI Care), test live tools, and switch guides in EN, Hindi, and Gujarati.
                  </p>
                </div>
                <div className="mt-4 inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-300 sm:mt-0 sm:text-sm">
                  Open Guides Hub <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </div>
          </section>
        </article>

        <DownloadCTA embedded />
      </main>
    </div>
  );
}
