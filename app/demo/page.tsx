import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { DemoVideoShowcaseV12 } from "@/components/v12/HeroAndVideoV12";
import { V12CtaBand, V12PageHead } from "@/components/v12/V12PageLayout";
import { breadcrumbSchema, softwareApplicationSchema } from "@/lib/json-ld";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const TITLE = "LifeWise Demo Video: Family Hub, Bill Scan & Senior Mode";
const DESC =
  "Watch the 3:47 LifeWise walkthrough showing Family Hub, Autopilot bill scanning, per-person modules, Safety Net Funds and Senior Mode.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/demo` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/demo`,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESC,
    locale: "en_IN",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: TITLE }]
  }
};

export default function DemoPage() {
  return (
    <>
      <JsonLd
        data={[
          softwareApplicationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Demo", path: "/demo" }
          ])
        ]}
      />
      <main id="main-content" className="overflow-x-clip">
        <V12PageHead
          crumb="Demo"
          titleLead="See LifeWise"
          titleDark="in action."
          lead="A guided tour of Family Hub, Scan bill and pay, per-person modules, Safety Net Funds and Senior Mode."
        />

        <DemoVideoShowcaseV12 hideHeading />

        <section className="v12-s pt-2">
          <div className="v12-wrap">
            <div className="v12-card mx-auto max-w-[900px] p-6 sm:p-8">
              <h2 className="font-display text-xl font-extrabold text-slate-950 sm:text-2xl">
                What the demo shows
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--mute)] sm:text-base">
                The walkthrough starts with the everyday family problem: scattered apps, forgotten tablets and missed bills, then shows how LifeWise organises everything inside one shared Family Hub.
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm font-medium text-slate-700 sm:text-base">
                <li>Scan bill and pay: capture amounts and due dates cleanly before paying.</li>
                <li>Per-person space: turn on only the modules each family member actually needs.</li>
                <li>Safety Net Funds: shared pools with clear contributions and approvals.</li>
                <li>Senior Mode: larger text, simple layout and one-tap confirmation.</li>
              </ul>
            </div>
          </div>
        </section>

        <V12CtaBand />
      </main>
    </>
  );
}
