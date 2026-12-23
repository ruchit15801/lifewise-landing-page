"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, ChevronDown, Sparkles } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";
import { cn } from "@/components/cn";
import {
  PRICING_FEATURES,
  SUBSCRIPTION_PLANS,
  type PlanTier
} from "@/lib/landing-data";
import {
  DISPLAY_CURRENCIES,
  fetchInrRates,
  formatPlanPrice,
  INR_ONLY_RATES,
  type DisplayCurrency,
  type InrRates
} from "@/lib/pricing-currency";

type BillingCycle = "monthly" | "yearly";

const PLAN_SUMMARY: Record<PlanTier, { bestFor: string; points: readonly string[] }> = {
  free: {
    bestFor: "Try it with one parent",
    points: [
      "2 family members",
      "10 reminders",
      "Autopilot Safe-to-Spend & WiseAI",
      "No ads, no card needed"
    ]
  },
  starter: {
    bestFor: "A couple or small family",
    points: [
      "4 family members",
      "50 reminders",
      "3 months of expense history",
      "1 caregiver per member"
    ]
  },
  family: {
    bestFor: "Most families: parents, kids, grandparents",
    points: [
      "Unlimited members and reminders",
      "All 20 modules for every member",
      "Unlimited voice & full Autopilot + Loan Killer",
      "SOS, family location and PDF reports"
    ]
  },
  pro: {
    bestFor: "Big joint families and power users",
    points: [
      "Everything in Family",
      "Unlimited documents",
      "300 WiseAI messages a month",
      "Medicine interaction checker"
    ]
  }
};

export function Pricing() {
  const [currency, setCurrency] = useState<DisplayCurrency>("INR");
  const [cycle, setCycle] = useState<BillingCycle>("monthly");
  const [rates, setRates] = useState<InrRates>(INR_ONLY_RATES);
  const [fxReady, setFxReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchInrRates()
      .then(({ rates: next }) => {
        if (cancelled) return;
        setRates(next);
        setFxReady(true);
      })
      .catch(() => {
        if (cancelled) return;
        setFxReady(false);
        setCurrency("INR");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const price = (amountInr: number) => formatPlanPrice(amountInr, currency, rates);

  return (
    <SectionShell
      id="pricing"
      eyebrow="Simple pricing"
      center
      title="Start free. Upgrade when your family needs more."
      subtitle="No credit card needed for Free forever. Switch billing anytime inside Google Play or App Store."
    >
      <div className="mb-7 flex flex-wrap items-center justify-center gap-3">
        <div
          className="inline-flex rounded-full border border-slate-200/80 bg-white p-1 shadow-sm dark:border-white/10 dark:bg-slate-800"
          role="group"
          aria-label="Billing cycle"
        >
          {(["monthly", "yearly"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCycle(item)}
              aria-pressed={cycle === item}
              className={cn(
                "inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-5 font-display text-[13px] font-bold transition",
                cycle === item
                  ? "bg-[#5B3FE4] text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
              )}
            >
              <span>{item === "yearly" ? "Yearly" : "Monthly"}</span>
              {item === "yearly" ? (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px]",
                    cycle === "yearly"
                      ? "bg-white/20 text-white"
                      : "bg-[#DCF7EC] text-[#065F46]"
                  )}
                >
                  Save 37%
                </span>
              ) : null}
            </button>
          ))}
        </div>

        {fxReady ? (
          <div
            className="inline-flex gap-1 rounded-full border border-slate-200/80 bg-white p-1 shadow-sm dark:border-white/10 dark:bg-slate-800"
            role="group"
            aria-label="Show prices in"
          >
            {DISPLAY_CURRENCIES.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setCurrency(item.code)}
                aria-pressed={currency === item.code}
                className={cn(
                  "min-h-[40px] rounded-full px-3.5 font-display text-[12px] font-bold transition",
                  currency === item.code
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {SUBSCRIPTION_PLANS.map((plan) => {
          const isFamily = plan.id === "family";
          const isFree = plan.id === "free";
          const yearly = cycle === "yearly" && !isFree;
          const summary = PLAN_SUMMARY[plan.id];

          return (
            <article
              key={plan.id}
              className={cn(
                "relative flex h-full flex-col rounded-[2rem] border p-6 transition-transform duration-200 hover:-translate-y-1",
                isFamily
                  ? "order-first md:order-none border-2 border-[#5B3FE4] bg-gradient-to-b from-[#EEEBFF] via-white to-white shadow-[0_24px_60px_rgba(91,63,228,0.14)] dark:border-[#7C5CFF] dark:from-[#5B3FE4]/20 dark:via-slate-800 dark:to-slate-900"
                  : "border-slate-200/80 bg-white shadow-premium dark:border-white/10 dark:bg-slate-800/95"
              )}
            >
              {plan.recommended ? (
                <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-[#5B3FE4] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                  <Sparkles className="h-3 w-3" aria-hidden />
                  Recommended
                </span>
              ) : null}

              <h3 className="font-display text-xl font-extrabold text-slate-950 dark:text-white">
                {plan.name}
              </h3>
              <p className="mt-1 min-h-[38px] text-[13px] text-slate-600 dark:text-slate-400">
                {summary.bestFor}
              </p>

              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-extrabold tracking-[-0.04em] text-slate-950 dark:text-white">
                  {price(yearly ? plan.yearlyInr : plan.monthlyInr)}
                </span>
                <span className="text-sm font-bold text-slate-600 dark:text-slate-400">
                  {isFree ? "forever" : yearly ? "/ year" : "/ month"}
                </span>
              </div>
              <p className="mt-1 min-h-[1.25rem] text-[12px] font-bold text-[#047857] dark:text-emerald-400">
                {yearly ? `Just ${price(Math.round(plan.yearlyInr / 12))} a month` : null}
              </p>

              <ul className="mt-5 flex-1 space-y-2.5">
                {summary.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className={cn(
                        "mt-0.5 h-4 w-4 shrink-0",
                        isFamily ? "text-[#5B3FE4] dark:text-[#C4B5FD]" : "text-[#10B981]"
                      )}
                      aria-hidden
                    />
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#download"
                className={cn(
                  "mt-6 inline-flex min-h-[46px] w-full items-center justify-center rounded-full text-sm font-bold transition",
                  isFamily ? "btn-primary" : "btn-secondary"
                )}
              >
                {isFree ? "Start free" : `Get ${plan.name}`}
              </a>
            </article>
          );
        })}
      </div>

      <p className="mt-4 text-center text-xs text-slate-600 dark:text-slate-400">
        {currency === "INR"
          ? "Prices shown in Indian Rupees."
          : "Approximate prices converted from Indian Rupees."}{" "}
        Store checkout uses your local store currency.
      </p>

      <details className="group mt-6 overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-sm dark:border-white/10 dark:bg-slate-800/95">
        <summary className="flex min-h-[54px] cursor-pointer list-none items-center justify-between gap-3 px-6 py-4 font-display text-sm font-extrabold text-slate-900 dark:text-white [&::-webkit-details-marker]:hidden">
          Compare all plan features and limits
          <ChevronDown className="h-5 w-5 text-slate-600 transition group-open:rotate-180" aria-hidden />
        </summary>
        <div className="no-scrollbar overflow-x-auto border-t border-slate-200/80 dark:border-white/10">
          <div className="hidden min-w-[720px] grid-cols-5 gap-3 border-b border-slate-100 px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-600 sm:grid dark:border-white/10">
            <div>Feature</div>
            <div>Free</div>
            <div>Starter</div>
            <div>Family</div>
            <div>Pro</div>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-white/10">
            {PRICING_FEATURES.map((item) => (
              <div
                key={item.name}
                className="grid grid-cols-1 gap-2 px-6 py-3.5 sm:min-w-[720px] sm:grid-cols-5 sm:items-center sm:gap-3"
              >
                <div className="text-[13px] font-bold text-slate-900 dark:text-slate-100">
                  {item.name}
                </div>
                <ComparisonCell label="Free" value={item.free} />
                <ComparisonCell label="Starter" value={item.starter} />
                <ComparisonCell label="Family" value={item.family} emphasize />
                <ComparisonCell label="Pro" value={item.pro} />
              </div>
            ))}
          </div>
        </div>
      </details>
    </SectionShell>
  );
}

function ComparisonCell({
  label,
  value,
  emphasize
}: {
  label: string;
  value: string;
  emphasize?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-baseline justify-between gap-3 text-[13px] font-medium sm:block",
        emphasize
          ? "font-bold text-[#5B3FE4] dark:text-[#C4B5FD]"
          : "text-slate-600 dark:text-slate-400"
      )}
    >
      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 sm:hidden">
        {label}
      </span>
      {value}
    </div>
  );
}
