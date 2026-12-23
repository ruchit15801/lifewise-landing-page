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
  "Consent-based location, zero ads, no data sales, encrypted vault isolation and in-app account deletion under India DPDP Act 2023.";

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
              <div className="no-scrollbar overflow-x-auto rounded-[28px] border border-[var(--line)] bg-white shadow-[var(--sh)]">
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

        <V12CtaBand />
      </main>
    </>
  );
}
