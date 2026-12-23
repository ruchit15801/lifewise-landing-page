import Link from "next/link";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { LEGAL_EFFECTIVE_DATE, LEGAL_LAST_UPDATED } from "@/lib/legal";
import { SITE_NAME } from "@/lib/seo";

export function LegalPageShell({
  title,
  subtitle,
  children
}: {
  title: string;
  subtitle: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <AnimatedBackground />
      <main id="main-content" className="section-max relative z-10 pb-12 pt-24 sm:pb-16 sm:pt-28">
        <div className="mx-auto max-w-3xl">
          <span className="v12-pill-eyebrow">{SITE_NAME} Legal</span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-5xl dark:text-white">
            {title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {subtitle}
          </p>
          <p className="mt-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            Effective date: {LEGAL_EFFECTIVE_DATE} · Last updated: {LEGAL_LAST_UPDATED}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/privacy-policy"
              className="rounded-full border border-slate-200/80 bg-white px-4 py-1.5 text-xs font-bold text-[#5B3FE4] shadow-sm transition hover:bg-[#EEEBFF] dark:border-white/10 dark:bg-slate-800 dark:text-[#C4B5FD]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="rounded-full border border-slate-200/80 bg-white px-4 py-1.5 text-xs font-bold text-[#5B3FE4] shadow-sm transition hover:bg-[#EEEBFF] dark:border-white/10 dark:bg-slate-800 dark:text-[#C4B5FD]"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/support"
              className="rounded-full border border-slate-200/80 bg-white px-4 py-1.5 text-xs font-bold text-[#5B3FE4] shadow-sm transition hover:bg-[#EEEBFF] dark:border-white/10 dark:bg-slate-800 dark:text-[#C4B5FD]"
            >
              Contact Support
            </Link>
          </div>

          <div className="mt-7 space-y-5">{children}</div>
        </div>
      </main>
    </div>
  );
}

export function LegalSection({
  title,
  children
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="v12-card p-6 sm:p-8">
      <h2 className="font-display text-xl font-extrabold tracking-tight text-slate-950 dark:text-white">
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
        {children}
      </div>
    </section>
  );
}
