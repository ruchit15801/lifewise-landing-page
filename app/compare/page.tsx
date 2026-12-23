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
  "Compare LifeWise against typical reminder apps, expense trackers and family WhatsApp groups for managing medicines, bills and safety.";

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
            <div className="no-scrollbar overflow-x-auto rounded-[28px] border border-[var(--line)] bg-white shadow-[var(--sh)]">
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

        <V12CtaBand />
      </main>
    </>
  );
}
