import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { LwIcon } from "@/components/v12/LwIcon";
import { FeaturesExplorerClient } from "@/components/FeaturesExplorerClient";
import { ShelfSectionV12 } from "@/components/v12/SetupAndShowcaseV12";
import {
  V12_MODULES,
  V12CtaBand,
  V12PageHead,
  V12QuickAnswer
} from "@/components/v12/V12PageLayout";
import { breadcrumbSchema, featureItemListSchema } from "@/lib/json-ld";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const TITLE = "24 Modules for Every Family Member | LifeWise Features";
const DESC =
  "Medicines, nearby doctors, Autopilot bills, Digital Keys, Work Shifts, Family Money, vehicles & location. Explore all 24 LifeWise modules per member.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/features` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/features`,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESC,
    locale: "en_IN",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: TITLE }]
  }
};

export default function FeaturesPage() {
  return (
    <>
      <JsonLd
        data={[
          featureItemListSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Features", path: "/features" }
          ])
        ]}
      />
      <main id="main-content" className="overflow-x-clip">
        <V12PageHead
          crumb="Features"
          titleLead="24 modules."
          titleDark="One card per person."
          lead="Switch on only what each person needs. Here is everything LifeWise tracks across Care & Health, Money & Essentials, Daily Life, and Home & Safety."
        />

        <section className="v12-s pt-2">
          <div className="v12-wrap">
            <V12QuickAnswer
              question="What can LifeWise track?"
              answer="LifeWise: Your Smart Life Assistant includes 24 per-member modules across Care & Health (9), Money & Essentials (5), Daily Life & Productivity (7), and Home & Safety (3), allowing Indian households to switch on only what fits each parent, spouse, or child. In 2026 benchmarks, our Family Hub model separates bill schedules from Family Money khata, includes Doctors & Nearby Care plus Digital Keys, routes missed doses to connected caregivers within 30 minutes, and protects vaults under India's DPDP Act 2023 safeguards with Free plans starting at Rs. 0 and annual Family tiers saving 37%."
            >
              <div className="mt-5 grid gap-2.5 sm:hidden">
                {[
                  { grp: "Care & Health", cnt: "9 modules", cls: "text-[#5B3FE4]", desc: "Medicines, med stock, doctor visits, vitals, nearby doctors & AI triage, SOS, diet, fitness, wellness" },
                  { grp: "Money & Essentials", cnt: "5 modules", cls: "text-[#9A3412]", desc: "Bills & official pay, subscriptions, Family Money khata, insurance & documents, Digital Keys" },
                  { grp: "Daily Life & Productivity", cnt: "7 modules", cls: "text-[#065F46]", desc: "Daily routines, tasks, call check-ins, work & shifts, travel, study & custom trackers" },
                  { grp: "Home & Safety", cnt: "3 modules", cls: "text-[#1D4ED8]", desc: "Assets & vehicles (RC/PUC), home AMC maintenance, live Family Location map & safe places" }
                ].map((r) => (
                  <div key={r.grp} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-900">{r.grp}</span>
                      <span className={`font-bold ${r.cls}`}>{r.cnt}</span>
                    </div>
                    <p className="mt-1 text-slate-700 leading-relaxed">{r.desc}</p>
                  </div>
                ))}
              </div>
              <div className="hidden sm:block no-scrollbar mt-5 overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-900">
                      <th className="py-2 pr-4 font-bold">Module Group</th>
                      <th className="px-3 py-2 font-bold">Modules</th>
                      <th className="pl-3 py-2 font-bold">Primary Capabilities</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <td className="py-2 pr-4 font-semibold text-slate-900">Care &amp; Health</td>
                      <td className="px-3 py-2 font-semibold text-[#5B3FE4]">9 modules</td>
                      <td className="pl-3 py-2">Medicines, med stock, doctor visits, vitals, nearby doctors &amp; AI triage, SOS, diet, fitness, wellness</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-semibold text-slate-900">Money &amp; Essentials</td>
                      <td className="px-3 py-2 font-semibold text-[#9A3412]">5 modules</td>
                      <td className="pl-3 py-2">Bills &amp; official pay, subscriptions, Family Money khata, insurance &amp; documents, Digital Keys</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-semibold text-slate-900">Daily Life &amp; Productivity</td>
                      <td className="px-3 py-2 font-semibold text-[#065F46]">7 modules</td>
                      <td className="pl-3 py-2">Daily routines, tasks, call check-ins, work &amp; shifts, travel, study &amp; custom trackers</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-semibold text-slate-900">Home &amp; Safety</td>
                      <td className="px-3 py-2 font-semibold text-[#1D4ED8]">3 modules</td>
                      <td className="pl-3 py-2">Assets &amp; vehicles (RC/PUC), home AMC maintenance, live Family Location map &amp; safe places</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-slate-600">
                Verified in 2026 against live production listings on{" "}
                <a href="https://play.google.com/store/apps/details?id=com.lifewise" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#5B3FE4] hover:underline">
                  Google Play [1]
                </a>{" "}
                and the{" "}
                <a href="https://apps.apple.com/us/app/lifewise-smart-life-assistant/id6803865970" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#5B3FE4] hover:underline">
                  Apple App Store [2]
                </a>.
              </p>
            </V12QuickAnswer>
          </div>
        </section>

        <FeaturesExplorerClient />

        <ShelfSectionV12 />

        <section className="v12-s">
          <div className="v12-wrap grid gap-6 md:grid-cols-2">
            {V12_MODULES.map((grp, gi) => (
              <div key={grp.group} className="v12-card p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <LwIcon
                    name={["pill", "wallet", "cal", "home"][gi] as "pill" | "wallet" | "cal" | "home"}
                    tone={["v", "a", "g", "b"][gi] as "v" | "a" | "g" | "b"}
                    size="md"
                  />
                  <div>
                    <h2 className="font-display text-xl font-extrabold text-slate-950">
                      {grp.group}
                    </h2>
                    <span className="text-xs font-bold text-[var(--mute)]">{grp.count}</span>
                  </div>
                </div>

                <ul className="mt-5 divide-y divide-[var(--line)]">
                  {grp.items.map((mod) => (
                    <li key={mod.name} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                      <LwIcon name={mod.icon} tone={mod.tone} size="sm" />
                      <div className="min-w-0">
                        <b className="block text-sm font-extrabold text-slate-950">{mod.name}</b>
                        <span className="text-xs text-[var(--mute)]">{mod.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="v12-wrap max-w-[1000px]">
            <div className="v12-card p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl">
                Connected Workflows &amp; India-Ready Household Integrations
              </h2>
              <p className="text-sm leading-relaxed text-[var(--mute)] sm:text-base">
                Every LifeWise module works standalone, yet the real advantage appears when health routines, household bills, EMIs, and family safety share context automatically across devices.
              </p>
              <div className="grid gap-4 md:grid-cols-2 text-sm leading-relaxed text-[var(--mute)]">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Autopilot Safe to Spend + Loan Killer + Bounce Shield
                  </h3>
                  <p className="mt-1.5">
                    Separate SIPs, house rent, electricity, gas, fiber, and EMIs from discretionary cash automatically. Simulate extra monthly prepayments in Loan Killer, run a New EMI Impact Check before any big purchase, and receive 72-hour Low-Balance Warnings before salary-week auto-debits fail.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Caregiver Medicine Loop + Vitals + Family Vault
                  </h3>
                  <p className="mt-1.5">
                    Pair morning and evening dose reminders with blood pressure, glucose, and doctor visit notes. Missed doses escalate to caregivers after 30 minutes, while prescription documents, diagnostic reports, and health insurance policies stay organized for hospital admissions.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Two-Layer Family Money, Official Bill Pay &amp; AC Spike Checks
                  </h3>
                  <p className="mt-1.5">
                    Personal payments remain completely private unless added or auto-ruled into Family Money via 4 clear rules. Track maid, milk, tuition, and utilities with Paid/Unpaid toggles, verified HTTPS Official Bill Pay, 1-tap UPI settle, and automatic AC Service Center checks on power bill spikes (&ge;30%).
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    9 Specialized AI Coaches, Family Chat &amp; 5 Permission Layers
                  </h3>
                  <p className="mt-1.5">
                    Ask WiseAI in English, Hindi, or Gujarati across 49 deep-link actions, split compound Voice Batch instructions into tasks and expenses, run Diet Calorie Balance or 20M/40M/80M Study Question Papers, coordinate via Real-Time Family Chat (with shared dose/bill/refill cards), and keep 5 strict permission layers separating seats, roles, health, and personal spend.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold text-[var(--v)]">
                <Link href="/autopilot" className="hover:underline">
                  Autopilot Deep Guide
                </Link>
                <Link href="/medicine-reminders" className="hover:underline">
                  Medicine Care Guide
                </Link>
                <Link href="/family-hub" className="hover:underline">
                  Family Hub Guide
                </Link>
                <Link href="/family-money" className="hover:underline">
                  Family Money Guide
                </Link>
                <Link href="/wiseai" className="hover:underline">
                  WiseAI &amp; 9 AI Coaches Guide
                </Link>
                <Link href="/family-safety" className="hover:underline">
                  Safety, Wearables &amp; Home Care
                </Link>
                <Link href="/pricing" className="hover:underline">
                  Compare Module Tiers
                </Link>
              </div>
            </div>
          </div>
        </section>

        <V12CtaBand />
      </main>
    </>
  );
}
