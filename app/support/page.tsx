import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_ENTITY } from "@/lib/legal";
import { SupportSection } from "@/components/SupportSection";
import { FAQSection } from "@/components/FAQSection";
import { JsonLd } from "@/components/JsonLd";
import { supportPageSchemas } from "@/lib/json-ld";
import { SUPPORT_FAQ_ITEMS } from "@/lib/faqs";
import { buildSupportMetadata } from "@/lib/seo";

export const metadata: Metadata = buildSupportMetadata();

export default function SupportPage() {
  return (
    <>
      <JsonLd data={supportPageSchemas()} />
      <main id="main-content" className="pt-14 sm:pt-16">
        <SupportSection titleAs="h1" />

        <section className="py-10 sm:py-14">
          <div className="v12-wrap max-w-[1000px] space-y-6">
            <div className="v12-card p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl">
                Direct India Support Channels (Mon-Sat, 10 AM to 7 PM IST)
              </h2>
              <p className="text-sm leading-relaxed text-[var(--mute)] sm:text-base">
                Need help setting up Senior Mode for parents, linking a Family Hub invite, or resolving an Android or iOS store billing receipt? Reach the LifeWise support team directly through any channel below. General family onboarding replies arrive within one business day, and urgent SOS or account-deletion requests receive priority triage.
              </p>
              <div className="grid gap-4 md:grid-cols-3 text-sm">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[var(--v)]">
                    Email Support
                  </p>
                  <a
                    href={`mailto:${LEGAL_ENTITY.contactEmail}`}
                    className="mt-1 block font-semibold text-[var(--ink)] hover:text-[var(--v)] break-all"
                  >
                    {LEGAL_ENTITY.contactEmail}
                  </a>
                  <p className="mt-1.5 text-xs text-[var(--mute)]">
                    Best for store receipts, DPDP data exports, and caregiver permission questions.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[var(--v)]">
                    WhatsApp Helpdesk
                  </p>
                  <a
                    href="https://wa.me/916353891986"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block font-semibold text-[var(--ink)] hover:text-[var(--v)]"
                  >
                    Chat on WhatsApp ({LEGAL_ENTITY.phoneDisplay})
                  </a>
                  <p className="mt-1.5 text-xs text-[var(--mute)]">
                    Fast walkthroughs for elderly parent phone permissions and battery optimization exemptions.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[var(--v)]">
                    Phone Assistance
                  </p>
                  <a
                    href="tel:+916353891986"
                    className="mt-1 block font-semibold text-[var(--ink)] hover:text-[var(--v)]"
                  >
                    {LEGAL_ENTITY.phoneDisplay}
                  </a>
                  <p className="mt-1.5 text-xs text-[var(--mute)]">
                    Mon-Sat, 10 AM to 7 PM IST. Operated by {LEGAL_ENTITY.company} in {LEGAL_ENTITY.address}.
                  </p>
                </div>
              </div>
            </div>

            <div className="v12-card p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-xl font-extrabold tracking-tight text-[var(--ink)] sm:text-2xl">
                Self-Service Troubleshooting &amp; DPDP Account Deletion Checklist
              </h2>
              <div className="grid gap-4 md:grid-cols-2 text-sm leading-relaxed text-[var(--mute)]">
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Medicine or Bill Notifications Delayed on Android?
                  </h3>
                  <p className="mt-1">
                    Certain Xiaomi, Realme, Vivo, and Samsung devices pause background alarms aggressively. Open your phone Settings, locate LifeWise under Apps, set Battery usage to Unrestricted, and allow Exact Alarms and Notifications. For senior devices, enable Senior Mode so reminder dialogs stay full-screen and easy to tap.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Family Hub Member Cannot See Shared Bills?
                  </h3>
                  <p className="mt-1">
                    LifeWise keeps Family Money, Autopilot EMI items, and personal Vault documents compartmentalized by role permission. Open Family Hub, select the household member, and confirm Shared Home Bills is toggled on while keeping sensitive Aadhaar or bank documents private to owners.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Manage Google Play or Apple App Store Subscriptions
                  </h3>
                  <p className="mt-1">
                    All Starter, Family, and Pro plans bill exclusively through Google Play or the Apple App Store rather than direct card mandates inside this website. You can upgrade, pause, or cancel anytime from your store Subscriptions menu before the renewal cycle date.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Instant Account Deletion Under India DPDP Act 2023
                  </h3>
                  <p className="mt-1">
                    Go to Settings &gt; Account &gt; Delete Account in the mobile app for immediate irreversible deletion, or email{" "}
                    <a href={`mailto:${LEGAL_ENTITY.contactEmail}`} className="font-semibold text-[var(--v)] hover:underline">
                      {LEGAL_ENTITY.contactEmail}
                    </a>
                    {" "}from your registered ID. Read our full{" "}
                    <Link href="/security" className="font-semibold text-[var(--v)] hover:underline">
                      Security
                    </Link>
                    {" "}and{" "}
                    <Link href="/privacy-policy" className="font-semibold text-[var(--v)] hover:underline">
                      Privacy Policy
                    </Link>
                    {" "}commitments for retention timelines.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold text-[var(--v)]">
                <Link href="/faq" className="hover:underline">
                  Full FAQ Directory
                </Link>
                <Link href="/guides" className="hover:underline">
                  Product Guides
                </Link>
                <Link href="/pricing" className="hover:underline">
                  Plans &amp; Billing
                </Link>
                <Link href="/how-it-works" className="hover:underline">
                  How Setup Works
                </Link>
                <Link href="/about" className="hover:underline">
                  About {LEGAL_ENTITY.company}
                </Link>
              </div>
            </div>
          </div>
        </section>
        <FAQSection
          items={SUPPORT_FAQ_ITEMS}
          eyebrow="Support FAQ"
          title="Contact, download, and billing"
          subtitle="How to reach LifeWise, get the official app, and manage Starter, Family, or Pro billing. Product questions (Family OS, Family Hub, WiseAI) are on the home FAQ."
          footerHref="/#faq"
          footerLabel="Read product FAQ"
          footerNote="Want to know what LifeWise is? See the product questions on the home page."
        />
      </main>
    </>
  );
}
