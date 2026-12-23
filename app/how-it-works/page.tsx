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
  "Add your family, choose modules per person and connect caregivers. See how missed medicine alerts escalate in 30 minutes.";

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
        <V12CtaBand />
      </main>
    </>
  );
}
