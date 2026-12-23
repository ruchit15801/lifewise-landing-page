import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PersonasAndJourneySectionV12 } from "@/components/v12/StatementPersonasJourneyCompareV12";
import {
  V12CtaBand,
  V12PageHead,
  V12QuickAnswer
} from "@/components/v12/V12PageLayout";
import { breadcrumbSchema, softwareApplicationSchema } from "@/lib/json-ld";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const TITLE = "Who LifeWise Is For: Parents, Seniors, Caregivers & Students";
const DESC =
  "Adult children managing parents, senior parents on Senior Mode, caregiver siblings and students tracking Safe to Spend. Explore every family journey.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/who-its-for` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/who-its-for`,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESC,
    locale: "en_IN",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: TITLE }]
  }
};

export default function WhoItsForPage() {
  return (
    <>
      <JsonLd
        data={[
          softwareApplicationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Who It Is For", path: "/who-its-for" }
          ])
        ]}
      />
      <main id="main-content" className="overflow-x-clip">
        <V12PageHead
          crumb="Who it is for"
          titleLead="Built for the whole family,"
          titleDark="not just one phone."
          lead="The adult child, the senior parent, the caregiver and the young adult each get the modules that fit their day."
        />

        <section className="v12-s pt-2">
          <div className="v12-wrap">
            <V12QuickAnswer
              question="Who is LifeWise for?"
              answer="LifeWise is built for the adult child managing Papa and Mummy from the same city or abroad, the senior parent who prefers one large button, the caregiver sharing tasks, and young adults managing EMIs and study."
            />
          </div>
        </section>

        <PersonasAndJourneySectionV12 hideHeading />

        <V12CtaBand />
      </main>
    </>
  );
}
