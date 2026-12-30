import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Download LifeWise App on Android & iPhone",
  description:
    "Install LifeWise: Your Smart Life Assistant on Google Play or Apple App Store. Manage medicines, Autopilot Safe to Spend, bills & Family Hub free.",
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${SITE_URL}/get`
  },
  openGraph: {
    title: "Download LifeWise App on Android & iPhone",
    description:
      "Install LifeWise: Your Smart Life Assistant on Google Play or Apple App Store for medicines, Autopilot EMIs, bills & Family Hub.",
    url: `${SITE_URL}/get`,
    type: "website",
    locale: "en_IN",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: "Download LifeWise: Your Smart Life Assistant" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Download LifeWise App on Android & iPhone",
    description:
      "Install LifeWise: Your Smart Life Assistant on Google Play or Apple App Store for medicines, Autopilot EMIs, bills & Family Hub."
  }
};

/**
 * Standalone layout for /get inherits <html> + theme-init script from the
 * root layout automatically (Next.js App Router nesting), keeping QR scans fast
 * while remaining indexable on /get.
 */
export default function GetLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
