import type { Metadata } from "next";
import Link from "next/link";
import { Building2, CheckCircle2, Mail, MapPin, Phone, ShieldCheck, Users } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { StoreDownloadButtons } from "@/components/StoreDownloadButtons";
import { aboutPageSchemas } from "@/lib/json-ld";
import { GUIDES } from "@/lib/guides-data";
import { LEGAL_ENTITY } from "@/lib/legal";
import { SITE_NAME, SITE_URL, SUPPORT_EMAIL, SUPPORT_PHONE_DISPLAY, TEL_URL, WHATSAPP_URL } from "@/lib/seo";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/stores";

const ABOUT_TITLE = "About LifeWise & Axoryte Infosoft | Official Family App";
const ABOUT_DESC =
  "Learn about LifeWise: Your Smart Life Assistant, built by Axoryte Infosoft in India. Meet our engineering team, security model & DPDP architecture.";

export const metadata: Metadata = {
  title: { absolute: ABOUT_TITLE },
  description: ABOUT_DESC,
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/about`,
    siteName: SITE_NAME,
    title: ABOUT_TITLE,
    description: ABOUT_DESC,
    locale: "en_IN",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: ABOUT_TITLE }]
  }
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutPageSchemas()} />
      <main id="main-content" className="section-max pb-12 pt-24 sm:pb-14 sm:pt-28">
        <div className="mx-auto max-w-4xl space-y-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <Link href="/" className="hover:text-indigo-700 dark:hover:text-indigo-300">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-950 dark:text-white">About</span>
          </nav>

          <section className="glass p-6 sm:p-10">
            <div className="v12-pill-eyebrow">
              <Building2 className="h-3.5 w-3.5" />
              <span>
                Built by{" "}
                <a
                  href={LEGAL_ENTITY.companyWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#5B3FE4] hover:underline"
                >
                  Axoryte Infosoft
                </a>
              </span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              About LifeWise: Your Smart Life Assistant
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-200 sm:text-lg">
              LifeWise (official site{" "}
              <strong className="font-semibold text-slate-950 dark:text-white">lifewiseee.com</strong>, Google Play{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">com.lifewise</code>, Apple App Store ID{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">6803865970</code>) is engineered by{" "}
              <a
                href={LEGAL_ENTITY.companyWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#5B3FE4] hover:underline"
              >
                Axoryte Infosoft
              </a>{" "}
              in India.
              We built one family operating system so Indian and NRI households stop losing track of parents&apos; medicines, utility bills, loan EMIs, insurance renewals, and family expenses across scattered chat groups.
            </p>
            <div className="mt-6">
              <StoreDownloadButtons align="start" variant="light" />
            </div>
          </section>

          <section className="grid gap-5 md:grid-cols-2">
            <div className="glass p-6 sm:p-7">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                <ShieldCheck className="h-4 w-4" />
                Architecture &amp; Privacy Standards
              </div>
              <h2 className="mt-2 font-display text-xl font-bold text-slate-950 dark:text-white">
                Built for India DPDP Act 2023 Compliance
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Encrypted AWS S3 vault storage with isolated owner keys for prescriptions and insurance PDFs.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Consent-first Family Pulse location sharing with instant one-tap pause and visible status.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>We never sell personal health, ledger, or family contact data to third-party advertisers.</span>
                </li>
              </ul>
            </div>

            <div className="glass p-6 sm:p-7">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                <Users className="h-4 w-4" />
                Engineering &amp; Editorial Team
              </div>
              <h2 className="mt-2 font-display text-xl font-bold text-slate-950 dark:text-white">
                Maintained by the People Building the App
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                Every product guide, Autopilot Safe-to-Spend explanation, Loan Killer formula, and protocol doc on lifewiseee.com is tested against live production builds by the{" "}
                <a
                  href={LEGAL_ENTITY.companyWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#5B3FE4] hover:underline"
                >
                  Axoryte Infosoft
                </a>{" "}
                Engineering &amp; Product Team.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs font-bold">
                <Link
                  href="/guides"
                  className="btn-primary px-5 py-2.5 text-sm"
                >
                  Explore Guides
                </Link>
                <Link
                  href="/contact"
                  className="btn-secondary px-5 py-2.5 text-sm"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>
          </section>

          <section className="glass p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
              Official Business Details &amp; Disambiguation
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              LifeWise at{" "}
              <Link href="/" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
                lifewiseee.com (Official Website)
              </Link>{" "}
              (<a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">Google Play com.lifewise</a> and{" "}
              <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">Apple App Store id6803865970</a>) is an independent software product operated by{" "}
              <a
                href={LEGAL_ENTITY.companyWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#5B3FE4] hover:underline"
              >
                Axoryte Infosoft
              </a>
              . LifeWise is not affiliated with LifeWise Student Insurance or LifeWise Assurance Company.
            </p>
            <div className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-white/10 dark:bg-slate-900/60">
                <div className="flex items-center gap-2 font-bold text-slate-950 dark:text-white">
                  <Mail className="h-4 w-4 text-indigo-600" />
                  Official Email
                </div>
                <a href={`mailto:${SUPPORT_EMAIL}`} className="mt-1 inline-flex min-h-[28px] items-center text-indigo-700 hover:underline dark:text-indigo-300">
                  {SUPPORT_EMAIL}
                </a>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-white/10 dark:bg-slate-900/60">
                <div className="flex items-center gap-2 font-bold text-slate-950 dark:text-white">
                  <Phone className="h-4 w-4 text-emerald-600" />
                  Phone &amp; WhatsApp
                </div>
                <a href={TEL_URL} className="mt-1 inline-flex min-h-[28px] items-center text-slate-800 hover:underline dark:text-slate-200">
                  {SUPPORT_PHONE_DISPLAY}
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-1 flex min-h-[28px] items-center text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-300">
                  Chat on WhatsApp
                </a>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-white/10 dark:bg-slate-900/60">
                <div className="flex items-center gap-2 font-bold text-slate-950 dark:text-white">
                  <MapPin className="h-4 w-4 text-rose-600" />
                  Operating Location
                </div>
                <p className="mt-1 text-slate-700 dark:text-slate-300">India</p>
              </div>
            </div>
          </section>

          <section className="glass p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
              Verified Product Guides ({GUIDES.length} Modules)
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {GUIDES.map((g) => (
                <Link
                  key={g.slug}
                  href={g.path}
                  className="rounded-2xl border border-slate-200/80 bg-white/80 p-3.5 text-sm font-semibold text-slate-800 transition hover:border-indigo-300 hover:text-indigo-700 dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:text-indigo-300"
                >
                  {g.definitionTerm}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
