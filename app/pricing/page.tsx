import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Pricing } from "@/components/pricing";
import { V12CtaBand, V12PageHead } from "@/components/v12/V12PageLayout";
import { breadcrumbSchema, productSchema } from "@/lib/json-ld";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const TITLE = "LifeWise Pricing: Free, Starter ₹99, Family ₹199, Pro ₹499";
const DESC =
  "Compare all LifeWise family plans. Start free forever, or upgrade to Starter ₹99, Family ₹199 or Pro ₹499 per month with yearly savings up to 37%.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/pricing` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/pricing`,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESC,
    locale: "en_IN",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: TITLE }]
  }
};

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={[
          productSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Pricing", path: "/pricing" }
          ])
        ]}
      />
      <main id="main-content" className="overflow-x-clip">
        <V12PageHead
          crumb="Pricing"
          titleLead="Start free."
          titleDark="Upgrade when your family needs more."
          lead="No card needed for Free forever. Prices are shown in INR and convert automatically in Google Play and the App Store."
          showStores
        />
        <Pricing />
        <section className="py-10 sm:py-14">
          <div className="v12-wrap max-w-[1000px]">
            <div className="v12-card p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl">
                How to Choose Your Household Plan &amp; Billing FAQ
              </h2>
              <p className="text-sm leading-relaxed text-[var(--mute)] sm:text-base">
                LifeWise pricing scales around real family coordination needs rather than locking basic safety behind high paywalls. Every household starts free with core reminders, emergency SOS, and initial Family Hub coordination, then upgrades only when adding multiple dependents, shared bill automation, or full WiseAI history.
              </p>
              <div className="grid gap-4 md:grid-cols-2 text-sm leading-relaxed text-[var(--mute)]">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Free &amp; Starter: Individuals and Young Earners
                  </h3>
                  <p className="mt-1.5">
                    Ideal if you want daily Autopilot Safe-to-Spend-Today discipline, core EMI bounce warnings, personal medicine schedules, and essential family safety check-ins without committing to a multi-member household tier on day one.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Family &amp; Pro: Multi-Generation Care &amp; NRIs
                  </h3>
                  <p className="mt-1.5">
                    Built for adult children coordinating Senior Mode medicine escalations for parents, Shared Home Bills across spouses or siblings, Loan Killer payoff scenarios, larger encrypted vault storage, and bilingual English plus Hindi WiseAI queries.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    App Store &amp; Google Play Billing Protection
                  </h3>
                  <p className="mt-1.5">
                    Subscriptions process transparently inside Google Play Billing (including UPI AutoPay where supported by Google Play) and the Apple App Store. You can downgrade or cancel in two taps from your store Subscriptions screen with zero lock-in fees.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Privacy Never Changes Between Paid &amp; Free Tiers
                  </h3>
                  <p className="mt-1.5">
                    Free accounts never pay with ad tracking or profile resale. All tiers share the same DPDP-compliant vault encryption, consent-gated trip location rules, and instant in-app account deletion rights.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold text-[var(--v)]">
                <Link href="/features" className="hover:underline">
                  Full Module Comparison
                </Link>
                <Link href="/guides/autopilot" className="hover:underline">
                  Autopilot ROI Breakdown
                </Link>
                <Link href="/support" className="hover:underline">
                  Billing &amp; Refund Support
                </Link>
                <Link href="/faq" className="hover:underline">
                  Pricing FAQs
                </Link>
                <Link href="/security" className="hover:underline">
                  Privacy Guarantees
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
