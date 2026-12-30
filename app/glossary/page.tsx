import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import {
  V12_GLOSSARY,
  V12CtaBand,
  V12PageHead,
  V12QuickAnswer
} from "@/components/v12/V12PageLayout";
import { breadcrumbSchema, definedTermSchema } from "@/lib/json-ld";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const TITLE = "LifeWise Glossary: Family Hub, Safe to Spend & Loan Killer";
const DESC =
  "Plain-language definitions of LifeWise glossary terms: Family Hub, Caregiver Mode, Safe to Spend Today, Smart Bounce Shield, Loan Killer, and Senior Mode.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/glossary` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/glossary`,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESC,
    locale: "en_IN",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: TITLE }]
  }
};

export default function GlossaryPage() {
  return (
    <>
      <JsonLd
        data={[
          definedTermSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Glossary", path: "/glossary" }
          ])
        ]}
      />
      <main id="main-content" className="overflow-x-clip">
        <V12PageHead
          crumb="Glossary"
          titleLead="LifeWise terms,"
          titleDark="in plain language."
          lead="Short definitions of every concept used inside the app, calculators and guides."
        />

        <section className="v12-s pt-2">
          <div className="v12-wrap space-y-8">
            <V12QuickAnswer
              question="What do LifeWise terms mean?"
              answer="A Module is one of 24 per-member areas LifeWise tracks, a Caregiver is a family member who gets real-time escalations, and Safe to Spend Today is the daily balance left after Autopilot locks savings, EMIs and bills."
            />

            <dl className="grid gap-4 md:grid-cols-2">
              {V12_GLOSSARY.map(([term, def]) => (
                <div key={term} className="v12-card p-5 sm:p-6">
                  <dt className="font-display text-lg font-extrabold text-slate-950">{term}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-[var(--mute)]">{def}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="v12-wrap max-w-[1000px]">
            <div className="v12-card p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl">
                Operational Mechanics Behind Key LifeWise Terms
              </h2>
              <p className="text-sm leading-relaxed text-[var(--mute)] sm:text-base">
                Every term inside LifeWise corresponds to a concrete household guardrail designed around Indian banking cycles, shared prescriptions, and low-friction elderly usability.
              </p>
              <div className="grid gap-4 md:grid-cols-2 text-sm leading-relaxed text-[var(--mute)]">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Safe to Spend Today vs. Bank Balance
                  </h3>
                  <p className="mt-1.5">
                    A bank balance shows total cash before upcoming debits. Safe to Spend Today locks monthly SIP savings, rent, gas, broadband, and remaining EMIs first, dividing only uncommitted money across remaining days of the month so lifestyle spending never starves fixed obligations.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Smart Bounce Shield &amp; Salary-Week (1st-10th) Alert
                  </h3>
                  <p className="mt-1.5">
                    When more than 60% of recurring bills and EMIs debit in the first ten days of a month, LifeWise highlights concentration risk early and checks recent 72-hour balance cues against upcoming auto-debits to warn before NACH or UPI mandate bounce penalties occur.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Loan Killer &amp; New EMI Impact Check
                  </h3>
                  <p className="mt-1.5">
                    Loan Killer calculates exact interest rupees and tenure months saved when adding Rs 500 or Rs 1,000 monthly toward active loans. New EMI Impact Check stress-tests any proposed gadget or vehicle installment against your daily Safe to Spend limit before signing.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Caregiver Escalation vs. Senior Mode
                  </h3>
                  <p className="mt-1.5">
                    Senior Mode simplifies an older parent&apos;s screen into high-contrast tap confirmations and SOS access. Caregiver Escalation links on an adult child&apos;s phone only when a scheduled medicine crosses its 30-minute confirmation grace window or a safety alert is raised.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold text-[var(--v)]">
                <Link href="/guides/autopilot" className="hover:underline">
                  Autopilot Guide
                </Link>
                <Link href="/guides/medicine-reminders" className="hover:underline">
                  Medicine Escalation Guide
                </Link>
                <Link href="/guides/family-hub" className="hover:underline">
                  Family Hub Roles
                </Link>
                <Link href="/guides/life-score" className="hover:underline">
                  Life Score Formula
                </Link>
                <Link href="/guides/automation" className="hover:underline">
                  Automation Workflows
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
