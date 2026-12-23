import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import {
  V12_USE_CASES,
  V12CtaBand,
  V12PageHead,
  V12QuickAnswer
} from "@/components/v12/V12PageLayout";
import { breadcrumbSchema, softwareApplicationSchema } from "@/lib/json-ld";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const TITLE = "LifeWise Use Cases: NRI Parents, Joint Families & Seniors";
const DESC =
  "Six everyday household scenarios and how LifeWise handles them: NRI parent care, joint family bills, seniors living alone, couples, students & trips.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/use-cases` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/use-cases`,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESC,
    locale: "en_IN",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: TITLE }]
  }
};

export default function UseCasesPage() {
  return (
    <>
      <JsonLd
        data={[
          softwareApplicationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Use Cases", path: "/use-cases" }
          ])
        ]}
      />
      <main id="main-content" className="overflow-x-clip">
        <V12PageHead
          crumb="Use cases"
          titleLead="Real situations,"
          titleDark="real fixes."
          lead="Six everyday household scenarios and the LifeWise modules built for them."
        />

        <section className="v12-s pt-2">
          <div className="v12-wrap space-y-8">
            <V12QuickAnswer
              question="What do families use LifeWise for?"
              answer="Families use LifeWise to look after parents from abroad, track joint household bills, give senior parents a one-tap safety net, coordinate two calendars, track a first salary EMI and organise family trip documents."
            />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {V12_USE_CASES.map((uc) => (
                <article key={uc.title} className="v12-card flex flex-col justify-between p-6">
                  <div>
                    <span className="pillb text-[11px]">{uc.tag}</span>
                    <h2 className="mt-3 font-display text-xl font-extrabold text-slate-950">
                      {uc.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--mute)]">
                      <strong className="text-slate-900">Situation: </strong>
                      {uc.situation}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      <strong className="text-emerald-700">With LifeWise: </strong>
                      {uc.fix}
                    </p>
                  </div>

                  <div className="mt-5">
                    <div className="mb-3 flex flex-wrap gap-1.5">
                      {uc.modules.map((m) => (
                        <span
                          key={m}
                          className="rounded-full bg-[var(--vsoft)] px-2.5 py-1 text-xs font-bold text-[var(--v)]"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                    <Link href={uc.href} className="btn-secondary w-full py-2.5 text-xs">
                      Read the guide &#8594;
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <p className="text-center text-xs text-[var(--mute)]">
              Illustrative scenarios based on how Indian and NRI households use LifeWise.
            </p>
          </div>
        </section>

        <V12CtaBand />
      </main>
    </>
  );
}
