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
  "Plain-language definitions of LifeWise terms including Family Hub, Caregiver, Safe to Spend Today, Smart Bounce Shield and Senior Mode.";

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
              answer="A Module is one of 20 per-member areas LifeWise tracks, a Caregiver is a family member who gets real-time escalations, and Safe to Spend Today is the daily balance left after Autopilot locks savings, EMIs and bills."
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

        <V12CtaBand />
      </main>
    </>
  );
}
