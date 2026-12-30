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
  ["Family Hub", "The screen where every family member gets their own card with their own medicines, bills, health data and documents. Reminders, insights and WiseAI all pull from it."],
  ["Module", "One of the 24 per-member areas LifeWise can track, such as Medicine Tracking, Doctors & Nearby Care, Digital Keys, Work & Shifts, or Assets & Vehicles. You switch on only what applies to each person."],
  ["Caregiver", "A family member connected to another member's card. Caregivers receive the same reminders and alerts, and marking something done updates it for everyone."],
  ["Family Ledger", "The family money module that records who paid, what was spent, who it was for, contributions and optional balances."],
  ["Safe to Spend Today", "The daily amount Autopilot calculates after locking savings, EMIs, rent, bills, credit cards, SIPs and recurring cash costs, divided by the days left in the month."],
  ["Fixed Money Shield", "The part of Autopilot that holds rent, EMIs, utility bills, credit cards and SIPs so they are reserved before you spend."],
  ["Smart Bounce Shield", "Two warnings that help prevent an auto-debit bounce: a Salary-Week alert when 60% or more of EMIs fall between the 1st and 10th, and a 72-hour Low-Balance Check."],
  ["New EMI Impact Check", "A forward-looking tool that shows how a new phone, bike or loan EMI would lower your daily Safe to Spend before you commit."],
  ["Loan Killer", "A tool for an active loan that shows the interest saved and months cut by adding extra monthly payments or a lump sum."],
  ["Money Leak Alert", "A Family and Pro feature that flags recurring waste, such as several overlapping subscriptions, and shows the possible yearly saving."],
  ["Safety Net Funds", "Shared emergency pools with transparent contributions and approved withdrawals."],
  ["Needs Your OK", "The review queue where optionally captured UPI payments wait. Nothing posts to your ledger until you approve it."],
  ["WiseAI", "The built-in assistant that answers questions about your family's data in plain Hindi or English and can create reminders from voice."],
  ["Senior Mode", "A setting with larger text, a simpler layout and better visibility, with a one-tap Taken button for parents."],
  ["Safe Places", "Pinned locations such as Home or Work that can trigger arrival and leave alerts. They exist only when someone turns them on."],
  ["Life Score", "A 0 to 100 score that combines medicine compliance, on-time bills, health vitals and routines."],
  ["Quick Card", "An offline card, such as the hospital insurance card with a TPA helpline or an emergency medical card, ready to show when it matters."]
] as const;

export const V12_SECURITY_ROWS = [
  ["Location", "Only after you enable Family Location or Work and Shifts", "Live sharing, Safe Places, arrival and crash alerts", "You choose who sees it and for how long. Pause in one tap."],
  ["Health", "Vitals, medicines, doses and appointments you log, plus Apple Health or Health Connect types you approve", "Reminders, adherence and trends", "Sharing with caregivers is a separate permission."],
  ["Money", "Expenses, bills and subscriptions you enter, scan or import; optional UPI capture fields", "Ledger, Autopilot and Money Leak alerts", "Captured payments wait in Needs Your OK. No card numbers, UPI PINs or bank passwords."],
  ["Documents", "Files you upload or import, including DigiLocker", "Vault and renewal alerts", "Visible only to you and people you authorise. Never sent to WiseAI."],
  ["Voice and camera", "Only when you scan or speak", "Scan bills, voice reminders", "Switch them off in Permissions at any time."],
  ["SMS and Gmail (optional)", "Android SMS and read-only Gmail from transactional senders, only if you opt in", "Auto-add expenses and reminders", "Decline and still add expenses by hand, scan or voice."]
] as const;

export const V12_COMPARE_ROWS = [
  ["Reminds caregivers when a dose is missed", "Yes, within 30 minutes", "Usually no", "No", "Only if someone notices"],
  ["Medicines, bills and insurance in one place", "Yes", "Reminders only", "Money only", "No"],
  ["A card for each family member", "Yes (Family Hub)", "Usually one user", "Usually one user", "One shared chat"],
  ["Real-time sync across caregivers", "Yes", "Varies", "Varies", "Manual"],
  ["Voice reminders in Hindi and Gujarati", "Yes", "Varies", "Rare", "Voice notes only"],
  ["Daily Safe to Spend and EMI shield", "Yes (Autopilot)", "No", "Some budgeting", "No"],
  ["Consent-based family location", "Yes, opt-in", "No", "No", "Manual sharing"],
  ["Senior Mode", "Yes", "Rare", "Rare", "Not applicable"],
  ["Works offline, syncs later", "Yes", "Varies", "Varies", "Needs data"]
] as const;
