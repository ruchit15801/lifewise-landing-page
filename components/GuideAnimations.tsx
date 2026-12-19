"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  BatteryLow,
  BellRing,
  Bot,
  Calculator,
  CalendarClock,
  Car,
  CheckCircle2,
  Clock,
  CreditCard,
  FileText,
  Flame,
  Gauge,
  Globe,
  HeartPulse,
  Home,
  Key,
  Lock,
  MapPin,
  Mic,
  Navigation,
  Pill,
  Plane,
  Plus,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Train,
  TrendingDown,
  Users,
  Volume2,
  Wallet
} from "lucide-react";
import { cn } from "@/components/cn";
import type { HeroLang } from "@/lib/hero-locale";
import { AUTOPILOT_LOCALIZED_EXAMPLE, type GuideSlug } from "@/lib/guides-data";

function formatInr(n: number): string {
  return "₹" + Math.max(0, Math.round(n)).toLocaleString("en-IN");
}

interface ShieldBill {
  id: string;
  name: string;
  category: string;
  amount: number;
  dueDay: number;
  paid: boolean;
  hasUpi: boolean;
}

const INITIAL_BILLS: ShieldBill[] = [
  { id: "rent", name: "Rent / Home EMI", category: "EMI & Housing", amount: 12500, dueDay: 10, paid: false, hasUpi: true },
  { id: "elec", name: "UGVCL Electricity + Gas", category: "Utility Bill", amount: 2500, dueDay: 9, paid: false, hasUpi: true },
  { id: "wifi", name: "JioFiber Broadband", category: "Internet", amount: 999, dueDay: 18, paid: true, hasUpi: true }
];

function simulateAmortization(
  principal: number,
  annualRate: number,
  months: number,
  extraMonthly: number,
  annualLumpSum: number
) {
  const r = annualRate / 12 / 100;
  const baseEmi =
    r === 0
      ? principal / Math.max(1, months)
      : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);

  const run = (addMonthly: number, lumpYearly: number) => {
    let bal = principal;
    let totalInterest = 0;
    let m = 0;
    while (bal > 0.5 && m < 600) {
      m += 1;
      const interest = bal * r;
      totalInterest += interest;
      const bonus = m % 12 === 0 ? lumpYearly : 0;
      const payment = Math.min(bal + interest, baseEmi + addMonthly + bonus);
      bal = bal + interest - payment;
      if (payment <= interest && addMonthly === 0 && r > 0) break;
    }
    return { months: m, totalInterest: Math.round(totalInterest) };
  };

  const standard = run(0, 0);
  const accelerated = run(extraMonthly, annualLumpSum);

  return {
    baseEmi: Math.round(baseEmi),
    baseMonths: standard.months,
    baseInterest: standard.totalInterest,
    killerMonths: accelerated.months,
    killerInterest: accelerated.totalInterest,
    monthsSaved: Math.max(0, standard.months - accelerated.months),
    interestSaved: Math.max(0, standard.totalInterest - accelerated.totalInterest)
  };
}

export function AutopilotInteractiveStudio({ lang }: { lang: HeroLang }) {
  const copy = AUTOPILOT_LOCALIZED_EXAMPLE[lang];
  const [tab, setTab] = useState<"shield" | "emi" | "killer">("shield");

  // Simulator state matching exact ₹50,000 real-world example
  const [budget, setBudget] = useState(50000);
  const [savingsLock, setSavingsLock] = useState(5000);
  const [spentSoFar, setSpentSoFar] = useState(0);
  const [daysLeft, setDaysLeft] = useState(30);
  const [bankBalance, setBankBalance] = useState(12000);
  const [bills, setBills] = useState<ShieldBill[]>(INITIAL_BILLS);
  const [detectedDismissed, setDetectedDismissed] = useState(false);
  const [upiPayingId, setUpiPayingId] = useState<string | null>(null);
  const [reminderStep, setReminderStep] = useState<0 | 1 | 2 | 3>(0);

  // New EMI impact state
  const [newEmiAmount, setNewEmiAmount] = useState(3500);
  const [newEmiLabel, setNewEmiLabel] = useState("New Phone EMI");

  // Loan Killer state
  const [loanPrincipal, setLoanPrincipal] = useState(500000);
  const [loanRate, setLoanRate] = useState(9.5);
  const [loanMonths, setLoanMonths] = useState(60);
  const [extraMonthly, setExtraMonthly] = useState(1000);
  const [lumpSumBonus, setLumpSumBonus] = useState(15000);

  const shieldMetrics = useMemo(() => {
    const unpaidBills = bills.filter((b) => !b.paid);
    const unpaidTotal = unpaidBills.reduce((s, b) => s + b.amount, 0);
    const paidTotal = bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
    const spendablePool = Math.max(0, budget - savingsLock - unpaidTotal - spentSoFar);
    const safePerDay = Math.max(0, Math.round(spendablePool / Math.max(1, daysLeft)));

    const totalActiveObligations = bills.reduce((s, b) => s + b.amount, 0);
    const earlyMonthAmount = bills
      .filter((b) => b.dueDay >= 1 && b.dueDay <= 10)
      .reduce((s, b) => s + b.amount, 0);
    const salaryWeekPct =
      totalActiveObligations > 0 ? Math.round((earlyMonthAmount / totalActiveObligations) * 100) : 0;
    const salaryWeekWarning = salaryWeekPct >= 60 && unpaidBills.some((b) => b.dueDay <= 10);

    const lowBalanceShortfall = Math.max(0, unpaidTotal - bankBalance);
    const lowBalanceAlert = unpaidTotal > 0 && lowBalanceShortfall > 0;

    return {
      unpaidTotal,
      paidTotal,
      spendablePool,
      safePerDay,
      salaryWeekPct,
      salaryWeekWarning,
      lowBalanceAlert,
      lowBalanceShortfall
    };
  }, [budget, savingsLock, spentSoFar, daysLeft, bankBalance, bills]);

  const emiImpact = useMemo(() => {
    const newPool = Math.max(0, shieldMetrics.spendablePool - newEmiAmount);
    const newSafe = Math.max(0, Math.round(newPool / Math.max(1, daysLeft)));
    const dailyDrop = Math.max(0, shieldMetrics.safePerDay - newSafe);
    const dropPct =
      shieldMetrics.safePerDay > 0 ? Math.round((dailyDrop / shieldMetrics.safePerDay) * 100) : 100;
    const verdict =
      newPool <= 0 || dropPct >= 35 ? "Risky" : dropPct >= 15 ? "Tight" : "Safe";
    return { newPool, newSafe, dailyDrop, dropPct, verdict };
  }, [shieldMetrics, newEmiAmount, daysLeft]);

  const killer = useMemo(
    () => simulateAmortization(loanPrincipal, loanRate, loanMonths, extraMonthly, lumpSumBonus),
    [loanPrincipal, loanRate, loanMonths, extraMonthly, lumpSumBonus]
  );

  const togglePaid = (id: string) => {
    setBills((prev) => prev.map((b) => (b.id === id ? { ...b, paid: !b.paid } : b)));
  };

  const simulateUpiPay = (id: string) => {
    setUpiPayingId(id);
    window.setTimeout(() => {
      setBills((prev) => prev.map((b) => (b.id === id ? { ...b, paid: true } : b)));
      setUpiPayingId(null);
    }, 650);
  };

  const acceptDetectedCash = (editAmount?: number) => {
    setBills((prev) => {
      if (prev.some((b) => b.id === "milk-maid")) return prev;
      return [
        ...prev,
        {
          id: "milk-maid",
          name: "Milk & Maid (Cash Shield)",
          category: "Household Cash",
          amount: editAmount ?? 3600,
          dueDay: 5,
          paid: false,
          hasUpi: false
        }
      ];
    });
    setDetectedDismissed(true);
  };

  return (
    <div className="space-y-8">
      {/* Real-world Example Card (localized EN / HI / GU) */}
      <div className="glass relative overflow-hidden p-5 sm:p-7">
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-emerald-500/15 blur-3xl" />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              {copy.title}
            </span>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{copy.subtitle}</p>
          </div>
          <div className="rounded-2xl border border-emerald-200/90 bg-emerald-50/90 px-4 py-2.5 text-right dark:border-emerald-500/30 dark:bg-emerald-950/40">
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              Autopilot Morning Output
            </div>
            <div className="font-display text-lg font-extrabold text-emerald-900 dark:text-emerald-100">
              {copy.resultLabel}
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-3.5 dark:border-white/10 dark:bg-slate-900/60">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">Step 1</p>
            <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">{copy.budgetLabel}</p>
          </div>
          <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/60 p-3.5 dark:border-indigo-500/25 dark:bg-indigo-950/30">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">Locked</p>
            <p className="mt-1 text-sm font-bold text-indigo-900 dark:text-indigo-200">{copy.savingsLabel}</p>
          </div>
          <div className="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-3.5 dark:border-amber-500/25 dark:bg-amber-950/30">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">Locked</p>
            <p className="mt-1 text-sm font-bold text-amber-900 dark:text-amber-200">{copy.emiLabel}</p>
          </div>
          <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-3.5 dark:border-emerald-500/25 dark:bg-emerald-950/30">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Free ÷ 30 Days</p>
            <p className="mt-1 text-sm font-bold text-emerald-800 dark:text-emerald-200">₹30,000 → ₹1,000/day</p>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{copy.normalTrap}</p>
      </div>

      {/* Interactive Simulator Card */}
      <div className="rounded-[2rem] border border-slate-200/90 bg-white/95 p-5 shadow-premium dark:border-white/10 dark:bg-slate-900/90 sm:p-7">
        <div className="flex flex-col gap-4 border-b border-slate-200/80 pb-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
              Interactive Live Engine
            </span>
            <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
              {copy.decisionTitle}
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-slate-100/80 p-1 dark:border-white/10 dark:bg-slate-800/80"
            role="tablist"
            aria-label="Autopilot interactive tools"
          >
            {[
              { id: "shield" as const, label: "Safe to Spend & Shield", icon: ShieldCheck },
              { id: "emi" as const, label: "New EMI Impact", icon: Calculator },
              { id: "killer" as const, label: "Loan Killer", icon: Flame }
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all sm:text-[13px]",
                    active
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-white hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {tab === "shield" && (
            <motion.div
              key="shield"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-6 grid gap-6 lg:grid-cols-12"
            >
              {/* Left Controls */}
              <div className="space-y-5 lg:col-span-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-white/10 dark:bg-slate-800/50">
                    <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                      <span>Monthly Budget</span>
                      <span className="font-bold text-slate-900 dark:text-white">{formatInr(budget)}</span>
                    </div>
                    <input
                      type="range"
                      min={15000}
                      max={200000}
                      step={2500}
                      value={budget}
                      onChange={(e) => setBudget(Number(e.target.value))}
                      className="mt-2.5 w-full accent-indigo-600"
                    />
                  </label>

                  <label className="block rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-white/10 dark:bg-slate-800/50">
                    <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                      <span>Locked Savings / SIP</span>
                      <span className="font-bold text-emerald-700 dark:text-emerald-300">
                        {formatInr(savingsLock)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={Math.min(50000, budget)}
                      step={500}
                      value={savingsLock}
                      onChange={(e) => setSavingsLock(Number(e.target.value))}
                      className="mt-2.5 w-full accent-emerald-600"
                    />
                  </label>

                  <label className="block rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-white/10 dark:bg-slate-800/50">
                    <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                      <span>72h Bank Balance SMS</span>
                      <span className="font-bold text-slate-900 dark:text-white">{formatInr(bankBalance)}</span>
                    </div>
                    <input
                      type="range"
                      min={2000}
                      max={60000}
                      step={1000}
                      value={bankBalance}
                      onChange={(e) => setBankBalance(Number(e.target.value))}
                      className="mt-2.5 w-full accent-indigo-600"
                    />
                  </label>

                  <label className="block rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-white/10 dark:bg-slate-800/50">
                    <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                      <span>Spent So Far / Days Left</span>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {formatInr(spentSoFar)} · {daysLeft}d
                      </span>
                    </div>
                    <div className="mt-2 flex gap-2">
                      <input
                        type="range"
                        aria-label="Spent so far"
                        min={0}
                        max={20000}
                        step={500}
                        value={spentSoFar}
                        onChange={(e) => setSpentSoFar(Number(e.target.value))}
                        className="w-1/2 accent-rose-500"
                      />
                      <input
                        type="range"
                        aria-label="Days remaining"
                        min={1}
                        max={30}
                        step={1}
                        value={daysLeft}
                        onChange={(e) => setDaysLeft(Number(e.target.value))}
                        className="w-1/2 accent-indigo-600"
                      />
                    </div>
                  </label>
                </div>

                {/* Smart Detection Review Prompt */}
                {!detectedDismissed && (
                  <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-500/30 dark:bg-indigo-950/35">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                          Smart Recurring Pattern Detected
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                          Milk &amp; Maid Household Cash · ₹3,600 / 5th
                        </p>
                        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                          LifeWise never auto-saves wrong entries. Confirm Yes, Edit ₹3,000, or Ignore:
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => acceptDetectedCash(3600)}
                        className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
                      >
                        Yes, Lock ₹3,600
                      </button>
                      <button
                        type="button"
                        onClick={() => acceptDetectedCash(3000)}
                        className="rounded-lg border border-indigo-300 bg-white px-3 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-50 dark:border-indigo-500/40 dark:bg-slate-800 dark:text-indigo-200"
                      >
                        Edit → ₹3,000
                      </button>
                      <button
                        type="button"
                        onClick={() => setDetectedDismissed(true)}
                        className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400"
                      >
                        Ignore
                      </button>
                    </div>
                  </div>
                )}

                {/* Fixed Money Shield Bills List */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Fixed Money Shield ({bills.length} commitments)
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Toggle Paid for zero double-deduction
                    </span>
                  </div>
                  {bills.map((bill) => (
                    <div
                      key={bill.id}
                      className={cn(
                        "flex flex-wrap items-center justify-between gap-2 rounded-2xl border p-3.5 transition-colors",
                        bill.paid
                          ? "border-emerald-200/80 bg-emerald-50/50 dark:border-emerald-500/20 dark:bg-emerald-950/20"
                          : "border-slate-200 bg-white dark:border-white/10 dark:bg-slate-800/60"
                      )}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-slate-900 dark:text-white">{bill.name}</span>
                          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                            Due {bill.dueDay}th
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {bill.category} · {formatInr(bill.amount)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {!bill.paid && bill.hasUpi && (
                          <button
                            type="button"
                            onClick={() => simulateUpiPay(bill.id)}
                            className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                          >
                            <CreditCard className="h-3 w-3" />
                            {upiPayingId === bill.id ? "Opening GPay…" : "Pay GPay"}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => togglePaid(bill.id)}
                          className={cn(
                            "rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition-colors",
                            bill.paid
                              ? "bg-emerald-600 text-white"
                              : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
                          )}
                        >
                          {bill.paid ? "Paid ✓ (Alerts Off)" : "Mark Paid"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Live Output Panel */}
              <div className="flex flex-col justify-between gap-4 lg:col-span-6">
                <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 text-white shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
                      <Gauge className="h-3.5 w-3.5" />
                      Safe to Spend Today
                    </span>
                    <span className="text-xs text-slate-300">{daysLeft} days left</span>
                  </div>

                  <motion.div
                    key={shieldMetrics.safePerDay}
                    initial={{ scale: 0.94, opacity: 0.6 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 280, damping: 20 }}
                    className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
                  >
                    {formatInr(shieldMetrics.safePerDay)}
                    <span className="ml-2 text-base font-semibold text-slate-300">/ day</span>
                  </motion.div>

                  <p className="mt-2 text-xs text-slate-300">
                    Free Pool after locks:{" "}
                    <strong className="text-white">{formatInr(shieldMetrics.spendablePool)}</strong> (Unpaid EMIs/Bills{" "}
                    {formatInr(shieldMetrics.unpaidTotal)} · Savings {formatInr(savingsLock)})
                  </p>

                  {/* Animated allocation bar */}
                  <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      animate={{ width: `${Math.min(100, (savingsLock / Math.max(1, budget)) * 100)}%` }}
                      className="bg-emerald-400"
                      title="Savings"
                    />
                    <motion.div
                      animate={{
                        width: `${Math.min(100, (shieldMetrics.unpaidTotal / Math.max(1, budget)) * 100)}%`
                      }}
                      className="bg-amber-400"
                      title="Locked EMIs & Bills"
                    />
                    <motion.div
                      animate={{
                        width: `${Math.min(100, (shieldMetrics.spendablePool / Math.max(1, budget)) * 100)}%`
                      }}
                      className="bg-indigo-400"
                      title="Free Safe Spend Pool"
                    />
                  </div>
                  <div className="mt-2 flex flex-wrap gap-4 text-[11px] text-slate-300">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" /> Savings
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-amber-400" /> Locked Unpaid EMIs
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-indigo-400" /> Free Daily Spend
                    </span>
                  </div>
                </div>

                {/* Live Bounce Shield Alerts */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div
                    className={cn(
                      "rounded-2xl border p-4 transition-colors",
                      shieldMetrics.salaryWeekWarning
                        ? "border-amber-300 bg-amber-50 dark:border-amber-500/40 dark:bg-amber-950/30"
                        : "border-emerald-200 bg-emerald-50/70 dark:border-emerald-500/25 dark:bg-emerald-950/20"
                    )}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                      <AlertTriangle
                        className={cn(
                          "h-4 w-4",
                          shieldMetrics.salaryWeekWarning ? "text-amber-700 dark:text-amber-300" : "text-emerald-700 dark:text-emerald-300"
                        )}
                      />
                      <span>Salary-Week (1st–10th)</span>
                    </div>
                    <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                      {shieldMetrics.salaryWeekPct}% EMIs fall 1st–10th
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      {shieldMetrics.salaryWeekWarning
                        ? "Warning active: ≥60% heavy debit cluster detected early in month."
                        : "Healthy spread or 1st–10th EMIs already marked Paid."}
                    </p>
                  </div>

                  <div
                    className={cn(
                      "rounded-2xl border p-4 transition-colors",
                      shieldMetrics.lowBalanceAlert
                        ? "border-rose-300 bg-rose-50 dark:border-rose-500/40 dark:bg-rose-950/35"
                        : "border-emerald-200 bg-emerald-50/70 dark:border-emerald-500/25 dark:bg-emerald-950/20"
                    )}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                      <ShieldAlert
                        className={cn(
                          "h-4 w-4",
                          shieldMetrics.lowBalanceAlert ? "text-rose-600" : "text-emerald-600"
                        )}
                      />
                      <span>72h Low-Balance Check</span>
                    </div>
                    <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                      {shieldMetrics.lowBalanceAlert
                        ? `Short by ${formatInr(shieldMetrics.lowBalanceShortfall)}`
                        : "Upcoming EMIs Covered ✓"}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      {shieldMetrics.lowBalanceAlert
                        ? `Balance ${formatInr(bankBalance)} < upcoming ${formatInr(shieldMetrics.unpaidTotal)}. Top up before debit!`
                        : `Bank SMS balance ${formatInr(bankBalance)} covers unpaid commitments.`}
                    </p>
                  </div>
                </div>

                {/* Animated Reminder Timeline */}
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-slate-800/40">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                      <CalendarClock className="h-3.5 w-3.5 text-indigo-700 dark:text-indigo-300" />
                      On-Time Reminder Cadence (Click to preview)
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {[
                      { label: "3 Days Before", sub: "1st gentle alert" },
                      { label: "1 Day Before", sub: "Balance check push" },
                      { label: "Due Date", sub: "1-Tap GPay alert" },
                      { label: "8:00 AM Brief", sub: `Safe: ${formatInr(shieldMetrics.safePerDay)}` }
                    ].map((st, idx) => (
                      <button
                        key={st.label}
                        type="button"
                        onClick={() => setReminderStep(idx as 0 | 1 | 2 | 3)}
                        className={cn(
                          "rounded-xl border p-2 text-left text-xs transition-all",
                          reminderStep === idx
                            ? "border-indigo-500 bg-white shadow-sm dark:bg-slate-800"
                            : "border-transparent bg-white/60 opacity-75 hover:opacity-100 dark:bg-slate-900/40"
                        )}
                      >
                        <div className="font-bold text-slate-900 dark:text-white">{st.label}</div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">{st.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {tab === "emi" && (
            <motion.div
              key="emi"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-6 grid gap-6 lg:grid-cols-12"
            >
              <div className="space-y-4 lg:col-span-6">
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Buying a new phone, bike, or taking a personal loan? Test the EMI first against your active Autopilot
                  shield before committing.
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "Phone EMI ₹3,500", amt: 3500 },
                    { label: "Two-Wheeler EMI ₹4,800", amt: 4800 },
                    { label: "Car / Home Upgrade ₹14,000", amt: 14000 }
                  ].map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => {
                        setNewEmiLabel(p.label.split(" ₹")[0]);
                        setNewEmiAmount(p.amt);
                      }}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-indigo-400 hover:text-indigo-700 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <label className="block rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-slate-800/50">
                  <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
                    <span>{newEmiLabel} (Monthly EMI)</span>
                    <span className="text-indigo-600 dark:text-indigo-300">{formatInr(newEmiAmount)} / mo</span>
                  </div>
                  <input
                    type="range"
                    min={1000}
                    max={35000}
                    step={500}
                    value={newEmiAmount}
                    onChange={(e) => setNewEmiAmount(Number(e.target.value))}
                    className="mt-3 w-full accent-indigo-600"
                  />
                </label>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-indigo-50 via-white to-slate-50 p-6 dark:border-white/10 dark:from-slate-800 dark:via-slate-900 dark:to-slate-900">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      New EMI Affordability Verdict
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-3 py-1 text-xs font-extrabold",
                        emiImpact.verdict === "Safe"
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                          : emiImpact.verdict === "Tight"
                          ? "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300"
                          : "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300"
                      )}
                    >
                      {emiImpact.verdict}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200/80 dark:bg-slate-800/70 dark:ring-white/10">
                      <p className="text-xs text-slate-500">Current Safe Today</p>
                      <p className="mt-1 font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                        {formatInr(shieldMetrics.safePerDay)}/d
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white p-4 ring-1 ring-indigo-200 dark:bg-slate-800/70 dark:ring-indigo-500/30">
                      <p className="text-xs text-indigo-600 dark:text-indigo-300">After Adding {newEmiLabel}</p>
                      <p className="mt-1 font-display text-2xl font-extrabold text-indigo-700 dark:text-indigo-300">
                        {formatInr(emiImpact.newSafe)}/d
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <TrendingDown className="h-4 w-4 text-rose-500" />
                    Reduces daily Safe to Spend limit by{" "}
                    <strong className="text-slate-900 dark:text-white">
                      {formatInr(emiImpact.dailyDrop)}/day ({emiImpact.dropPct}%)
                    </strong>
                    .
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {tab === "killer" && (
            <motion.div
              key="killer"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-6 grid gap-6 lg:grid-cols-12"
            >
              <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-6">
                <label className="block rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-white/10 dark:bg-slate-800/50">
                  <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <span>Active Loan Principal</span>
                    <span className="font-bold text-slate-900 dark:text-white">{formatInr(loanPrincipal)}</span>
                  </div>
                  <input
                    type="range"
                    min={50000}
                    max={2500000}
                    step={25000}
                    value={loanPrincipal}
                    onChange={(e) => setLoanPrincipal(Number(e.target.value))}
                    className="mt-2.5 w-full accent-indigo-600"
                  />
                </label>

                <label className="block rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-white/10 dark:bg-slate-800/50">
                  <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <span>Interest Rate (% p.a.)</span>
                    <span className="font-bold text-slate-900 dark:text-white">{loanRate}%</span>
                  </div>
                  <input
                    type="range"
                    min={6}
                    max={18}
                    step={0.5}
                    value={loanRate}
                    onChange={(e) => setLoanRate(Number(e.target.value))}
                    className="mt-2.5 w-full accent-indigo-600"
                  />
                </label>

                <label className="block rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-white/10 dark:bg-slate-800/50">
                  <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <span>Remaining Tenure</span>
                    <span className="font-bold text-slate-900 dark:text-white">{loanMonths} mo</span>
                  </div>
                  <input
                    type="range"
                    min={12}
                    max={240}
                    step={6}
                    value={loanMonths}
                    onChange={(e) => setLoanMonths(Number(e.target.value))}
                    className="mt-2.5 w-full accent-indigo-600"
                  />
                </label>

                <label className="block rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-3.5 dark:border-emerald-500/25 dark:bg-emerald-950/20">
                  <div className="flex justify-between text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    <span>Extra Monthly (+₹)</span>
                    <span className="font-bold">+{formatInr(extraMonthly)}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={15000}
                    step={500}
                    value={extraMonthly}
                    onChange={(e) => setExtraMonthly(Number(e.target.value))}
                    className="mt-2.5 w-full accent-emerald-600"
                  />
                </label>

                <label className="block rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-3.5 sm:col-span-2 dark:border-emerald-500/25 dark:bg-emerald-950/20">
                  <div className="flex justify-between text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    <span>Yearly Bonus / Lump-Sum Prepayment</span>
                    <span className="font-bold">+{formatInr(lumpSumBonus)} / yr</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100000}
                    step={5000}
                    value={lumpSumBonus}
                    onChange={(e) => setLumpSumBonus(Number(e.target.value))}
                    className="mt-2.5 w-full accent-emerald-600"
                  />
                </label>
              </div>

              <div className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 p-6 text-white shadow-xl lg:col-span-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
                    <Flame className="h-3.5 w-3.5" />
                    Loan Killer Live Result
                  </span>
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-slate-300">Total Interest Saved</p>
                      <p className="mt-1 font-display text-3xl font-extrabold text-emerald-300">
                        {formatInr(killer.interestSaved)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-300">Closed Early By</p>
                      <p className="mt-1 font-display text-3xl font-extrabold text-white">
                        {killer.monthsSaved} months
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-slate-300">
                    Regular EMI: <strong className="text-white">{formatInr(killer.baseEmi)}/mo</strong> ({killer.baseMonths}{" "}
                    mo →{" "}
                    <strong className="text-emerald-300">{killer.killerMonths} mo</strong> with prepayments)
                  </p>
                </div>

                <div className="mt-5 space-y-2.5 text-xs">
                  <div>
                    <div className="mb-1 flex justify-between text-slate-300">
                      <span>Standard Interest ({killer.baseMonths} mo)</span>
                      <span>{formatInr(killer.baseInterest)}</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-white/10">
                      <div className="h-full w-full rounded-full bg-rose-400/80" />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-emerald-300 font-semibold">
                      <span>Loan Killer Interest ({killer.killerMonths} mo)</span>
                      <span>{formatInr(killer.killerInterest)}</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        animate={{
                          width: `${Math.min(
                            100,
                            Math.round((killer.killerInterest / Math.max(1, killer.baseInterest)) * 100)
                          )}%`
                        }}
                        className="h-full rounded-full bg-emerald-400"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Localized 5-Pillar Structured Walkthrough */}
      <div className="glass p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
          {copy.pillarsTitle}
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {copy.pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 dark:border-white/10 dark:bg-slate-900/60"
            >
              <h3 className="font-display text-base font-bold text-indigo-700 dark:text-indigo-300">
                {pillar.title}
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {pillar.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

const ROLE_MODULES: Record<
  "grandparent" | "caregiver" | "parent" | "student",
  { label: string; badge: string; modules: string[]; note: string }
> = {
  grandparent: {
    label: "Papa / Grandparent (55+)",
    badge: "Senior Mode Active",
    modules: ["Medicine Tracking", "Medication Stock", "Emergency SOS", "I'm OK Check-in", "Doctor Visits", "Medical ID"],
    note: "Shows only 6 large-touch essentials and hides complex expense or shift clutter."
  },
  caregiver: {
    label: "Adult Child / NRI Abroad",
    badge: "Scoped Caregiver",
    modules: ["Missed Dose Alerts", "Health Sync (Consent)", "Insurance Quick Card", "Safety Net Funds", "INR/USD View", "Trip Readiness"],
    note: "Synced live from Surat to New Jersey or Dubai with no manual refreshing needed."
  },
  parent: {
    label: "Working Parent (Home Lead)",
    badge: "Household Lead",
    modules: ["Autopilot & Bills", "Family Money Khata", "Home AMC & RC/PUC", "Subscriptions", "Kids Study", "Life Score"],
    note: "Tracks household cash, EMIs, and vehicles without mixing obligations with spend."
  },
  student: {
    label: "Young Adult / Student",
    badge: "Independent Card",
    modules: ["Work & Shifts", "Study Planner", "Daily Routine", "Category Budgets", "Safe Places", "Digital Keys"],
    note: "Builds independent habits while staying one tap connected in family emergencies."
  }
};

export function FamilyHubMotionDemo() {
  const [role, setRole] = useState<keyof typeof ROLE_MODULES>("grandparent");
  const [syncedPulse, setSyncedPulse] = useState(false);
  const current = ROLE_MODULES[role];

  return (
    <div className="glass p-5 sm:p-7">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
            Interactive Member Card Simulator
          </span>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
            Tap a family role to see how Family Hub adapts its 22 modules
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setSyncedPulse((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/30 dark:text-emerald-300"
        >
          <RefreshCw className={cn("h-3.5 w-3.5", syncedPulse && "animate-spin")} />
          {syncedPulse ? "Real-time sync broadcast ✓" : "Simulate family sync"}
        </button>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {(Object.keys(ROLE_MODULES) as (keyof typeof ROLE_MODULES)[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setRole(k)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all",
              role === k
                ? "bg-indigo-600 text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-300 dark:border-white/10 dark:bg-slate-800 dark:text-slate-300"
            )}
          >
            <Users className="h-3.5 w-3.5" />
            {ROLE_MODULES[k].label}
          </button>
        ))}
      </div>

      <motion.div
        key={role}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="mt-5 rounded-3xl border border-indigo-200/80 bg-white p-5 shadow-sm dark:border-indigo-500/20 dark:bg-slate-900/70"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-display text-lg font-bold text-slate-900 dark:text-white">{current.label}</div>
          <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
            {current.badge}
          </span>
        </div>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
          {current.modules.map((mod, idx) => (
            <motion.div
              key={mod}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.04 }}
              className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-800 dark:border-white/10 dark:bg-slate-800/70 dark:text-slate-200"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
              {mod}
            </motion.div>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">{current.note}</p>
      </motion.div>
    </div>
  );
}

export function MedicineEscalationMotionDemo() {
  const [state, setState] = useState<"due" | "taken" | "missed">("due");
  const [pillsLeft, setPillsLeft] = useState(5);

  const markTaken = () => {
    setState("taken");
    setPillsLeft((p) => Math.max(1, p - 1));
  };

  return (
    <div className="glass p-5 sm:p-7">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
            30-Minute Caregiver Escalation Simulator
          </span>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
            Test Papa&apos;s 8:00 AM Amlodipine 5mg dose flow
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={markTaken}
            className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
          >
            Tap &quot;Taken&quot; on Papa&apos;s Phone
          </button>
          <button
            type="button"
            onClick={() => setState("missed")}
            className="rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-700"
          >
            Simulate 30-Min Miss
          </button>
          <button
            type="button"
            onClick={() => {
              setState("due");
              setPillsLeft(5);
            }}
            className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 dark:border-white/10 dark:text-slate-300"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900/70">
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-300">
            <Pill className="h-4 w-4" />
            Papa&apos;s Senior Mode Card
          </div>
          <p className="mt-2 text-base font-bold text-slate-900 dark:text-white">Amlodipine 5mg · 8:00 AM</p>
          <p className="mt-1 text-xs text-slate-500">
            Status:{" "}
            <strong
              className={
                state === "taken" ? "text-emerald-600" : state === "missed" ? "text-rose-600" : "text-amber-600"
              }
            >
              {state === "taken"
                ? "Marked Taken ✓ (Synced)"
                : state === "missed"
                ? "Missed (30 min elapsed!)"
                : "Reminder ringing cleanly"}
            </strong>
          </p>
        </div>

        <motion.div
          animate={{ scale: state === "missed" ? [1, 1.02, 1] : 1 }}
          className={cn(
            "rounded-2xl border p-4 transition-colors",
            state === "taken"
              ? "border-emerald-200 bg-emerald-50 dark:border-emerald-500/30 dark:bg-emerald-950/30"
              : state === "missed"
              ? "border-rose-300 bg-rose-50 dark:border-rose-500/40 dark:bg-rose-950/30"
              : "border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-slate-800/50"
          )}
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            <BellRing className="h-4 w-4" />
            Son &amp; Daughter Phones
          </div>
          <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
            {state === "taken"
              ? "Papa took morning BP tablet ✓"
              : state === "missed"
              ? "URGENT: Papa missed 8:00 AM dose!"
              : "Waiting up to 30 minutes..."}
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            {state === "taken"
              ? "No WhatsApp calls needed; both siblings updated live."
              : state === "missed"
              ? "Instant push sent to every authorized caregiver."
              : "Caregivers aren't disturbed unless 30 minutes pass."}
          </p>
        </motion.div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900/70">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
            <span>Medication Stock</span>
            <span className={pillsLeft <= 4 ? "text-rose-600" : "text-indigo-600"}>{pillsLeft} pills left</span>
          </div>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className={cn("h-full rounded-full transition-all", pillsLeft <= 4 ? "bg-rose-500" : "bg-indigo-500")}
              style={{ width: `${(pillsLeft / 10) * 100}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
            {pillsLeft <= 4
              ? "Low refill alert! 1-tap reorder: Apollo · 1mg · PharmEasy · Netmeds"
              : "Tap Taken above to watch stock decrement & refill alert trigger."}
          </p>
        </div>
      </div>
    </div>
  );
}

export function FamilyMoneyMotionDemo() {
  const [currency, setCurrency] = useState<"INR" | "USD" | "AED" | "GBP">("INR");
  const [decisions, setDecisions] = useState<Record<string, "family" | "transfer" | "personal" | null>>({
    e1: null,
    e2: null
  });

  const rates = { INR: 1, USD: 0.0118, AED: 0.0434, GBP: 0.0093 };
  const sym = { INR: "₹", USD: "$", AED: "AED ", GBP: "£" }[currency];
  const conv = (inr: number) => `${sym}${Math.round(inr * rates[currency]).toLocaleString("en-IN")}`;

  return (
    <div className="glass p-5 sm:p-7">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-300">
            Needs Your OK Auto-Capture Queue + NRI Display
          </span>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
            Approve UPI alerts &amp; test intra-family transfer separation
          </h2>
        </div>
        <div className="inline-flex gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-white/10 dark:bg-slate-800">
          {(["INR", "USD", "AED", "GBP"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCurrency(c)}
              className={cn(
                "rounded-lg px-2.5 py-1 text-xs font-bold",
                currency === c ? "bg-indigo-600 text-white" : "text-slate-600 dark:text-slate-300"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900/70">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-300">GPay UPI Structured Alert</span>
            <span className="text-sm font-extrabold text-slate-900 dark:text-white">{conv(850)}</span>
          </div>
          <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
            Apollo Pharmacy · Dad Card
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">Raw notification text stays on-device; never uploaded.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {(["family", "personal"] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDecisions((p) => ({ ...p, e1: d }))}
                className={cn(
                  "rounded-lg px-3 py-1 text-xs font-bold capitalize",
                  decisions.e1 === d
                    ? "bg-emerald-600 text-white"
                    : "border border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300"
                )}
              >
                {d === "family" ? "Confirm: Family Expense" : "Keep Personal"}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900/70">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-300">Intra-Family Transfer Detected</span>
            <span className="text-sm font-extrabold text-slate-900 dark:text-white">{conv(5000)}</span>
          </div>
          <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
            Son → Papa Transfer
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">
            {decisions.e2 === "transfer"
              ? "Marked as Transfer ✓ Monthly household spending stays accurate."
              : "Recognized automatically so transferring allowance isn't counted as an expense."}
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => setDecisions((p) => ({ ...p, e2: "transfer" }))}
              className={cn(
                "rounded-lg px-3 py-1 text-xs font-bold",
                decisions.e2 === "transfer"
                  ? "bg-emerald-600 text-white"
                  : "bg-indigo-600 text-white hover:bg-indigo-700"
              )}
            >
              {decisions.e2 === "transfer" ? "Saved as Family Transfer ✓" : "Confirm Internal Transfer"}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 dark:border-amber-500/25 dark:bg-amber-950/25">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-900 dark:text-amber-200">
          <Wallet className="h-4 w-4 text-amber-600" />
          Money Leak Radar found 2 duplicate OTT autopays (~{conv(3600)}/yr recoverable · Never cancels without you)
        </div>
      </div>
    </div>
  );
}

const WISEAI_SAMPLES = [
  {
    q: "Papa ko kal subah 8 baje BP ki dawai leni hai",
    tag: "Hindi Voice → Whisper",
    action: "Medicine Reminder Prefilled",
    reply: "Created preview for Papa · Amlodipine 5mg · Tomorrow 8:00 AM · Caregivers notified if missed 30 min.",
    cta: "Open Papa's Medicine Card"
  },
  {
    q: "Who spent the most this month & are EMIs covered?",
    tag: "English → WiseAI + Autopilot",
    action: "Scoped Ledger Summary",
    reply: "Household spend ₹15,200 (groceries + pharmacy). Rent & EMI locks are covered; Safe to Spend Today is ₹1,000.",
    cta: "Open Family Money & Autopilot"
  },
  {
    q: "Mummy ni next doctor visit kyare chhe?",
    tag: "Gujarati Voice → WiseAI",
    action: "Appointment Lookup",
    reply: "Mummy's Cardiologist visit is scheduled Friday 10:30 AM at Sterling Care with pre-visit reminder 1 day before.",
    cta: "View Doctor Appointments"
  }
];

export function WiseAIMotionDemo() {
  const [selected, setSelected] = useState(0);
  const current = WISEAI_SAMPLES[selected];

  return (
    <div className="glass p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-300">
            Live Bilingual Voice &amp; WiseAI Prompt Simulator
          </span>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
            Switch between Hindi, English &amp; Gujarati voice prompts
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/30 dark:text-emerald-300">
          <Lock className="h-3.5 w-3.5" />
          0 Document Photos Sent to AI
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {WISEAI_SAMPLES.map((s, idx) => (
          <button
            key={s.q}
            type="button"
            onClick={() => setSelected(idx)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all",
              selected === idx
                ? "bg-indigo-600 text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-300 dark:border-white/10 dark:bg-slate-800 dark:text-slate-300"
            )}
          >
            <Mic className="h-3.5 w-3.5" />
            {s.tag}
          </button>
        ))}
      </div>

      <motion.div
        key={selected}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-5 rounded-3xl bg-slate-900 p-5 text-white shadow-xl"
      >
        <div className="flex justify-end">
          <div className="max-w-lg rounded-2xl rounded-tr-sm bg-indigo-600 px-4 py-2.5 text-sm font-medium">
            &quot;{current.q}&quot;
          </div>
        </div>
        <div className="mt-4 flex gap-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-violet-500/30 text-violet-200">
            <Bot className="h-4 w-4" />
          </span>
          <div className="rounded-2xl rounded-tl-sm border border-white/10 bg-white/5 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">{current.action}</p>
            <p className="mt-1 text-sm text-slate-100 leading-relaxed">{current.reply}</p>
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-bold text-indigo-200">
              <Sparkles className="h-3.5 w-3.5" />
              Deep-Link Action: {current.cta} →
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function FamilySafetyMotionDemo() {
  const [battery, setBattery] = useState(22);
  const [mode, setMode] = useState<"walk" | "drive">("walk");
  const [paused, setPaused] = useState(false);

  const batteryLevel =
    battery <= 10 ? "Critical (≤10%)" : battery <= 15 ? "Low Alert (≤15%)" : battery <= 25 ? "Warning (≤25%)" : "Healthy";

  return (
    <div className="glass p-5 sm:p-7">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-300">
            Family Pulse, Battery Tiers &amp; Free Safety Simulator
          </span>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
            Always owner-consented · Crash &amp; SOS stay free forever
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className={cn(
            "rounded-full px-4 py-1.5 text-xs font-bold transition-colors",
            paused
              ? "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300"
              : "bg-emerald-600 text-white"
          )}
        >
          {paused ? "Sharing Paused by Owner (1-Tap)" : "Live Sharing Active · Tap to Pause"}
        </button>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900/70">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-1.5">
              <Navigation className="h-4 w-4 text-sky-500" />
              Vehicle Pin State
            </span>
            <div className="flex gap-1">
              {(["walk", "drive"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={cn(
                    "rounded px-2 py-0.5 text-[11px] font-bold capitalize",
                    mode === m ? "bg-sky-600 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  )}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
          <p className="mt-2.5 text-sm font-bold text-slate-900 dark:text-white">
            {paused ? "Location hidden by Papa" : mode === "walk" ? "Walking · Near Home Safe Place" : "Driving · ETA 14 min to Home"}
          </p>
          <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
            <MapPin className="h-3.5 w-3.5 text-emerald-500" />
            {paused ? "Zero background location visible." : "Pin glides smoothly at GPS speed."}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900/70">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-1.5">
              <BatteryLow className="h-4 w-4 text-amber-500" />
              Battery Threshold Monitor
            </span>
            <span className={battery <= 15 ? "text-rose-600" : battery <= 25 ? "text-amber-600" : "text-emerald-600"}>
              {battery}%
            </span>
          </div>
          <input
            type="range"
            min={5}
            max={90}
            value={battery}
            onChange={(e) => setBattery(Number(e.target.value))}
            className="mt-3 w-full accent-indigo-600"
          />
          <p className="mt-2 text-xs font-semibold text-slate-700 dark:text-slate-300">{batteryLevel}</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-500/25 dark:bg-emerald-950/25">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-300">
            <HeartPulse className="h-4 w-4" />
            Apple Health &amp; Watch Sync
          </div>
          <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">BP 120/80 · HR 72 bpm</p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Synced from Health Connect / Apple Health · Sharing requires separate caregiver permission.
          </p>
        </div>
      </div>
    </div>
  );
}

const VAULT_MEMBERS = [
  {
    id: "papa",
    name: "Papa (64)",
    policy: "Star Senior Citizen Red Carpet · ₹10L Individual",
    policyNo: "SC-9048-112",
    helpline: "1800-102-4477",
    expiryDays: 28,
    status: "Renew in 28d (30d Nudge Active)",
    vehicle: "GJ-05-KP-4412 Honda City · PUC ends in 19d",
    digiLockerDocs: ["Aadhaar Card", "PAN Card", "Senior Medical ID", "Honda City RC + PUC"]
  },
  {
    id: "mummy",
    name: "Mummy (59)",
    policy: "Family Floater Protect · ₹15L Shared Cover",
    policyNo: "FF-3381-770",
    helpline: "1800-209-5858",
    expiryDays: 142,
    status: "Covered & Active",
    vehicle: "TVS Jupiter SCV · Motor Policy Active",
    digiLockerDocs: ["Aadhaar Card", "PAN Card", "Passport (2031)", "Thyroid Prescription Vault"]
  },
  {
    id: "arjun",
    name: "Arjun & Kavya",
    policy: "No Critical Illness Add-On Detected",
    policyNo: "GAP-ALERT",
    helpline: "Add Cover Reminder",
    expiryDays: 7,
    status: "Coverage Gap Flagged · 7d Window",
    vehicle: "Home Water Purifier + Split AC AMC Due",
    digiLockerDocs: ["Passport + US Visa", "DigiLocker Driving License", "Wi-Fi & Society Gate Key"]
  }
] as const;

export function InsuranceVaultMotionDemo() {
  const [selected, setSelected] = useState<string>("papa");
  const [showQuickCard, setShowQuickCard] = useState(true);
  const [keyRevealed, setKeyRevealed] = useState(false);

  const member = VAULT_MEMBERS.find((m) => m.id === selected) ?? VAULT_MEMBERS[0];

  return (
    <div className="glass overflow-hidden p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-300">
            Interactive Coverage Gap &amp; Insurance Vault Preview
          </span>
          <h3 className="mt-1 font-display text-lg font-bold text-slate-950 dark:text-white">
            Click a member to inspect Coverage Status, DigiLocker IDs &amp; Emergency Quick Card
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setShowQuickCard((v) => !v)}
          className={cn(
            "rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
            showQuickCard
              ? "bg-emerald-600 text-white"
              : "border border-slate-300 bg-white text-slate-700 dark:border-white/15 dark:bg-slate-800 dark:text-slate-200"
          )}
        >
          {showQuickCard ? "Hospital Quick Card: READY" : "Show Hospital Quick Card"}
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {VAULT_MEMBERS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setSelected(m.id)}
            className={cn(
              "rounded-xl border px-3.5 py-2 text-xs font-bold transition-all",
              selected === m.id
                ? "border-indigo-500 bg-indigo-600 text-white shadow-md"
                : "border-slate-200 bg-white/80 text-slate-700 hover:border-indigo-300 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200"
            )}
          >
            {m.name}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={member.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="mt-5 grid gap-4 md:grid-cols-2"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900/70">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                <FileText className="h-4 w-4 text-indigo-500" />
                Coverage At A Glance
              </span>
              <span
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-[11px] font-bold",
                  member.expiryDays <= 30
                    ? "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300"
                    : "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300"
                )}
              >
                {member.status}
              </span>
            </div>
            <p className="mt-2.5 text-sm font-bold text-slate-950 dark:text-white">{member.policy}</p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
              <Car className="h-3.5 w-3.5 text-amber-500" />
              {member.vehicle}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {member.digiLockerDocs.map((doc) => (
                <span
                  key={doc}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:border-white/10 dark:bg-slate-800 dark:text-slate-300"
                >
                  {doc}
                </span>
              ))}
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
              <Lock className="h-3.5 w-3.5" />
              Encrypted AWS S3 · Vault IDs never exposed to WiseAI prompts
            </p>
          </div>

          <div className="space-y-3">
            {showQuickCard && (
              <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-500/25 dark:bg-indigo-950/30">
                <div className="flex items-center justify-between text-xs font-bold text-indigo-800 dark:text-indigo-200">
                  <span>Offline Hospital Insurance Quick Card</span>
                  <span className="font-mono">{member.policyNo}</span>
                </div>
                <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-200">
                  TPA Helpline: <strong>{member.helpline}</strong> · Blood Group O+ · Allergies listed on Medical ID
                </p>
              </div>
            )}

            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900/70">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <Key className="h-4 w-4 text-indigo-500" />
                  Digital Keys Vault (Wi-Fi &amp; Gate Code)
                </span>
                <button
                  type="button"
                  onClick={() => setKeyRevealed((k) => !k)}
                  className="text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-300"
                >
                  {keyRevealed ? "Hide" : "Reveal via Biometric"}
                </button>
              </div>
              <p className="mt-2 font-mono text-xs text-slate-700 dark:text-slate-300">
                {keyRevealed ? "Home JioFiber: WiseFamily@2026 · Society Gate: #4829" : "Locked (Fingerprint / Face ID required)"}
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const SOUND_MODULES = [
  { id: "medicine", name: "Medicine Pill Alarm", sound: "Chime + Voice Prompt (7 Languages)" },
  { id: "sos", name: "Emergency Crash SOS", sound: "High-Priority Persistent Siren" },
  { id: "bill", name: "Autopilot 3d / Due Alert", sound: "Crisp Brass Notification Tone" },
  { id: "travel", name: "Flight / IRCTC Countdown", sound: "Airport Chime Alert" }
] as const;

export function LifeScoreAutomationMotionDemo() {
  const [medScore, setMedScore] = useState(92);
  const [billScore, setBillScore] = useState(96);
  const [routineScore, setRoutineScore] = useState(84);
  const [activeSound, setActiveSound] = useState<string>("medicine");

  const lifeScore = useMemo(() => {
    return Math.round(medScore * 0.4 + billScore * 0.35 + routineScore * 0.25);
  }, [medScore, billScore, routineScore]);

  const soundItem = SOUND_MODULES.find((s) => s.id === activeSound) ?? SOUND_MODULES[0];

  return (
    <div className="glass overflow-hidden p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
            Interactive 0–100 Life Score &amp; Automation Simulator
          </span>
          <h3 className="mt-1 font-display text-lg font-bold text-slate-950 dark:text-white">
            Adjust adherence sliders to watch Home &amp; Reports Life Score sync live
          </h3>
        </div>
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-center dark:border-indigo-500/30 dark:bg-indigo-950/40">
          <div className="text-[11px] font-bold uppercase text-indigo-700 dark:text-indigo-300">Unified Life Score</div>
          <div className="font-display text-2xl font-extrabold text-indigo-700 dark:text-indigo-200">{lifeScore}/100</div>
        </div>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900/70">
          <div>
            <div className="flex justify-between text-xs font-bold">
              <span>Medicine Compliance (40%)</span>
              <span className="text-emerald-700 dark:text-emerald-300">{medScore}%</span>
            </div>
            <input type="range" aria-label="Medicine compliance percentage" min={30} max={100} value={medScore} onChange={(e) => setMedScore(Number(e.target.value))} className="mt-1.5 w-full accent-indigo-600" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-bold">
              <span>On-Time Bills &amp; Autopilot (35%)</span>
              <span className="text-indigo-700 dark:text-indigo-300">{billScore}%</span>
            </div>
            <input type="range" aria-label="On-time bills and Autopilot percentage" min={40} max={100} value={billScore} onChange={(e) => setBillScore(Number(e.target.value))} className="mt-1.5 w-full accent-indigo-600" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-bold">
              <span>Health Vitals &amp; Routines (25%)</span>
              <span className="text-amber-800 dark:text-amber-300">{routineScore}%</span>
            </div>
            <input type="range" aria-label="Health vitals and routines percentage" min={30} max={100} value={routineScore} onChange={(e) => setRoutineScore(Number(e.target.value))} className="mt-1.5 w-full accent-indigo-600" />
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <motion.div
              animate={{ width: `${lifeScore}%` }}
              transition={{ type: "spring", stiffness: 200, damping: 24 }}
              className={cn(
                "h-full rounded-full",
                lifeScore >= 85 ? "bg-emerald-500" : lifeScore >= 65 ? "bg-indigo-500" : "bg-rose-500"
              )}
            />
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900/70">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Volume2 className="h-4 w-4 text-indigo-500" />
            25-Sound Feature Kit (Pick Category)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SOUND_MODULES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSound(s.id)}
                className={cn(
                  "rounded-lg px-2.5 py-1 text-xs font-bold transition-colors",
                  activeSound === s.id
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                )}
              >
                {s.name}
              </button>
            ))}
          </div>
          <p className="rounded-xl border border-indigo-200/80 bg-indigo-50/70 p-3 text-xs font-medium text-indigo-900 dark:border-indigo-500/25 dark:bg-indigo-950/30 dark:text-indigo-200">
            Active sound profile: <strong>{soundItem.sound}</strong> (Quiet hours supported; PDF &amp; Work Shift CSV ready).
          </p>
        </div>
      </div>
    </div>
  );
}

const TRIP_MODES = {
  flight: {
    label: "IndiGo 6E-214 (BOM → DEL)",
    badge: "Gate 42 · Terminal 2 · On Time",
    countdown: "03h 18m to Boarding",
    subline: "Web Check-in Ready · Apple Wallet Pass Synced",
    items: ["Passports & DigiLocker IDs", "Papa's 7-day BP & Sugar strips", "Travel Insurance Quick Card"]
  },
  train: {
    label: "IRCTC 12951 Mumbai Rajdhani",
    badge: "Platform 3 · Coach B4 · On Schedule",
    countdown: "05h 42m to Departure",
    subline: "PNR Verified via Auto-Fetch · Live Delay Alerts ON",
    items: ["E-Ticket + Seniors Lower Berth Check", "Insulin Cooler & Night Meds", "Station Pickup ETA Share"]
  },
  road: {
    label: "Highway Drive (Surat → Udaipur)",
    badge: "Vehicle RC + PUC Valid · FASTag Ready",
    countdown: "Depart Tomorrow 6:30 AM",
    subline: "Crash Auto-SOS & 25%/15%/10% Battery Alerts Active Free",
    items: ["RC + Motor Policy in Vault", "Spare Meds + Medical Quick Card", "Safe Places Geofence On"]
  }
} as const;

export function FamilyTripsMotionDemo() {
  const [mode, setMode] = useState<"flight" | "train" | "road">("flight");
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const trip = TRIP_MODES[mode];
  const toggleItem = (item: string) => setChecked((prev) => ({ ...prev, [item]: !prev[item] }));
  const readyCount = trip.items.filter((i) => checked[i]).length;

  return (
    <div className="glass overflow-hidden p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-300">
            Interactive Live Countdown &amp; Trip Readiness Preview
          </span>
          <h3 className="mt-1 font-display text-lg font-bold text-slate-950 dark:text-white">
            Switch Flight, IRCTC Train &amp; Road Trip to preview Live Countdown Cards
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setMode("flight")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold",
              mode === "flight" ? "bg-indigo-600 text-white" : "border border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200"
            )}
          >
            <Plane className="h-3.5 w-3.5" /> Flight
          </button>
          <button
            type="button"
            onClick={() => setMode("train")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold",
              mode === "train" ? "bg-indigo-600 text-white" : "border border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200"
            )}
          >
            <Train className="h-3.5 w-3.5" /> IRCTC Train
          </button>
          <button
            type="button"
            onClick={() => setMode("road")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold",
              mode === "road" ? "bg-indigo-600 text-white" : "border border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200"
            )}
          >
            <Car className="h-3.5 w-3.5" /> Highway Drive
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-600 to-violet-700 p-5 text-white shadow-md">
          <div className="flex items-center justify-between text-xs font-semibold text-indigo-100">
            <span>LOCK SCREEN COUNTDOWN CARD</span>
            <Clock className="h-4 w-4" />
          </div>
          <p className="mt-2 font-display text-xl font-extrabold">{trip.label}</p>
          <p className="mt-1 text-2xl font-black tracking-tight text-amber-300">{trip.countdown}</p>
          <p className="mt-2 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold">{trip.badge}</p>
          <p className="mt-2 text-xs text-indigo-100">{trip.subline}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900/70">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
            <span>Per-Traveler Trip Readiness ({readyCount}/{trip.items.length})</span>
            <span className="text-emerald-600">Synced to Family Hub</span>
          </div>
          <div className="mt-3 space-y-2">
            {trip.items.map((item) => {
              const done = Boolean(checked[item]);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleItem(item)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-colors",
                    done
                      ? "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-950/30 dark:text-emerald-200"
                      : "border-slate-200 bg-slate-50 text-slate-800 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200"
                  )}
                >
                  <span>{item}</span>
                  <CheckCircle2 className={cn("h-4 w-4", done ? "text-emerald-600" : "text-slate-300")} />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

const NRI_CITIES = {
  usa: { label: "New Jersey (EST)", time: "9:30 PM Prev Day", fxRate: 84.5, symbol: "$", code: "USD" },
  uae: { label: "Dubai (GST)", time: "6:30 AM GST", fxRate: 23.0, symbol: "AED ", code: "AED" },
  uk: { label: "London (GMT)", time: "2:30 AM GMT", fxRate: 107.0, symbol: "£", code: "GBP" },
  sg: { label: "Singapore (SGT)", time: "10:30 AM SGT", fxRate: 63.0, symbol: "S$", code: "SGD" }
} as const;

export function NriParentsCareMotionDemo() {
  const [city, setCity] = useState<keyof typeof NRI_CITIES>("usa");
  const [okConfirmed, setOkConfirmed] = useState(true);

  const info = NRI_CITIES[city];
  const medicalReserveInr = 50000;
  const converted = (medicalReserveInr / info.fxRate).toFixed(0);

  return (
    <div className="glass overflow-hidden p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-300">
            Interactive NRI Time-Zone &amp; Multi-Currency Care Simulator
          </span>
          <h3 className="mt-1 font-display text-lg font-bold text-slate-950 dark:text-white">
            Select where you live abroad while Papa &amp; Mummy tap once in Surat / Delhi (IST)
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(NRI_CITIES) as Array<keyof typeof NRI_CITIES>).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setCity(key)}
              className={cn(
                "inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors",
                city === key
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200"
              )}
            >
              <Globe className="h-3.5 w-3.5" />
              {NRI_CITIES[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-500/25 dark:bg-emerald-950/25">
          <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">8:00 AM IST (India Parents)</div>
          <p className="mt-2 text-sm font-bold text-slate-950 dark:text-white">
            {okConfirmed ? "Papa tapped 'I'm OK' & Taken ✓" : "Waiting for Papa's Morning Tap..."}
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Synced live at <strong>{info.time}</strong> in {info.label} without a phone call.
          </p>
          <button
            type="button"
            onClick={() => setOkConfirmed((v) => !v)}
            className="mt-3 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
          >
            Toggle Parent Check-In
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900/70">
          <div className="text-xs font-bold text-slate-600 dark:text-slate-300">Safety Net Medical Reserve (ECB FX)</div>
          <p className="mt-2 font-display text-2xl font-extrabold text-indigo-700 dark:text-indigo-300">
            ₹50,000 <span className="text-sm font-bold text-slate-600 dark:text-slate-300">({info.symbol}{converted} {info.code})</span>
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Stored cleanly in INR in India while siblings abroad view real-time {info.code} equivalents.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900/70">
          <div className="text-xs font-bold text-slate-600 dark:text-slate-300">Zero-Password Senior Mode</div>
          <p className="mt-2 text-sm font-bold text-slate-950 dark:text-white">Fingerprint / Face ID App Lock</p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Elderly parents never deal with OTPs or settings; you update medicines and bills remotely.
          </p>
        </div>
      </div>
    </div>
  );
}

export function GuideInteractiveSlot({ slug, lang }: { slug: GuideSlug; lang: HeroLang }) {
  switch (slug) {
    case "autopilot":
      return <AutopilotInteractiveStudio lang={lang} />;
    case "family-hub":
      return <FamilyHubMotionDemo />;
    case "medicine-reminders":
      return <MedicineEscalationMotionDemo />;
    case "family-money":
      return <FamilyMoneyMotionDemo />;
    case "wiseai":
      return <WiseAIMotionDemo />;
    case "family-safety":
      return <FamilySafetyMotionDemo />;
    case "insurance-vault":
      return <InsuranceVaultMotionDemo />;
    case "life-score":
      return <LifeScoreAutomationMotionDemo />;
    case "family-trips":
      return <FamilyTripsMotionDemo />;
    case "nri-parents-care":
      return <NriParentsCareMotionDemo />;
    default:
      return null;
  }
}

export function GuideBadgeIcon({ slug }: { slug: GuideSlug }) {
  const props = { className: "h-4 w-4" };
  switch (slug) {
    case "autopilot":
      return <Gauge {...props} />;
    case "family-hub":
      return <Home {...props} />;
    case "medicine-reminders":
      return <Pill {...props} />;
    case "family-money":
      return <Wallet {...props} />;
    case "wiseai":
      return <Bot {...props} />;
    case "family-safety":
      return <ShieldCheck {...props} />;
    case "insurance-vault":
      return <FileText {...props} />;
    case "life-score":
      return <Sparkles {...props} />;
    case "family-trips":
      return <Plane {...props} />;
    case "nri-parents-care":
      return <Globe {...props} />;
    default:
      return <Plus {...props} />;
  }
}
