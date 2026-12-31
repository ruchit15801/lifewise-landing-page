import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { LwIcon } from "@/components/v12/LwIcon";
import {
  V12_SECURITY_ROWS,
  V12CtaBand,
  V12PageHead,
  V12QuickAnswer
} from "@/components/v12/V12PageLayout";
import { breadcrumbSchema, softwareApplicationSchema } from "@/lib/json-ld";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const TITLE = "LifeWise Security & Privacy: What We Collect & Why";
const DESC =
  "Consent-based location sharing, zero ads, no data sales, encrypted vault isolation, and instant in-app account deletion under the India DPDP Act 2023.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/security` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/security`,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESC,
    locale: "en_IN",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: TITLE }]
  }
};

export default function SecurityPage() {
  return (
    <>
      <JsonLd
        data={[
          softwareApplicationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Security", path: "/security" }
          ])
        ]}
      />
      <main id="main-content" className="overflow-x-clip">
        <V12PageHead
          crumb="Security and privacy"
          titleLead="Privacy you can"
          titleDark="actually read."
          lead="What LifeWise collects, why, and how every permission stays under your control."
        />

        <section className="v12-s pt-2">
          <div className="v12-wrap space-y-8">
            <V12QuickAnswer
              question="Is LifeWise safe for my family's data?"
              answer="LifeWise shows no ads and never sells personal data. Location, health and money permissions are controlled separately, documents live in an encrypted vault that is never sent to WiseAI, and you can delete your account anytime inside the app."
            />

            <div className="grid gap-5 md:grid-cols-2">
              {[
                {
                  icon: "lock" as const,
                  tone: "v" as const,
                  title: "Consent first",
                  body: "Location is opt-in, self-only by default and pausable in one tap. Sharing with caregivers is a separate switch."
                },
                {
                  icon: "shield" as const,
                  tone: "g" as const,
                  title: "Never sold, no ads",
                  body: "LifeWise never sells personal data or uses family health, location or financial records for advertising."
                },
                {
                  icon: "spark" as const,
                  tone: "a" as const,
                  title: "WiseAI boundaries",
                  body: "Document images stay private inside your vault and are never sent to WiseAI assistant prompts."
                },
                {
                  icon: "check" as const,
                  tone: "b" as const,
                  title: "Delete on request",
                  body: "Request deletion right from the app settings. Data is deleted or anonymised within 30 days."
                }
              ].map((p) => (
                <div key={p.title} className="v12-card p-6">
                  <LwIcon name={p.icon} tone={p.tone} size="md" />
                  <h2 className="mt-4 font-display text-xl font-extrabold text-slate-950">
                    {p.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--mute)]">{p.body}</p>
                </div>
              ))}
            </div>

            <div>
              <h2 className="mb-4 text-center font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                What we collect, data type by data type
              </h2>
              <div className="grid gap-3 md:hidden">
                {V12_SECURITY_ROWS.map((row) => (
                  <div key={row[0]} className="v12-card p-4 text-xs">
                    <div className="font-display text-sm font-extrabold text-slate-950">{row[0]}</div>
                    <p className="mt-1.5 text-slate-700"><strong className="text-slate-900">Collected:</strong> {row[1]}</p>
                    <p className="mt-1 text-slate-600"><strong className="text-slate-900">Why:</strong> {row[2]}</p>
                    <div className="mt-2 rounded-xl bg-emerald-50 px-3 py-2 font-semibold text-emerald-800">
                      Control: {row[3]}
                    </div>
                  </div>
                ))}
              </div>
              <div className="hidden md:block no-scrollbar overflow-x-auto rounded-[28px] border border-[var(--line)] bg-white shadow-[var(--sh)]">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="border-b border-[var(--line)] bg-[#F8F7FF] text-xs font-extrabold uppercase tracking-wider text-slate-700">
                    <tr>
                      <th className="px-5 py-4">Data type</th>
                      <th className="px-5 py-4">What we collect</th>
                      <th className="px-5 py-4">Why</th>
                      <th className="px-5 py-4">Your control</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--line)]">
                    {V12_SECURITY_ROWS.map((row) => (
                      <tr key={row[0]}>
                        <td className="px-5 py-3.5 font-extrabold text-slate-900">{row[0]}</td>
                        <td className="px-5 py-3.5 text-slate-600">{row[1]}</td>
                        <td className="px-5 py-3.5 text-slate-600">{row[2]}</td>
                        <td className="px-5 py-3.5 font-semibold text-emerald-700">{row[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-center text-sm text-[var(--mute)]">
                Your rights under India&apos;s Digital Personal Data Protection Act, 2023 include access, correction and deletion. Read our full{" "}
                <Link href="/privacy-policy" className="font-bold text-[var(--v)] hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="v12-wrap max-w-[1000px]">
            <div className="v12-card p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl">
                DPDP Data Fiduciary Architecture &amp; Per-Module Consent Controls
              </h2>
              <p className="text-sm leading-relaxed text-[var(--mute)] sm:text-base">
                Household software fails when family convenience turns into surveillance or data brokerage. LifeWise is architected by Axoryte Infosoft under the principles of the India Digital Personal Data Protection (DPDP) Act 2023: minimal collection, purpose-bound access, explicit family role isolation, zero ad SDKs, and zero third-party data monetization.
              </p>
              <div className="grid gap-4 md:grid-cols-2 text-sm leading-relaxed text-[var(--mute)]">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Isolated Encrypted Vault &amp; Private WiseAI Context
                  </h3>
                  <p className="mt-1.5">
                    Prescriptions, PAN/Aadhaar PDFs, insurance certificates, and land records live in encrypted object storage isolated to your household keyspace. WiseAI only answers questions using structured text summaries and reminder states; uploaded document images and PDF attachments are never transmitted to AI model prompts.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Consent-First Safety &amp; Temporary Trip Location
                  </h3>
                  <p className="mt-1.5">
                    Senior Mode check-ins and Family Trips never enable silent continuous background tracking. Members explicitly initiate trip sharing or press SOS when assistance is needed, preserving both personal dignity and mobile battery health.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    On-Device Finance Parsing &amp; Confirmation Prompts
                  </h3>
                  <p className="mt-1.5">
                    When enabled on Android for Autopilot Safe to Spend and Smart Bounce Shield, bank balance and bill alert cues stay user-approved via Yes, Edit, or Ignore prompts. LifeWise never initiates autonomous bank transfers; UPI links hand off cleanly to GPay or your installed UPI app.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Portable Exports &amp; Irreversible Account Deletion
                  </h3>
                  <p className="mt-1.5">
                    Families own their ledger, medicine logs, and vault records at every stage. Delete an account directly inside app settings or submit a verified erasure request via Support to purge primary household records and caregiver links promptly.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-indigo-50/50 p-4 text-sm leading-relaxed text-[var(--mute)]">
                <h3 className="font-display text-base font-bold text-[var(--ink)]">
                  Security Governance &amp; Zero-Ad Guarantee
                </h3>
                <p className="mt-1.5">
                  LifeWise is funded strictly by transparent Google Play and Apple App Store subscriptions rather than affiliate loan brokerages or behavioral advertising networks. We never sell family health histories, medicine adherence trends, or household salary insights to insurers or marketers.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold text-[var(--v)]">
                <Link href="/privacy-policy" className="hover:underline">
                  Full Privacy Policy
                </Link>
                <Link href="/terms-and-conditions" className="hover:underline">
                  Terms &amp; Conditions
                </Link>
                <Link href="/support" className="hover:underline">
                  Contact Privacy Team
                </Link>
                <Link href="/wiseai" className="hover:underline">
                  WiseAI Data Rules
                </Link>
                <Link href="/faq" className="hover:underline">
                  Security FAQs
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
