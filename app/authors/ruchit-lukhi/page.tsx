import type { Metadata } from "next";
import Link from "next/link";
import { Award, BookOpen, Building2, CheckCircle2, ShieldCheck } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { GUIDES } from "@/lib/guides-data";
import { LEGAL_ENTITY } from "@/lib/legal";
import { authorPageSchemas } from "@/lib/json-ld";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const AUTHOR_TITLE = "Ruchit Lukhi - Founder & Lead Architect | LifeWise Author";
const AUTHOR_DESC =
  "Author profile of Ruchit Lukhi (B.E., Axoryte Infosoft): creator of LifeWise (com.lifewise) & author of Autopilot, Family Hub, Caregiver & API guides.";

export const metadata: Metadata = {
  title: { absolute: AUTHOR_TITLE },
  description: AUTHOR_DESC,
  alternates: { canonical: `${SITE_URL}/authors/ruchit-lukhi` },
  openGraph: {
    type: "profile",
    url: `${SITE_URL}/authors/ruchit-lukhi`,
    siteName: SITE_NAME,
    title: AUTHOR_TITLE,
    description: AUTHOR_DESC,
    locale: "en_IN",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: AUTHOR_TITLE }]
  }
};

export default function RuchitLukhiAuthorPage() {
  return (
    <>
      <JsonLd data={authorPageSchemas()} />
      <main id="main-content" className="section-max pb-12 pt-24 sm:pb-14 sm:pt-28">
        <article className="mx-auto max-w-4xl space-y-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <Link href="/" className="hover:text-indigo-700 dark:hover:text-indigo-300">
              Home
            </Link>
            <span>/</span>
            <Link href="/about" className="hover:text-indigo-700 dark:hover:text-indigo-300">
              About
            </Link>
            <span>/</span>
            <span className="text-slate-950 dark:text-white">Ruchit Lukhi</span>
          </nav>

          <section className="glass p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="v12-pill-eyebrow">
                <Award className="h-3.5 w-3.5" />
                Verified Author · Founder &amp; Lead Architect
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <Building2 className="h-3.5 w-3.5" />
                <a
                  href={LEGAL_ENTITY.companyWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#5B3FE4] hover:underline"
                >
                  Axoryte Infosoft
                </a>{" "}
                · Surat, Gujarat, India
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Ruchit Lukhi
            </h1>
            <p className="mt-1 text-sm font-semibold text-indigo-700 dark:text-indigo-300">
              B.E. Computer Engineering · Founder &amp; Principal Systems Architect, LifeWise
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-200">
              Ruchit Lukhi leads engineering and product architecture at{" "}
              <a
                href={LEGAL_ENTITY.companyWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#5B3FE4] hover:underline"
              >
                Axoryte Infosoft
              </a>{" "}
              and is the primary architect of{" "}
              <strong className="font-semibold text-slate-950 dark:text-white">LifeWise: Your Smart Life Assistant</strong>{" "}
              (<code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">com.lifewise</code> on Android and{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">id6803865970</code> on iOS).
              His work focuses on reliable reminder escalation systems for elderly parents in India, deterministic Safe-to-Spend &amp; EMI bounce-protection modeling, and India DPDP Act 2023 vault isolation.
            </p>
          </section>

          <section className="glass p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="h-4 w-4" />
              Why Ruchit Writes These Guides &amp; How Each Page Is Verified
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>Every guide is verified against live production mobile releases, real NPCI UPI payment flows, and Apple Health / Android Health Connect APIs.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>Interactive web calculators (Autopilot Safe-to-Spend, Loan Killer, Family Khata, Life Score) use the exact math shipped inside the mobile apps.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  Publication and update timestamps reflect actual feature or factual updates. Report a correction anytime via{" "}
                  <Link href="/support" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
                    LifeWise Support &amp; Contact
                  </Link>
                  .
                </span>
              </li>
            </ul>
          </section>

          <section className="glass p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
              <BookOpen className="h-4 w-4" />
              Articles &amp; Documentation Authored by Ruchit Lukhi
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {GUIDES.map((g) => (
                <Link
                  key={g.slug}
                  href={g.path}
                  className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 transition hover:border-indigo-300 dark:border-white/10 dark:bg-slate-900/60"
                >
                  <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300">{g.category}</div>
                  <div className="mt-1 font-display text-sm font-bold text-slate-950 dark:text-white">
                    {g.definitionTerm}
                  </div>
                  <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    Updated <time dateTime={g.updatedAt}>{g.updatedAt}</time> · {g.readTime}
                  </div>
                </Link>
              ))}
              <Link
                href="/docs"
                className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 transition hover:border-indigo-300 dark:border-white/10 dark:bg-slate-900/60"
              >
                <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300">Developer Protocol Spec</div>
                <div className="mt-1 font-display text-sm font-bold text-slate-950 dark:text-white">
                  API, MCP &amp; Agent Discovery Documentation
                </div>
                <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  Updated <time dateTime="2026-12-23">2026-12-23</time> · Technical Spec
                </div>
              </Link>
            </div>
          </section>
        </article>
      </main>
    </>
  );
}
