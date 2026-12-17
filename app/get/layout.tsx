import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Download LifeWise: Your Smart Life Assistant",
  description:
    "Download LifeWise: Your Smart Life Assistant on iPhone or Android for medicines, bills, health & family routines.",
  robots: { index: false, follow: false },
  alternates: {
    canonical: `${SITE_URL}/get`
  }
};

/**
 * Standalone layout for /get  inherits <html> + theme-init script from the
 * root layout automatically (Next.js App Router nesting), but skips Navbar
 * and Footer so mobile users never see any flash before being redirected.
 */
export default function GetLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
