"use client";

import { motion } from "framer-motion";
import { ShieldCheck, CreditCard, Scale, Sparkles } from "lucide-react";
import { StoreDownloadButtons } from "@/components/StoreDownloadButtons";
import { SITE_NAME } from "@/lib/seo";

const trustItems = [
  { icon: ShieldCheck, label: "Zero Ads & Data Not Sold" },
  { icon: CreditCard, label: "Free Tier Forever" },
  { icon: Scale, label: "DPDP Act Compliant" }
] as const;

export function DownloadCTA({ embedded = false }: { embedded?: boolean } = {}) {
  return (
    <section
      id="download"
      className={
        embedded
          ? "relative overflow-hidden py-6 sm:py-8"
          : "relative overflow-hidden py-10 sm:py-14"
      }
    >
      <div className="section-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-[#5B3FE4]/15 bg-gradient-to-br from-[#EEEBFF] via-white to-[#DFEDFF]/70 px-5 py-10 text-center shadow-[0_24px_60px_rgba(91,63,228,0.1)] sm:rounded-[2.75rem] sm:px-10 sm:py-14 dark:border-[#7C5CFF]/25 dark:from-slate-800 dark:via-slate-900 dark:to-indigo-950/60"
        >
          <div className="mx-auto flex max-w-2xl flex-col items-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5B3FE4]/20 bg-white/90 px-3.5 py-1 text-xs font-bold text-[#5B3FE4] shadow-sm dark:border-white/15 dark:bg-slate-800 dark:text-[#C4B5FD]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              Start For Free
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] leading-[1.1] text-slate-950 sm:text-5xl dark:text-white">
              Ready to simplify your family&apos;s life?
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Install {SITE_NAME} to manage medicines, Autopilot Safe to Spend, bills and daily
              routines for your household in one calm hub.
            </p>

            <div className="mt-6 flex w-full max-w-md flex-col items-center">
              <StoreDownloadButtons
                variant="light"
                align="center"
                className="w-full"
                location="footer"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {trustItems.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/85 px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm dark:border-white/10 dark:bg-slate-800/80 dark:text-slate-200"
                >
                  <Icon className="h-4 w-4 text-[#5B3FE4] dark:text-[#A78BFA]" aria-hidden />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
