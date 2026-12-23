import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { SupportSection } from "@/components/SupportSection";
import { contactRouteSchemas } from "@/lib/json-ld";
import { LEGAL_ENTITY } from "@/lib/legal";
import { SITE_NAME, SITE_URL, SUPPORT_EMAIL, SUPPORT_PHONE_DISPLAY, TEL_URL, WHATSAPP_URL } from "@/lib/seo";

const CONTACT_TITLE = "Contact LifeWise & Axoryte Infosoft | Email & WhatsApp";
const CONTACT_DESC =
  "Contact LifeWise India support at Axoryte Infosoft by email (support@lifewiseee.com), WhatsApp, or phone (+91 63538 91986) for app help & corrections.";

export const metadata: Metadata = {
  title: { absolute: CONTACT_TITLE },
  description: CONTACT_DESC,
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/contact`,
    siteName: SITE_NAME,
    title: CONTACT_TITLE,
    description: CONTACT_DESC,
    locale: "en_IN",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: CONTACT_TITLE }]
  }
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactRouteSchemas()} />
      <main id="main-content" className="pt-20 sm:pt-24">
        <div className="section-max pt-4">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <Link href="/" className="hover:text-indigo-700 dark:hover:text-indigo-300">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-950 dark:text-white">Contact</span>
          </nav>

          <section className="glass p-6 sm:p-8">
            <div className="v12-pill-eyebrow">
              <Building2 className="h-3.5 w-3.5" />
              <span>
                <a
                  href={LEGAL_ENTITY.companyWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#5B3FE4] hover:underline"
                >
                  Axoryte Infosoft
                </a>{" "}
                · Direct Contact Directory
              </span>
            </div>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Contact LifeWise India &amp; NRI Support
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-700 dark:text-slate-200">
              Reach our engineering and customer care desk directly for help with Family Hub invitations, Autopilot EMI calculations, medicine escalations, data deletion requests under India&apos;s DPDP Act 2023, or partnership inquiries.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 transition hover:border-indigo-300 dark:border-white/10 dark:bg-slate-900/60"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                  <Mail className="h-4 w-4" />
                  Email Desk
                </div>
                <div className="mt-1.5 text-sm font-bold text-slate-950 dark:text-white">{SUPPORT_EMAIL}</div>
                <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">Support, Billing &amp; Corrections</div>
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 transition hover:border-emerald-300 dark:border-emerald-500/20 dark:bg-emerald-950/30"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </div>
                <div className="mt-1.5 text-sm font-bold text-slate-950 dark:text-white">{SUPPORT_PHONE_DISPLAY}</div>
                <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">Fastest reply in EN, HI &amp; GU</div>
              </a>

              <a
                href={TEL_URL}
                className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 transition hover:border-indigo-300 dark:border-white/10 dark:bg-slate-900/60"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  <Phone className="h-4 w-4 text-indigo-600" />
                  Phone Support
                </div>
                <div className="mt-1.5 text-sm font-bold text-slate-950 dark:text-white">{SUPPORT_PHONE_DISPLAY}</div>
                <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">Mon - Sat, 10 AM - 7 PM IST</div>
              </a>

              <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 dark:border-white/10 dark:bg-slate-900/60">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  <MapPin className="h-4 w-4 text-rose-600" />
                  Office &amp; SLA
                </div>
                <div className="mt-1.5 text-sm font-bold text-slate-950 dark:text-white">India</div>
                <div className="mt-0.5 flex items-center gap-1 text-xs text-slate-600 dark:text-slate-300">
                  <Clock3 className="h-3.5 w-3.5" /> Replies within 24 hours
                </div>
              </div>
            </div>
          </section>
        </div>

        <SupportSection titleAs="h2" />
      </main>
    </>
  );
}
