import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import {
  V12_USE_CASES,
  V12CtaBand,
  V12PageHead,
  V12QuickAnswer
} from "@/components/v12/V12PageLayout";
import { breadcrumbSchema, softwareApplicationSchema } from "@/lib/json-ld";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const TITLE = "LifeWise Use Cases: NRI Parents, Joint Families & Seniors";
const DESC =
  "Six everyday household scenarios and how LifeWise handles them: NRI parent care, joint family bills, seniors living alone, couples, students & trips.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/use-cases` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/use-cases`,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESC,
    locale: "en_IN",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: TITLE }]
  }
};

export default function UseCasesPage() {
  return (
    <>
      <JsonLd
        data={[
          softwareApplicationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Use Cases", path: "/use-cases" }
          ])
        ]}
      />
      <main id="main-content" className="overflow-x-clip">
        <V12PageHead
          crumb="Use cases"
          titleLead="Real situations,"
          titleDark="real fixes."
          lead="Six everyday household scenarios and the LifeWise modules built for them."
        />

        <section className="v12-s pt-2">
          <div className="v12-wrap space-y-8">
            <V12QuickAnswer
              question="What do families use LifeWise for?"
              answer="Families use LifeWise to look after parents from abroad, track joint household bills, give senior parents a one-tap safety net, coordinate two calendars, track a first salary EMI and organise family trip documents."
            />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {V12_USE_CASES.map((uc) => (
                <article key={uc.title} className="v12-card flex flex-col justify-between p-6">
                  <div>
                    <span className="pillb text-[11px]">{uc.tag}</span>
                    <h2 className="mt-3 font-display text-xl font-extrabold text-slate-950">
                      {uc.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--mute)]">
                      <strong className="text-slate-900">Situation: </strong>
                      {uc.situation}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      <strong className="text-emerald-700">With LifeWise: </strong>
                      {uc.fix}
                    </p>
                  </div>

                  <div className="mt-5">
                    <div className="mb-3 flex flex-wrap gap-1.5">
                      {uc.modules.map((m) => (
                        <span
                          key={m}
                          className="rounded-full bg-[var(--vsoft)] px-2.5 py-1 text-xs font-bold text-[var(--v)]"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                    <Link href={uc.href} className="btn-secondary w-full py-2.5 text-xs">
                      Read the guide &#8594;
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <p className="text-center text-xs text-[var(--mute)]">
              Illustrative scenarios based on how Indian and NRI households use LifeWise.
            </p>
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="v12-wrap max-w-[1000px]">
            <div className="v12-card p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl">
                Real Daily Routines: How LifeWise Replaces App Fragmentation
              </h2>
              <p className="text-sm leading-relaxed text-[var(--mute)] sm:text-base">
                Most families do not suffer from a lack of information; they suffer from critical details trapped in separate tools. A mother&apos;s tablet schedule sits on paper, electricity dues arrive on one person&apos;s SMS, bike EMI dates sit in a bank PDF, and sibling updates vanish inside long WhatsApp chats.
              </p>
              <div className="grid gap-4 md:grid-cols-2 text-sm leading-relaxed text-[var(--mute)]">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Managing Parents Remotely (Surat to Bengaluru or US)
                  </h3>
                  <p className="mt-1.5">
                    Configure AM and PM BP or diabetes medicines once with clear dose icons. When confirmation happens, the day closes silently. If a tablet goes missed past 30 minutes, the primary sibling gets a priority alert with one-tap call access while bill renewals and property papers stay searchable in the shared vault.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Preventing 1st-to-10th Salary-Week EMI Bounces
                  </h3>
                  <p className="mt-1.5">
                    When more than 60% of monthly rents, school fees, SIPs, and EMIs debit in the first ten days, Autopilot triggers Salary-Week protection. Safe to Spend Today prevents accidental UPI overspending on day three, and Low-Balance Check cross-references 72-hour bank balance alerts before auto-debit penalties hit.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Stopping Quiet Money Leaks &amp; Duplicate Bills
                  </h3>
                  <p className="mt-1.5">
                    Shared Home Bills tracks maid, milk, society maintenance, broadband, and OTT subscriptions under explicit owners. When recurring UPI payments or cash household entries change or repeat, LifeWise surfaces an approve-or-ignore prompt rather than polluting your ledger automatically.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Safe Travel &amp; Commutes Without Constant Battery Drain
                  </h3>
                  <p className="mt-1.5">
                    During late-evening intercity buses or medical visits, Temporary Trip Share lets designated contacts follow arrival ETAs without keeping permanent 24/7 GPS active. Morning and evening Safe Check-ins require one tap and work reliably across low-bandwidth connections.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold text-[var(--v)]">
                <Link href="/features" className="hover:underline">
                  Explore All Modules
                </Link>
                <Link href="/guides/autopilot" className="hover:underline">
                  Autopilot Setup Guide
                </Link>
                <Link href="/guides/family-money" className="hover:underline">
                  Shared Money &amp; Bills Guide
                </Link>
                <Link href="/guides/family-safety" className="hover:underline">
                  SOS &amp; Check-In Guide
                </Link>
                <Link href="/compare" className="hover:underline">
                  Compare Alternatives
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
