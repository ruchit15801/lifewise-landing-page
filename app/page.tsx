import type { Metadata } from "next";
import { FAQSection } from "@/components/FAQSection";
import { JsonLd } from "@/components/JsonLd";
import { Pricing } from "@/components/pricing";
import { FinalPairCtaV12 } from "@/components/v12/FinalPairCtaV12";
import { GlanceProblemsHowV12 } from "@/components/v12/GlanceProblemsHowV12";
import { HeroAndVideoV12 } from "@/components/v12/HeroAndVideoV12";
import { MoneyLocationOrbitV12 } from "@/components/v12/MoneyLocationOrbitV12";
import { SetupShowcaseShelfDayV12 } from "@/components/v12/SetupAndShowcaseV12";
import { ShelfTimelineHouseV12 } from "@/components/v12/ShelfTimelineHouseV12";
import { StatementPersonasJourneyCompareV12 } from "@/components/v12/StatementPersonasJourneyCompareV12";
import { homePageSchemas } from "@/lib/json-ld";
import { FAQ_ITEMS } from "@/lib/faqs";
import { buildHomeMetadata } from "@/lib/seo";

export const metadata: Metadata = buildHomeMetadata();

export default function HomePage() {
  return (
    <>
      <JsonLd data={homePageSchemas()} />
      <main id="main-content" className="overflow-x-clip">
        <HeroAndVideoV12 />
        <GlanceProblemsHowV12 />
        <SetupShowcaseShelfDayV12 />
        <ShelfTimelineHouseV12 />
        <MoneyLocationOrbitV12 />
        <StatementPersonasJourneyCompareV12 />
        <Pricing />
        <FAQSection
          limit={4}
          showSearch={false}
          eyebrow="Good to know"
          title="Quick answers about LifeWise"
          subtitle="Clear answers about Family Hub, medicine reminders, Autopilot, WiseAI, privacy and plans."
          footerNote={`Showing 4 of ${FAQ_ITEMS.length} frequently asked questions.`}
          footerHref="/faq"
          footerLabel={`See all ${FAQ_ITEMS.length} FAQs`}
        />
        <FinalPairCtaV12 />
      </main>
    </>
  );
}
