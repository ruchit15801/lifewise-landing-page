import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { HowItWorksSectionV12 } from "@/components/v12/GlanceProblemsHowV12";
import { LwIcon, type LwIconName, type LwIconTone } from "@/components/v12/LwIcon";
import { SetupDeskSectionV12 } from "@/components/v12/SetupAndShowcaseV12";
import {
  V12CtaBand,
  V12PageHead,
  V12QuickAnswer
} from "@/components/v12/V12PageLayout";
import { breadcrumbSchema, howToMedicineSchema } from "@/lib/json-ld";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const TITLE = "How LifeWise Works: Setup, Reminders & Missed-Dose Alerts";
const DESC =
  "Add your family once, assign modules per member, and connect caregivers. See how missed medicine alerts escalate in 30 minutes and Autopilot runs daily.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/how-it-works` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/how-it-works`,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESC,
    locale: "en_IN",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: TITLE }]
  }
};

const ALERT_FLOW: {
  title: string;
  body: string;
  icon: LwIconName;
  tone: LwIconTone;
}[] = [
  {
    title: "Reminder fires",
    body: "The member and every caregiver get the reminder.",
    icon: "bell",
    tone: "v"
  },
  {
    title: "30 minutes pass",
    body: "Nobody marks the dose done.",
    icon: "cal",
    tone: "a"
  },
  {
    title: "Marked Missed",
    body: "It turns red automatically in Family Hub.",
    icon: "sos",
    tone: "r"
  },
  {
    title: "Caregivers alerted",
    body: "Every connected caregiver is notified.",
    icon: "users",
    tone: "g"
  },
  {
    title: "Daily summary",
    body: "You see how many doses were missed today.",
    icon: "trend",
    tone: "b"
  }
];

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd
        data={[
          howToMedicineSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "How It Works", path: "/how-it-works" }
          ])
        ]}
      />
      <main id="main-content" className="overflow-x-clip">
        <V12PageHead
          crumb="How it works"
          titleLead="Set up in minutes."
          titleDark="Calm from day one."
          lead="Add your family, choose what to track and connect caregivers. Then LifeWise handles the remembering."
        />

        <section className="v12-s pt-2">
          <div className="v12-wrap">
            <V12QuickAnswer
              question="How do I set up LifeWise?"
              answer="Add each family member, choose the modules they need, then connect caregivers. Most families finish the basics in minutes and add bills, documents and optional location over their first week."
            />
          </div>
        </section>

        <HowItWorksSectionV12 hideHeading />

        <section className="v12-s">
          <div className="v12-wrap">
            <div className="v12-head">
              <span className="pillb mb-4">When a dose is missed</span>
              <h2>
                <span className="g">The five steps</span>
                <br />
                behind every alert.
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {ALERT_FLOW.map((step) => (
                <div key={step.title} className="v12-card p-5 text-center">
                  <div className="mx-auto flex justify-center">
                    <LwIcon name={step.icon} tone={step.tone} size="md" />
                  </div>
                  <h3 className="mt-3.5 font-display text-base font-extrabold text-slate-950">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--mute)]">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <SetupDeskSectionV12 />

        <section className="py-10 sm:py-14">
          <div className="v12-wrap max-w-[1000px]">
            <div className="v12-card p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl">
                End-to-End Family Automation: What Happens After Setup
              </h2>
              <p className="text-sm leading-relaxed text-[var(--mute)] sm:text-base">
                Once a household joins a shared Family Hub, every module coordinates around real daily events rather than passive calendar notifications. Each family member enables only the tools suited to their role: Senior Mode for parents or grandparents, Autopilot and Shared Bills for salaried earners and students, and Caregiver Escalation for relatives nearby or abroad.
              </p>
              <div className="grid gap-4 md:grid-cols-2 text-sm leading-relaxed text-[var(--mute)]">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    30-Minute Medicine &amp; Care Escalation Loop
                  </h3>
                  <p className="mt-1.5">
                    Every scheduled dose fires a primary reminder with medicine photo, meal context, and one-tap confirmation. If the dose stays unconfirmed after the household grace window (30 minutes by default), LifeWise notifies the assigned caregiver automatically while keeping unrelated family members undisturbed.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Daily Autopilot Morning Brief &amp; Bounce Shield
                  </h3>
                  <p className="mt-1.5">
                    Every morning at your chosen briefing time, Autopilot subtracts locked savings, upcoming rent, utility dues, and recurring loan EMIs from your monthly budget to calculate Safe to Spend Today. Smart Bounce Shield checks recent bank balance signals 72 hours ahead of auto-debits so EMIs never bounce silently.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Loan Killer Prepayment &amp; New EMI Stress Check
                  </h3>
                  <p className="mt-1.5">
                    Before financing a phone, bike, or appliance, test the new installment against your Safe-to-Spend-Today allowance. Inside Loan Killer, simulate adding Rs 500 or Rs 1,000 monthly or a festival lump sum to see total interest saved and months shaved off active loans.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Consent-First Check-Ins &amp; Bilingual WiseAI
                  </h3>
                  <p className="mt-1.5">
                    Evening check-ins and travel trip shares run on explicit opt-in toggles, with SOS emergency alerts delivering battery level and latest location to emergency contacts. WiseAI answers English and Hindi questions from structured household records while keeping document images private.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-indigo-50/50 p-4 text-sm leading-relaxed text-[var(--mute)]">
                <h3 className="font-display text-base font-bold text-[var(--ink)]">
                  Recommended First-Week Rollout for Indian Families
                </h3>
                <p className="mt-1.5">
                  Day 1: Create your Family Hub, invite one spouse or sibling, and log recurring fixed dues in Autopilot to view Safe to Spend Today immediately. Day 3: Add a parent&apos;s morning and evening medicines in Senior Mode with a 30-minute caregiver grace rule and store key health policy Quick Cards in the Vault so every emergency number stays offline-ready.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold text-[var(--v)]">
                <Link href="/guides/autopilot" className="hover:underline">
                  Read the Autopilot Guide
                </Link>
                <Link href="/guides/medicine-reminders" className="hover:underline">
                  Medicine Escalation Guide
                </Link>
                <Link href="/guides/family-hub" className="hover:underline">
                  Family Hub Roles Guide
                </Link>
                <Link href="/guides/wise-ai" className="hover:underline">
                  WiseAI Privacy &amp; Prompts
                </Link>
                <Link href="/security" className="hover:underline">
                  DPDP Security Overview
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
