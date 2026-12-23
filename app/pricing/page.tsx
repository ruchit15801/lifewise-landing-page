import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Pricing } from "@/components/pricing";
import { V12CtaBand, V12PageHead } from "@/components/v12/V12PageLayout";
import { breadcrumbSchema, productSchema } from "@/lib/json-ld";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const TITLE = "LifeWise Pricing: Free, Starter ₹99, Family ₹199, Pro ₹499";
const DESC =
  "Compare all LifeWise family plans. Start free forever, or upgrade to Starter ₹99, Family ₹199 or Pro ₹499 per month with yearly savings up to 37%.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/pricing` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/pricing`,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESC,
    locale: "en_IN",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: TITLE }]
  }
};

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={[
          productSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Pricing", path: "/pricing" }
          ])
        ]}
      />
      <main id="main-content" className="overflow-x-clip">
        <V12PageHead
          crumb="Pricing"
          titleLead="Start free."
          titleDark="Upgrade when your family needs more."
          lead="No card needed for Free forever. Prices are shown in INR and convert automatically in Google Play and the App Store."
          showStores
        />
        <Pricing />
        <V12CtaBand />
      </main>
    </>
  );
}
