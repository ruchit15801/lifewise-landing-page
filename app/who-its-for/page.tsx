import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PersonasAndJourneySectionV12 } from "@/components/v12/StatementPersonasJourneyCompareV12";
import {
  V12CtaBand,
  V12PageHead,
  V12QuickAnswer
} from "@/components/v12/V12PageLayout";
import { breadcrumbSchema, softwareApplicationSchema } from "@/lib/json-ld";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const TITLE = "Who LifeWise Is For: Parents, Caregivers & Students";
const DESC =
  "Adult children managing parents, senior parents on Senior Mode, caregiver siblings and students tracking Safe to Spend. Explore every family journey.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/who-its-for` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/who-its-for`,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESC,
    locale: "en_IN",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: TITLE }]
  }
};

export default function WhoItsForPage() {
  return (
    <>
      <JsonLd
        data={[
          softwareApplicationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Who It Is For", path: "/who-its-for" }
          ])
        ]}
      />
      <main id="main-content" className="overflow-x-clip">
        <V12PageHead
          crumb="Who it is for"
          titleLead="Built for the whole family,"
          titleDark="not just one phone."
          lead="The adult child, the senior parent, the caregiver and the young adult each get the modules that fit their day."
        />

        <section className="v12-s pt-2">
          <div className="v12-wrap">
            <V12QuickAnswer
              question="Who is LifeWise for?"
              answer="LifeWise is built for the adult child managing Papa and Mummy from the same city or abroad, the senior parent who prefers one large button, the caregiver sharing tasks, and young adults managing EMIs and study."
            />
          </div>
        </section>

        <PersonasAndJourneySectionV12 hideHeading />

        <section className="py-10 sm:py-14">
          <div className="v12-wrap max-w-[1000px]">
            <div className="v12-card p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl">
                Role-by-Role Guide: Matching Modules to Every Generation
              </h2>
              <p className="text-sm leading-relaxed text-[var(--mute)] sm:text-base">
                Different household members carry very different daily stressors. A 70-year-old parent wants legible medicine buttons with zero financial clutter, while a 28-year-old earner managing Mumbai or Bengaluru EMIs alongside parents in Surat needs Autopilot cash-flow warnings and care visibility in one place.
              </p>
              <div className="grid gap-4 md:grid-cols-2 text-sm leading-relaxed text-[var(--mute)]">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Senior Parents (Simplified Senior Mode)
                  </h3>
                  <p className="mt-1.5">
                    Large readable cards, spoken dose prompts, one-tap tablet confirmation, and direct SOS reachability without complex charts. Parents never lose privacy over daily routines because safety check-ins and live trip tracking follow explicit per-member toggles.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Caregivers &amp; NRI Adult Children
                  </h3>
                  <p className="mt-1.5">
                    Coordinate prescriptions, renewal deadlines, property tax dates, and utility bills across India or overseas time zones. Only genuine missed-dose escalations or low-balance EMI alerts trigger priority notifications, replacing frantic family WhatsApp check-ins.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Salaried Earners &amp; Joint Households
                  </h3>
                  <p className="mt-1.5">
                    Combine Shared Home Bills with Autopilot Safe-to-Spend-Today discipline. Lock SIPs, rent, tuition, and insurance renewals first so salary week feels calm, then model extra principal payments in Loan Killer to clear car or home loans faster.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Students &amp; First-Time Earners
                  </h3>
                  <p className="mt-1.5">
                    Avoid mid-month hostel cash crunches and unnecessary BNPL traps. Before committing to a new smartphone or laptop installment, run the New EMI Impact Check to confirm daily spending room remains healthy alongside fixed fees and mobile recharges.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-indigo-50/50 p-4 text-sm leading-relaxed text-[var(--mute)]">
                <h3 className="font-display text-base font-bold text-[var(--ink)]">
                  Granular Privacy Across Multi-Generational Households
                </h3>
                <p className="mt-1.5">
                  Shared awareness never requires exposing everything to everyone. Inside Family Hub, adult children can coordinate a parent&apos;s hypertension medicine schedule, pill refill stock, doctor follow-ups, and shared home electricity dues without viewing a sibling&apos;s personal Autopilot salary breakdown, private UPI entries, or personal wallet balances. Every household member keeps control over which modules stay shared with caregivers versus private to themselves, and anyone can adjust permissions, update emergency contacts, switch Senior Mode defaults, or leave a hub anytime with zero lock-in. Whether your family lives in one home in Surat or coordinates across Bengaluru, Mumbai, London, Dubai, and San Jose, each generation sees only the exact tools they need each day.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold text-[var(--v)]">
                <Link href="/guides/family-hub" className="hover:underline">
                  Family Hub Roles
                </Link>
                <Link href="/guides/medicine-reminders" className="hover:underline">
                  Senior Medicine Care
                </Link>
                <Link href="/guides/autopilot" className="hover:underline">
                  Autopilot Safe to Spend
                </Link>
                <Link href="/guides/family-trips" className="hover:underline">
                  Family Trips &amp; Safety
                </Link>
                <Link href="/use-cases" className="hover:underline">
                  Household Use Cases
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
