import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { DownloadCTA } from "@/components/DownloadCTA";
import { StoreDownloadButtons } from "@/components/StoreDownloadButtons";
import { LEGAL_ENTITY } from "@/lib/legal";
import { EDITORIAL_GUIDES, type EditorialGuideDefinition } from "@/lib/editorial-guides";

function formatGuideDate(iso: string): string {
  const dt = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(dt.getTime())) return iso;
  return dt.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  });
}

export function EditorialGuideView({ guide }: { guide: EditorialGuideDefinition }) {
  const siblings = EDITORIAL_GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <div className="relative min-h-screen overflow-x-clip text-slate-950">
      <AnimatedBackground />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[720px] bg-grid opacity-[0.28]" />

      <main id="main-content" className="relative z-10 pb-6 pt-24 sm:pb-8 sm:pt-28">
        <article className="section-max space-y-8 sm:space-y-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">
            <Link href="/" className="hover:text-indigo-700">
              Home
            </Link>
            <span>/</span>
            <Link href="/guides" className="hover:text-indigo-700">
              Guides
            </Link>
            <span>/</span>
            <span className="text-slate-900">{guide.quickTerm}</span>
          </nav>

          <section aria-labelledby="guide-title" className="glass relative overflow-hidden p-6 sm:p-10">
            <div className="relative z-10 w-full">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-indigo-200/90 bg-white/95 px-3 py-1 text-xs font-bold text-indigo-700">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden />
                  {guide.category}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-slate-700">
                  <Clock className="h-3.5 w-3.5" aria-hidden />
                  {guide.readTime}
                </span>
              </div>

              <h1
                id="guide-title"
                className="mt-4 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-950 sm:text-4xl lg:text-[2.75rem]"
              >
                {guide.h1}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-700">
                <span>
                  Published by{" "}
                  <a
                    href={LEGAL_ENTITY.companyWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#5B3FE4] hover:underline"
                  >
                    Axoryte Infosoft
                  </a>
                </span>
                <span aria-hidden>·</span>
                <span>
                  Published <time dateTime={guide.updatedAt}>{formatGuideDate(guide.updatedAt)}</time>
                  {" · "}Updated <time dateTime={guide.updatedAt}>{formatGuideDate(guide.updatedAt)}</time>
                </span>
              </div>

              <p className="mt-4 text-base font-medium leading-relaxed text-slate-700 sm:text-lg">
                {guide.lead}
              </p>

              {guide.note ? (
                <p className="mt-3 rounded-2xl border border-indigo-100 bg-indigo-50/60 px-4 py-2.5 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                  <strong>Note:</strong> {guide.note}
                </p>
              ) : null}

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {guide.keyStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/80 bg-white/85 px-3.5 py-2.5 shadow-sm"
                  >
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                      {stat.label}
                    </div>
                    <div className="mt-0.5 font-display text-sm font-bold text-slate-950">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <StoreDownloadButtons align="start" variant="light" />
              </div>
            </div>
          </section>

          <section
            aria-labelledby="definition-heading"
            className="rounded-3xl border border-indigo-200/75 border-l-[5px] border-l-[#5B3FE4] bg-white p-6 shadow-sm sm:p-7"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700">
              <BookOpen className="h-4 w-4" aria-hidden />
              Quick Answer
            </div>
            <h2 id="definition-heading" className="mt-1.5 font-display text-xl font-bold text-slate-950 sm:text-2xl">
              {guide.quickTitle}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-700 sm:text-base">
              <strong className="font-bold text-slate-950">{guide.quickTerm}:</strong>{" "}
              {guide.quickBody}
            </p>
          </section>

          <div className="space-y-5">
            {guide.sections.map((sec) => (
              <section key={sec.id} className="glass p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-slate-950 sm:text-2xl">
                  {sec.heading}
                </h2>
                <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-slate-700 sm:text-base">
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                {sec.formula ? (
                  <p className="mt-4 rounded-2xl border border-indigo-200/80 bg-indigo-50/75 px-4 py-3 font-display text-sm font-bold text-slate-950 sm:text-base">
                    {sec.formula}
                  </p>
                ) : null}

                {sec.bullets ? (
                  <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-slate-700 sm:text-base">
                    {sec.bullets.map((b) => (
                      <li key={`${b.label ?? ""}-${b.text}`} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" aria-hidden />
                        <span>
                          {b.label ? <strong className="text-slate-950">{b.label}: </strong> : null}
                          {b.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {sec.ordered ? (
                  <ol className="mt-4 list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-slate-700 sm:text-base">
                    {sec.ordered.map((o) => (
                      <li key={`${o.label ?? ""}-${o.text}`}>
                        {o.label ? <strong className="text-slate-950">{o.label}: </strong> : null}
                        {o.text}
                      </li>
                    ))}
                  </ol>
                ) : null}

                {sec.table ? (
                  <>
                    <div className="mt-5 grid gap-2.5 sm:hidden">
                      {sec.table.rows.map((row) => (
                        <div
                          key={row.join("|")}
                          className="rounded-2xl border border-slate-200/80 bg-slate-50/75 p-3.5 text-xs"
                        >
                          {row.map((cell, ci) => (
                            <div
                              key={`${ci}-${cell}`}
                              className={ci === 0 ? "font-display text-sm font-bold text-slate-950" : "mt-1.5 text-slate-700"}
                            >
                              {ci > 0 && sec.table?.headers[ci] ? (
                                <strong className="text-slate-900">{sec.table.headers[ci]}: </strong>
                              ) : null}
                              {cell}
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                    <div className="hidden sm:block no-scrollbar mt-5 overflow-x-auto">
                      <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                        {sec.table.caption ? <caption className="sr-only">{sec.table.caption}</caption> : null}
                        <thead>
                          <tr className="border-b border-slate-200">
                            {sec.table.headers.map((h) => (
                              <th key={h} className="px-3 py-3 font-display font-bold text-slate-950 first:pl-0 last:pr-0">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/75">
                          {sec.table.rows.map((row) => (
                            <tr key={row.join("|")}>
                              {row.map((cell, ci) => (
                                <td
                                  key={`${ci}-${cell}`}
                                  className={`px-3 py-3 first:pl-0 last:pr-0 ${
                                    ci === 0 ? "font-semibold text-slate-900" : "text-slate-700"
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                ) : null}

                {sec.links ? (
                  <div className="mt-4 flex flex-wrap gap-3 text-xs font-bold text-[#5B3FE4] sm:text-sm">
                    {sec.links.map((lnk) => (
                      <Link key={lnk.href} href={lnk.href} className="hover:underline">
                        {lnk.label} →
                      </Link>
                    ))}
                  </div>
                ) : null}
              </section>
            ))}
          </div>

          <section aria-labelledby="steps-heading" className="glass p-6 sm:p-8">
            <h2 id="steps-heading" className="font-display text-2xl font-bold text-slate-950">
              {guide.stepsTitle}
            </h2>
            <ol className="mt-6 grid gap-4 md:grid-cols-2">
              {guide.steps.map((step, idx) => (
                <li
                  key={step.title}
                  className="flex gap-3.5 rounded-2xl border border-slate-200/80 bg-white/85 p-4"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#5B3FE4] font-display text-sm font-extrabold text-white">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-950">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="qa-heading" className="glass p-6 sm:p-8">
            <h2 id="qa-heading" className="font-display text-2xl font-bold text-slate-950">
              Frequently Asked Questions
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {guide.qas.map((qa) => (
                <div
                  key={qa.q}
                  className="rounded-2xl border border-slate-200/80 bg-white/85 p-5"
                >
                  <h3 className="font-display text-base font-bold text-slate-950">{qa.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{qa.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="eeat-sources-heading" className="glass p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
              <ShieldCheck className="h-4 w-4" aria-hidden />
              Verified Product References &amp; Privacy Disclosure
            </div>
            <h2 id="eeat-sources-heading" className="mt-1.5 font-display text-xl font-bold text-slate-950">
              Official Store Listings &amp; Editorial Accuracy
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
              Published and maintained by{" "}
              <a
                href={LEGAL_ENTITY.companyWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#5B3FE4] hover:underline"
              >
                Axoryte Infosoft
              </a>{" "}
              in Surat, Gujarat, India (see{" "}
              <Link href="/about" className="font-semibold text-[#5B3FE4] hover:underline">
                About LifeWise
              </Link>
              ). All plan limits, supported Indian languages, and DPDP Act 2023 vault rules match the live Android (
              <a
                href="https://play.google.com/store/apps/details?id=com.lifewise"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-indigo-700 hover:underline"
              >
                com.lifewise
              </a>
              ) and iOS (
              <a
                href="https://apps.apple.com/us/app/lifewise-smart-life-assistant/id6803865970"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-indigo-700 hover:underline"
              >
                id6803865970
              </a>
              ) releases.
            </p>
            <p className="mt-3 rounded-xl border border-slate-200/80 bg-slate-50/90 p-3.5 text-xs leading-relaxed text-slate-600">
              <strong>Disclosure:</strong> Medicine reminders and caregiver escalations are scheduling aids only and do not constitute medical diagnosis or replace doctor guidance. Safe-to-Spend and EMI calculators are household planning formulas, not financial advice. Report updates via{" "}
              <Link href="/support" className="font-semibold text-indigo-700 hover:underline">
                LifeWise Support
              </Link>
              ,{" "}
              <Link href="/privacy-policy" className="font-semibold text-indigo-700 hover:underline">
                Privacy Policy
              </Link>
              , or{" "}
              <Link href="/terms-and-conditions" className="font-semibold text-indigo-700 hover:underline">
                Terms &amp; Conditions
              </Link>
              .
            </p>
          </section>

          <section aria-labelledby="related-guides-heading" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="related-guides-heading" className="font-display text-xl font-bold text-slate-950">
                Related LifeWise Guides &amp; Interactive Modules
              </h2>
              <Link href="/guides" className="text-sm font-bold text-[#5B3FE4] hover:underline">
                View All Guides →
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {guide.relatedLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group glass flex flex-col justify-between p-5 transition-all hover:-translate-y-0.5 hover:border-indigo-300"
                >
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-950 group-hover:text-indigo-700">
                      {item.label}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.desc}</p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-indigo-700">
                    Open resource <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </div>
                </Link>
              ))}
            </div>
            <div className="glass p-5">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-700 sm:text-sm">
                <span className="text-slate-950">More Family &amp; NRI Guides:</span>
                {siblings.map((s) => (
                  <Link key={s.slug} href={s.path} className="text-[#5B3FE4] hover:underline">
                    {s.quickTerm}
                  </Link>
                ))}
                <Link href="/guides" className="text-slate-900 hover:underline">
                  Guides Hub
                </Link>
              </div>
            </div>
          </section>
        </article>

        <DownloadCTA embedded />
      </main>
    </div>
  );
}
