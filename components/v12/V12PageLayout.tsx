import Link from "next/link";
import type { ReactNode } from "react";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/stores";
import { StoreDownloadButtons } from "@/components/StoreDownloadButtons";
import type { LwIconName, LwIconTone } from "@/components/v12/LwIcon";

export function V12PageHead({
  crumb,
  titleLead,
  titleDark,
  lead,
  showStores = false
}: {
  crumb: string;
  titleLead: string;
  titleDark?: string;
  lead: string;
  showStores?: boolean;
}) {
  return (
    <section
      className="pb-8 pt-28 text-center sm:pb-10 sm:pt-32"
      style={{
        background:
          "linear-gradient(180deg, rgba(246,247,251,0) 75%, var(--bg) 100%), radial-gradient(60% 70% at 15% 15%, rgba(255,95,162,0.12), transparent 65%), radial-gradient(60% 70% at 85% 20%, rgba(124,92,255,0.14), transparent 65%), linear-gradient(180deg, #F6F7FB, var(--bg))"
      }}
    >
      <div className="v12-wrap">
        <nav aria-label="Breadcrumb" className="mb-3 flex items-center justify-center gap-2 text-xs font-bold text-[var(--mute)]">
          <Link href="/" className="hover:text-[var(--v)]">
            Home
          </Link>
          <span aria-hidden>/</span>
          <span className="text-[var(--ink)]">{crumb}</span>
        </nav>

        <h1 className="mx-auto max-w-[900px] font-display text-[clamp(36px,6vw,70px)] font-extrabold leading-[1.03] tracking-[-0.04em] text-[var(--ink)]">
          <span className="text-[var(--soft)]">{titleLead}</span>
          {titleDark ? (
            <>
              <br />
              {titleDark}
            </>
          ) : null}
        </h1>

        <p className="mx-auto mt-4 max-w-[660px] text-base leading-relaxed text-[var(--mute)] sm:text-lg">
          {lead}
        </p>

        {showStores ? (
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Google Play
            </a>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              App Store
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function V12QuickAnswer({
  question,
  answer,
  children
}: {
  question: string;
  answer: string;
  children?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-[1000px] rounded-[28px] border border-indigo-200/75 border-l-[5px] border-l-[#5B3FE4] bg-white p-6 shadow-[0_18px_48px_-24px_rgba(15,23,42,0.16)] sm:p-8">
      <small className="block font-display text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#5B3FE4]">
        Quick answer
      </small>
      <h2 className="mt-1.5 font-display text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
        {question}
      </h2>
      <p className="mt-2.5 text-[15px] leading-relaxed text-slate-700 sm:text-base">{answer}</p>
      {children}
    </div>
  );
}

export function V12CtaBand() {
  return (
    <section className="v12-s pt-2">
      <div className="v12-wrap">
        <div
          className="rounded-[32px] px-6 py-12 text-center shadow-[0_24px_60px_-28px_rgba(15,23,42,0.16)] sm:rounded-[48px] sm:px-10 sm:py-16"
          style={{ background: "linear-gradient(160deg, var(--vsoft), #ffffff 80%)" }}
        >
          <h2 className="mx-auto max-w-[700px] font-display text-[clamp(30px,4.6vw,54px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-slate-950">
            Ready to simplify your family&apos;s life?
          </h2>
          <p className="mx-auto mt-3.5 max-w-[520px] text-sm font-medium text-[var(--mute)] sm:text-base">
            Free on Google Play and App Store. Made for Indian families.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Google Play
            </a>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              App Store
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export const V12_MODULES: {
  group: string;
  count: string;
  tint: string;
  items: { name: string; desc: string; icon: LwIconName; tone: LwIconTone }[];
}[] = [
  {
    group: "Care & Health",
    count: "9 modules",
    tint: "bg-[#EEEBFF] text-[#5B3FE4]",
    items: [
      { name: "Medicine Tracking", desc: "Daily medicine reminders & adherence tracking", icon: "pill", tone: "v" },
      { name: "Medication Stock", desc: "Refill reminders & low-stock alerts", icon: "med", tone: "a" },
      { name: "Doctor Appointments", desc: "Live hospital search, auto-fill, booking handoff & follow-ups", icon: "cal", tone: "r" },
      { name: "Health Monitoring", desc: "Blood pressure, blood sugar & weight readings", icon: "pulse", tone: "g" },
      { name: "Doctors & Nearby Care", desc: "Nearby doctors, 24×7 hospitals, fees, hours & AI health triage", icon: "care", tone: "b" },
      { name: "Emergency Hub (SOS)", desc: "SOS circle, Medical ID & missed-medicine alerts", icon: "sos", tone: "r" },
      { name: "Diet & Food", desc: "Meal reminders & diet schedules", icon: "food", tone: "a" },
      { name: "Fitness Tracking", desc: "Workout schedule & streak tracking", icon: "gym", tone: "b" },
      { name: "Mental Health & Wellness", desc: "Mood logs & self-care reminders", icon: "heart", tone: "r" }
    ]
  },
  {
    group: "Money & Essentials",
    count: "5 modules",
    tint: "bg-[#FFEBD9] text-[#9A3412]",
    items: [
      { name: "Bill Management", desc: "Electricity, medical, utility & insurance bills + Official Bill Pay", icon: "receipt", tone: "a" },
      { name: "Subscription Tracking", desc: "OTT subscriptions & renewal alerts", icon: "trend", tone: "v" },
      { name: "Family Money", desc: "Shared khata, expense splits & settlements", icon: "wallet", tone: "g" },
      { name: "Insurance & Documents", desc: "Coverage glance, Quick Cards & documents", icon: "shield", tone: "b" },
      { name: "Digital Keys", desc: "Wi-Fi passwords, gate codes & household secrets", icon: "key", tone: "a" }
    ]
  },
  {
    group: "Daily Life & Productivity",
    count: "7 modules",
    tint: "bg-[#DCF7EC] text-[#065F46]",
    items: [
      { name: "Daily Routine", desc: "Wake-up, sleep & walking schedules", icon: "clock", tone: "b" },
      { name: "Reminder Tasks", desc: "Daily tasks, voice reminders & custom reminders", icon: "check", tone: "g" },
      { name: "Call & Check-in", desc: "Phone, video & WhatsApp check-in reminders", icon: "bell", tone: "a" },
      { name: "Work & Shifts", desc: "Clock in/out at job site, work hours & CSV export", icon: "brief", tone: "v" },
      { name: "Travel & Visits", desc: "Trips, family visits & travel readiness", icon: "globe", tone: "g" },
      { name: "Study & Education", desc: "Homework, exams & study schedule", icon: "book", tone: "v" },
      { name: "Custom Feature", desc: "Custom user-defined tracker for any extra household need", icon: "spark", tone: "r" }
    ]
  },
  {
    group: "Home & Safety",
    count: "3 modules",
    tint: "bg-[#E2ECFF] text-[#1D4ED8]",
    items: [
      { name: "Assets & Vehicles", desc: "Cars, bikes, RC, insurance, PUC & vehicle documents", icon: "car", tone: "a" },
      { name: "Home Maintenance", desc: "AMC, appliance & home service reminders", icon: "home", tone: "b" },
      { name: "Family Location", desc: "Live map, day story, safe places & arrival reminders", icon: "pin", tone: "v" }
    ]
  }
];

export const V12_USE_CASES = [
  {
    tag: "NRI parent care",
    title: "Managing parents in India from abroad",
    situation: "Parents live in India, you live in the USA, UK, UAE or Singapore. A missed 8 PM tablet used to mean a worried call at midnight.",
    fix: "A 30-minute missed-dose alert, one-tap I'm OK check-ins and balances in your currency.",
    modules: ["Medicine", "Safety", "Money"],
    href: "/nri-parents-care"
  },
  {
    tag: "Joint family bills",
    title: "Many people, many bills",
    situation: "Electricity, water-tank, school fees and insurance renewals are spread across SMS, paper and memory.",
    fix: "Scan once, see every due date urgent-first, and settle up in a shared Family Ledger.",
    modules: ["Bills", "Ledger", "Insurance"],
    href: "/family-money"
  },
  {
    tag: "Senior living alone",
    title: "Independence with a safety net",
    situation: "Papa lives alone and prefers simple apps. The family wants to know he is fine without calling every hour.",
    fix: "Senior Mode, voice reminders, a one-tap I'm OK and Emergency SOS to up to five contacts.",
    modules: ["Senior Mode", "SOS", "Medicine"],
    href: "/family-safety"
  },
  {
    tag: "Working couple",
    title: "Two calendars, one household",
    situation: "Both of you carry the household in your heads: doctor visits, EMIs, vehicle papers and school tasks.",
    fix: "A shared calendar, Autopilot's Safe to Spend and renewal alerts for policies and PUC.",
    modules: ["Calendar", "Autopilot", "Vehicles"],
    href: "/autopilot"
  },
  {
    tag: "Student and first job",
    title: "Learning to manage money",
    situation: "A first salary, a phone EMI and a few subscriptions. It is easy to overspend before the month ends.",
    fix: "Safe to Spend Today, New EMI Impact Check and Money Leak alerts, with a Study module for tasks.",
    modules: ["Autopilot", "Study", "Leaks"],
    href: "/autopilot"
  },
  {
    tag: "Family trip",
    title: "Everyone's papers on one countdown",
    situation: "Passports, visas, medicines and train or flight times belong to different people.",
    fix: "Per-traveller checklists, live countdown cards and Wallet passes in one trip.",
    modules: ["Trips", "Documents", "Medicine"],
    href: "/family-trips"
  }
] as const;

export const V12_GLOSSARY = [
  ["Family Hub", "The screen where every family member gets their own card with their own active modules out of 24. Reminders, 9 AI coaches, Family Chat, and Insights all pull from it without exposing private personal records."],
  ["Module", "One of the 24 per-member areas LifeWise tracks across Care & Health (9), Money & Essentials (5), Daily Life & Productivity (7), and Home & Safety (3). Soft-disabling hides a module while preserving history."],
  ["5 Permission Layers", "Independent backend checks separating Subscription Seats, Family Group Role (Owner, Admin, Member, Caregiver), Per-Module Access, Explicit Caregiver Consent, and Financial Sharing Rules."],
  ["Family Money (Two-Layer)", "Strict separation between your private Personal Money history and explicitly shared Family Money expenses, using 4-choice rules (Add, Keep Personal, Always Share Category, Never Share)."],
  ["Caregiver", "A consented family member connected to another member's card. Caregivers receive 30-minute missed-dose escalations and shared updates without automatically seeing private chats or personal spend."],
  ["Safe to Spend Today", "The daily amount Autopilot calculates after locking savings, EMIs, rent, utility bills, credit cards, SIPs and recurring cash costs, divided by the days left in the month."],
  ["Fixed Money Shield", "The part of Autopilot that holds rent, EMIs, utility bills, credit cards and SIPs so obligations are reserved before discretionary spending."],
  ["Official Bill Pay", "Verified HTTPS utility, recharge, broadband, and UPI Pay handoff inside LifeWise that opens official platforms cleanly while storing zero UPI PINs or card CVVs."],
  ["Smart Bounce Shield", "Two warnings that prevent auto-debit penalties: a Salary-Week alert when 60% or more of EMIs fall between the 1st and 10th, and a 72-hour Low-Balance Check."],
  ["New EMI Impact Check", "A forward-looking simulator showing how a new phone, bike, travel plan, or loan EMI shifts monthly budget load (Comfortable, Tight, EMI Risk) and daily Safe to Spend."],
  ["Loan Killer", "An active loan calculator showing total interest saved and tenure months cut when adding extra monthly payments or an annual lump sum."],
  ["Doctors & Nearby Care", "The 24th member module covering 10 care categories, live hospital discovery, Doctor Appointments (12 specialties), and Health-to-Care cascades with Visit Summary Briefs."],
  ["Trust Score (0-100)", "Transparent point breakdown (Official Brand Portal, Verified Phone, Website, Hours) across 30+ home service brands so appliance repair comparisons never invent fake ratings."],
  ["Digital Keys", "Biometric-gated storage inside Money & Essentials for shared Wi-Fi passwords, society gate codes, and household passcodes."],
  ["WiseAI & Voice Batch", "The module-aware assistant backed by 9 specialized coaches and multilingual speech batching in English, Hindi, and Gujarati that adds tasks, meds, and expenses in real time."],
  ["Senior Mode", "Simplified large-type interface for parents with a one-tap Taken button, I'm OK check-in, fingerprint/Face ID App Lock, and instant SOS."],
  ["Safe Places & Stop Dwell", "Opt-in Family Location with geofenced arrival alerts, QR Share invites (LOC codes), and Stop Dwell timeline summaries (e.g., Clinic 42m)."],
  ["Life Score", "A unified 0 to 100 household discipline score combining medicine compliance (40%), on-time Autopilot bills (35%), and health vitals and routines (25%)."],
  ["Quick Card", "An offline card, such as the hospital insurance card with TPA helpline or emergency Medical ID, ready to show even without mobile data."]
] as const;

export const V12_SECURITY_ROWS = [
  ["Location", "Only after you enable Family Location, QR Share, or Work & Shifts", "Live sharing, Stop Dwell timeline, Safe Places, arrival and crash alerts", "You choose who sees it and for how long. Pause in one tap."],
  ["Health & Wearables", "Vitals, medicines, doses and appointments you log, plus Apple Health or Health Connect types you approve", "Reminders, Health-to-Diet cascades and Doctor Visit Briefs", "Family visibility and Caregiver approvals use separate consent switches."],
  ["Two-Layer Money", "Personal vs shared expenses, bills and subscriptions; optional Android UPI notification fields", "Safe to Spend, Family Money ledger, Bounce Shield & AC Spike checks", "Personal Money stays private; no card numbers, UPI PINs or bank CVVs stored."],
  ["Vault & Digital Keys", "Files you upload or import via DigiLocker/Parivahan + Wi-Fi/gate Digital Keys", "Vault, 30/7/1d renewal alerts & biometric key lock", "Isolated in AWS S3; document images are never sent to WiseAI prompts."],
  ["Smart OCR & Voice", "Only when you scan a prescription/RC/study question or tap Voice Batch", "Prescriptions, Vehicle RC/PUC, Study doubt solver & Whisper voice entries", "Processed only on tap; switch camera/mic off in Permissions anytime."],
  ["SMS & Gmail (optional)", "Android SMS and allow-listed read-only travel/bill senders, only if you opt in", "Auto-add confirmed bills, flight/IRCTC cards & low-balance warnings", "Decline anytime; manual, voice and CSV/PDF import always work."]
] as const;

export const V12_COMPARE_ROWS = [
  ["Reminds caregivers when a dose is missed", "Yes, within 30 minutes", "Usually no", "No", "Only if someone notices"],
  ["All 24 member modules + soft-disable", "Yes (Care, Money, Daily, Home)", "Reminders only", "Money only", "No"],
  ["Two-layer Personal vs Family Money privacy", "Yes (4 smart rules + no leaks)", "No", "Single account", "Shared text chaos"],
  ["5 separated Family Group & caregiver permissions", "Yes (Role + module scopes)", "No", "Usually shared login", "All-or-nothing group"],
  ["Voice batch & 9 AI coaches in Hindi/Gujarati", "Yes (EN, HI, GU)", "Varies", "Rare", "Voice notes only"],
  ["Daily Safe to Spend, Bounce Shield & Official Bill Pay", "Yes (Autopilot + HTTPS handoff)", "No", "Some budgeting", "No"],
  ["Real-time Family Chat with dose/bill/refill actions", "Yes (2 MB cap + pin/mute)", "No", "No", "No structured actions"],
  ["Consent location, Stop Dwell & Apple/Galaxy Watch", "Yes, opt-in + free SOS", "No", "No", "Manual location only"],
  ["Senior Mode + Works offline, syncs later", "Yes", "Rare", "Rare", "Needs mobile data"]
] as const;
