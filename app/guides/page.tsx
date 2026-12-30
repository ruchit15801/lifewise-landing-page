import type { Metadata } from "next";
import { GuidesHubClient } from "@/components/GuidesHubClient";
import { JsonLd } from "@/components/JsonLd";
import { GUIDES } from "@/lib/guides-data";
import { EDITORIAL_GUIDES } from "@/lib/editorial-guides";
import { breadcrumbSchema, ORG_ID, WEBSITE_ID } from "@/lib/json-ld";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const HUB_TITLE = "LifeWise Guides: Autopilot, Family Hub & Feature Deep-Dives";
const HUB_DESC =
  "Explore 15 LifeWise guides: Autopilot Loan Killer, Family Hub, Vault, Life Score, Medicine Alerts, Trips & NRI Care with live calculators in EN/HI/GU.";

export const metadata: Metadata = {
  title: { absolute: HUB_TITLE },
  description: HUB_DESC,
  alternates: { canonical: `${SITE_URL}/guides` },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/guides`,
    siteName: SITE_NAME,
    title: HUB_TITLE,
    description: HUB_DESC,
    locale: "en_IN",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: HUB_TITLE }]
  }
};

export default function GuidesHubPage() {
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/guides#collection`,
      url: `${SITE_URL}/guides`,
      name: HUB_TITLE,
      description: HUB_DESC,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: [
          ...GUIDES.map((g, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: g.definitionTerm,
            url: `${SITE_URL}${g.path}`
          })),
          ...EDITORIAL_GUIDES.map((eg, idx) => ({
            "@type": "ListItem",
            position: GUIDES.length + idx + 1,
            name: eg.quickTerm,
            url: `${SITE_URL}${eg.path}`
          }))
        ]
      }
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" }
    ])
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <GuidesHubClient />
    </>
  );
}
