import type { Metadata } from "next";
import { FAQSection } from "@/components/FAQSection";
import { JsonLd } from "@/components/JsonLd";
import { V12CtaBand, V12PageHead } from "@/components/v12/V12PageLayout";
import { FAQ_ITEMS } from "@/lib/faqs";
import { breadcrumbSchema, faqPageSchema } from "@/lib/json-ld";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const TITLE = "LifeWise FAQ: Answers on Family Hub, WiseAI & Plans";
const DESC =
  "Read 28 detailed answers about LifeWise: Family Hub modules, 30-min missed-dose alerts, Autopilot Safe to Spend, family location, WiseAI & plan limits.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/faq` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/faq`,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESC,
    locale: "en_IN",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: TITLE }]
  }
};

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          faqPageSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" }
          ])
        ]}
      />
      <main id="main-content" className="overflow-x-clip">
        <V12PageHead
          crumb="FAQ"
          titleLead="What LifeWise"
          titleDark="actually is."
          lead={`All ${FAQ_ITEMS.length} questions about Family Hub, Family Ledger, location, wearables, WiseAI and plan limits.`}
        />
        <section className="v12-s pt-2">
          <div className="v12-wrap">
            <FAQSection hideHeader showSearch />
          </div>
        </section>
        <V12CtaBand />
      </main>
    </>
  );
}
