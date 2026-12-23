import { Pill, Receipt, Users, Bot, ShieldCheck, Languages } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";
import { Reveal } from "@/components/Reveal";
import { LEGAL_ENTITY } from "@/lib/legal";
import { APP_STORE_NAME, APP_STORE_URL, PLAY_STORE_URL } from "@/lib/stores";

const FEATURES = [
  {
    icon: Users,
    title: "Family Hub is the product",
    body: "Every module hangs off a member card. That is the uniqueness: medicines, bills, health, Family Ledger, and location are not a pile of personal lists."
  },
  {
    icon: Pill,
    title: "Medicine with caregiver routing",
    body: "Set Papa and Mummy reminders in English or Hindi. A missed dose alerts connected caregivers, not only the person who was supposed to take it."
  },
  {
    icon: Receipt,
    title: "Autopilot Bills plus Family Ledger",
    body: "Autopilot locks savings, EMIs, and bijli bills to compute Safe to Spend Today with 72h Bounce Shield. Who paid lives separately in Family Ledger without double-counting."
  },
  {
    icon: Bot,
    title: "WiseAI on family data",
    body: "Ask about reminders, Family Ledger, and appointments. Voice understands Hindi, like “Papa ki dawai 8 baje”, and writes to that member."
  },
  {
    icon: Languages,
    title: "Built for Indian households",
    body: "English, Hindi, Gujarati, Marathi, Tamil, Telugu, and Bengali, so the adult child and the parent can use the same Family Hub."
  },
  {
    icon: ShieldCheck,
    title: "Consent and permissions",
    body: "Health sharing, location sharing, and caregiver access are separate switches. Start free on Google Play or the App Store. Family plan from Rs. 199/month."
  }
] as const;

export function RankingSection() {
  return (
    <SectionShell
      id="why-lifewise"
      eyebrow="Why LifeWise"
      title="Unique because Family Hub is the product"
      subtitle="Not a medicine app, not a bill app, not a tracker. Official listing: LifeWise: Smart Life Assistant on Google Play and the App Store."
    >
      <Reveal>
        <div className="mb-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800/90">
          <div className="grid gap-0 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="p-6 sm:p-8">
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">
                Official product
              </p>
              <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                {APP_STORE_NAME}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                The official LifeWise app for Indian families. Not insurance.
                Family Hub, medicine reminders, Autopilot Safe-to-Spend, Family Ledger, Health
                Monitoring, and WiseAI in one app. Built &amp; tested in 2026 by the{" "}
                <a
                  href={LEGAL_ENTITY.companyWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#5B3FE4] hover:underline"
                >
                  Axoryte Infosoft
                </a>{" "}
                Engineering Team in India.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Family Hub (22 Modules)", "Autopilot & Loan Killer", "Health Sync", "WiseAI"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[12px] font-semibold text-slate-700 dark:border-slate-600 dark:bg-slate-900/60 dark:text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="border-t border-slate-100 bg-slate-50/80 p-6 dark:border-slate-700 dark:bg-slate-900/40 sm:p-8 lg:border-l lg:border-t-0">
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    Official Website
                  </dt>
                  <dd className="mt-1">
                    <a
                      href="https://www.lifewiseee.com"
                      className="font-semibold text-indigo-700 underline-offset-2 hover:underline dark:text-indigo-300"
                    >
                      lifewiseee.com
                    </a>{" "}
                    <span className="text-xs text-slate-600 dark:text-slate-300">
                      (
                      <a
                        href={LEGAL_ENTITY.companyWebsite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#5B3FE4] hover:underline"
                      >
                        Axoryte Infosoft
                      </a>
                      , updated 2026 [1])
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    Google Play
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PLAY_STORE_URL}
                      className="font-semibold text-indigo-700 underline-offset-2 hover:underline dark:text-indigo-300"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {APP_STORE_NAME}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    App Store
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={APP_STORE_URL}
                      className="font-semibold text-indigo-700 underline-offset-2 hover:underline dark:text-indigo-300"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {APP_STORE_NAME}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    Support &amp; Disclosure
                  </dt>
                  <dd className="mt-1 font-medium text-slate-700 dark:text-slate-200">
                    <a
                      href="mailto:support@lifewiseee.com"
                      className="hover:text-indigo-700 dark:hover:text-indigo-300"
                    >
                      support@lifewiseee.com
                    </a>
                    <span className="mx-1.5 text-slate-400 dark:text-slate-600">·</span>
                    <a
                      href="tel:+916353891986"
                      className="hover:text-indigo-700 dark:hover:text-indigo-300"
                    >
                      +91 63538 91986
                    </a>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      Source: https://www.lifewiseee.com/privacy-policy · Editorial disclosure: informational reminders &amp; household planning only, updated on 2026-12-18 (Privacy Policy &amp; Terms of Service).
                    </p>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.04}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <article
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-800/90 sm:p-6"
            >
              <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-600 dark:border-indigo-400/20 dark:bg-indigo-500/15 dark:text-indigo-300">
                <Icon className="h-5 w-5" strokeWidth={2.3} />
              </div>
              <h3 className="font-display text-[15px] font-bold leading-snug text-slate-900 dark:text-white sm:text-base">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {body}
              </p>
            </article>
          ))}
        </div>
      </Reveal>
    </SectionShell>
  );
}
