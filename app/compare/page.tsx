import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { CompareScoreboardSection } from "@/components/v12/StatementPersonasJourneyCompareV12";
import {
  V12_COMPARE_ROWS,
  V12CtaBand,
  V12PageHead,
  V12QuickAnswer
} from "@/components/v12/V12PageLayout";
import { breadcrumbSchema, softwareApplicationSchema } from "@/lib/json-ld";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const TITLE = "LifeWise vs Reminder App, Expense Tracker & WhatsApp";
const DESC =
  "Compare LifeWise against generic reminder apps, expense trackers, and family WhatsApp groups for managing senior medicines, utility bills, and safety.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/compare` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/compare`,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESC,
    locale: "en_IN",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: TITLE }]
  }
};

export default function ComparePage() {
  return (
    <>
      <JsonLd
        data={[
          softwareApplicationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Compare", path: "/compare" }
          ])
        ]}
      />
      <main id="main-content" className="overflow-x-clip">
        <V12PageHead
          crumb="Compare"
          titleLead="LifeWise versus"
          titleDark="a normal reminder app."
          lead="See what changes when the whole family, not one person, is the unit."
        />

        <section className="v12-s pt-2">
          <div className="v12-wrap">
            <V12QuickAnswer
              question="How is LifeWise different from a reminder app?"
              answer="A reminder app nudges one person. LifeWise reminds the right person and every connected caregiver, keeps medicines, bills, insurance and family money in one hub, and escalates a missed dose within 30 minutes."
            />
          </div>
        </section>

        <CompareScoreboardSection />

        <section className="v12-s">
          <div className="v12-wrap space-y-6">
            <div className="grid gap-3 md:hidden">
              {V12_COMPARE_ROWS.map((row) => (
                <div key={row[0]} className="v12-card p-4 text-xs">
                  <div className="font-display text-sm font-extrabold text-slate-950">{row[0]}</div>
                  <div className="mt-2 rounded-xl bg-emerald-50 px-3 py-2 font-bold text-emerald-800">
                    LifeWise: {row[1]}
                  </div>
                  <div className="mt-2.5 space-y-1 text-slate-600">
                    <div><strong className="text-slate-800">Reminder app:</strong> {row[2]}</div>
                    <div><strong className="text-slate-800">Expense tracker:</strong> {row[3]}</div>
                    <div><strong className="text-slate-800">Family group chat:</strong> {row[4]}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="hidden md:block no-scrollbar overflow-x-auto rounded-[28px] border border-[var(--line)] bg-white shadow-[var(--sh)]">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="border-b border-[var(--line)] bg-[#F8F7FF] text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  <tr>
                    <th className="px-5 py-4">Capability</th>
                    <th className="px-5 py-4 text-[#5B3FE4]">LifeWise</th>
                    <th className="px-5 py-4">Reminder app</th>
                    <th className="px-5 py-4">Expense tracker</th>
                    <th className="px-5 py-4">Family group chat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)]">
                  {V12_COMPARE_ROWS.map((row) => (
                    <tr key={row[0]} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3.5 font-bold text-slate-900">{row[0]}</td>
                      <td className="px-5 py-3.5 font-bold text-emerald-700">{row[1]}</td>
                      <td className="px-5 py-3.5 text-slate-600">{row[2]}</td>
                      <td className="px-5 py-3.5 text-slate-600">{row[3]}</td>
                      <td className="px-5 py-3.5 text-slate-600">{row[4]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="v12-card p-6 sm:p-8">
              <h2 className="font-display text-xl font-extrabold text-slate-950">
                When another tool is enough
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--mute)] sm:text-base">
                If you only need a personal to-do list or a single-purpose budget sheet, a simple app can be enough. LifeWise is built for households where several people share responsibility for health, money and papers.
              </p>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="v12-wrap max-w-[1000px]">
            <div className="v12-card p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl">
                Choosing the Right Household Stack &amp; Switching in 10 Minutes
              </h2>
              <p className="text-sm leading-relaxed text-[var(--mute)] sm:text-base">
                Single-purpose utility apps excel at isolated tasks, yet households break at the handoffs between people: a medicine alarm ringing only on Dad&apos;s phone, a credit card bill slipping inside a cluttered inbox, or an older expense tracker mistaking locked EMI funds for free spending money.
              </p>
              <div className="grid gap-4 md:grid-cols-2 text-sm leading-relaxed text-[var(--mute)]">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Why Medicine Alarms Alone Are Not Enough
                  </h3>
                  <p className="mt-1.5">
                    Generic alarm apps stop after five minutes whether or not the tablet was swallowed. LifeWise separates the reminder on the parent&apos;s phone from a 30-minute caregiver escalation rule on an adult child&apos;s phone, preventing silent missed doses without pestering the entire WhatsApp group.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Why Autopilot Beats Passive Expense Charts
                  </h3>
                  <p className="mt-1.5">
                    Traditional expense trackers only summarize what you already overspent last month. Autopilot locks monthly savings, EMIs, and fixed house dues first, displays Safe to Spend Today every morning, and pairs Smart Bounce Shield with Loan Killer prepayment modeling.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Replacing Family Chat Threads Without Friction
                  </h3>
                  <p className="mt-1.5">
                    Keep family WhatsApp groups for photos, festivals, and casual conversation while moving doses, policy numbers, bill Paid toggles, and evening safety check-ins into structured Family Hub views that never scroll away under forwards.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    10-Minute Migration Checklist
                  </h3>
                  <p className="mt-1.5">
                    Start free with one recurring medicine schedule or three fixed monthly EMIs in Autopilot, invite one spouse or sibling to confirm alerts, and add parents on Senior Mode only after testing a single cycle together.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold text-[var(--v)]">
                <Link href="/features" className="hover:underline">
                  All LifeWise Modules
                </Link>
                <Link href="/how-it-works" className="hover:underline">
                  10-Minute Setup Flow
                </Link>
                <Link href="/pricing" className="hover:underline">
                  Free &amp; Paid Plans
                </Link>
                <Link href="/autopilot" className="hover:underline">
                  Autopilot Explained
                </Link>
                <Link href="/who-its-for" className="hover:underline">
                  Who Benefits Most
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
