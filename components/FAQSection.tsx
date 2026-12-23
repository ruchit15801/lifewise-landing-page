"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ChevronDown, Search } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";
import { cn } from "@/components/cn";
import { FAQ_ITEMS, type FaqItem } from "@/lib/faqs";

export function FAQSection({
  items = FAQ_ITEMS,
  limit,
  showSearch = true,
  hideHeader = false,
  eyebrow = "FAQ",
  title = "Answers about Family Hub, Autopilot, WiseAI & Privacy",
  subtitle = "Search any question or open a card to read how LifeWise handles medicines, EMIs, family permissions and plans.",
  footerHref = "/support",
  footerLabel = "Need help? Contact support",
  footerNote = "Questions about setup, billing or family sync? Our India team responds quickly."
}: {
  items?: FaqItem[];
  limit?: number;
  showSearch?: boolean;
  hideHeader?: boolean;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  footerHref?: string;
  footerLabel?: string;
  footerNote?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = !q
      ? items
      : items.filter(
          (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
        );
    return typeof limit === "number" && !q ? list.slice(0, limit) : list;
  }, [items, query, limit]);

  const content = (
    <div className="mx-auto max-w-4xl">
      {showSearch ? (
        <div className="mb-5 flex items-center gap-2.5 rounded-full border border-slate-200/85 bg-white px-4 py-2.5 shadow-sm focus-within:border-[#5B3FE4] focus-within:ring-2 focus-within:ring-[#5B3FE4]/15">
          <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpenIndex(0);
            }}
            placeholder="Search questions (e.g. Autopilot, missed dose, WiseAI, free plan)"
            aria-label="Search FAQ questions"
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-xs font-bold text-[#5B3FE4] hover:underline"
            >
              Clear
            </button>
          ) : null}
        </div>
      ) : null}

        <div className="space-y-2.5 text-left">
          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 text-center text-sm text-slate-600 dark:border-white/10 dark:bg-slate-800 dark:text-slate-300">
              No matching FAQ items found for &ldquo;{query}&rdquo;. Try{" "}
              <button
                type="button"
                onClick={() => setQuery("")}
                className="font-bold text-[#5B3FE4] underline"
              >
                resetting search
              </button>{" "}
              or{" "}
              <Link href="/support" className="font-bold text-[#5B3FE4] underline">
                asking support
              </Link>
              .
            </div>
          ) : (
            filtered.map((faq, i) => {
              const open = openIndex === i;
              const num = String(i + 1).padStart(2, "0");

              return (
                <div
                  key={faq.question}
                  className={cn(
                    "overflow-hidden rounded-[22px] border transition-all duration-200",
                    open
                      ? "border-[#5B3FE4]/35 bg-gradient-to-br from-[#EEEBFF]/60 via-white to-white shadow-sm dark:border-[#7C5CFF]/40 dark:from-[#5B3FE4]/15 dark:via-slate-800 dark:to-slate-800"
                      : "border-slate-200/80 bg-white hover:border-slate-300 dark:border-white/10 dark:bg-slate-800/95"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center gap-3 px-4 py-4 text-left sm:gap-4 sm:px-6"
                  >
                    <span
                      className={cn(
                        "grid h-8 w-8 shrink-0 place-items-center rounded-xl font-display text-xs font-extrabold transition-colors",
                        open
                          ? "bg-[#5B3FE4] text-white"
                          : "bg-[#F6F7FB] text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                      )}
                    >
                      {num}
                    </span>

                    <span
                      className={cn(
                        "min-w-0 flex-1 font-display text-sm font-bold leading-snug sm:text-base",
                        open ? "text-[#5B3FE4] dark:text-[#C4B5FD]" : "text-slate-950 dark:text-white"
                      )}
                    >
                      {faq.question}
                    </span>

                    <span
                      className={cn(
                        "grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-transform duration-200",
                        open
                          ? "rotate-180 border-[#5B3FE4]/25 bg-[#EEEBFF] text-[#5B3FE4] dark:bg-[#5B3FE4]/25 dark:text-[#C4B5FD]"
                          : "border-slate-200 bg-[#F6F7FB] text-slate-500 dark:border-white/10 dark:bg-slate-900 dark:text-slate-400"
                      )}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden />
                    </span>
                  </button>

                  <div
                    className={cn(
                      "grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 ease-out",
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="min-h-0">
                      <div className="border-t border-slate-200/70 px-4 pb-4 pt-3 sm:px-6 sm:pl-[4.25rem] dark:border-white/10">
                        <p className="faq-answer text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-[24px] border border-dashed border-slate-300/80 bg-white/85 px-5 py-4 sm:flex-row sm:px-6 dark:border-white/15 dark:bg-slate-800/80">
          <p className="text-center text-sm font-medium text-slate-600 sm:text-left dark:text-slate-300">
            {footerNote}
          </p>
          <Link href={footerHref} className="btn-primary whitespace-nowrap py-2.5 text-xs sm:text-sm">
            <span>{footerLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
    </div>
  );

  if (hideHeader) return content;

  return (
    <SectionShell id="faq" eyebrow={eyebrow} title={title} subtitle={subtitle} center>
      {content}
    </SectionShell>
  );
}
