import { SITE_URL } from "@/lib/seo";

/**
 * Every public, indexable URL for lifewiseee.com.
 * Update this file when adding new pages - sitemap.xml is generated from here.
 *
 * Homepage sections (#problems, #faq, #pricing, #download) live on `/` - do not add
 * hash URLs to the sitemap; Google indexes one URL per page.
 */
export type SitemapRoute = {
  path: string;
  label: string;
  changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority: number;
};

export const INDEXABLE_ROUTES: SitemapRoute[] = [
  {
    path: "/",
    label: "LifeWise: Your Smart Life Assistant | Official India app, Family Hub & reminders",
    changeFrequency: "weekly",
    priority: 1
  },
  {
    path: "/guides",
    label: "LifeWise Guides & Interactive Feature Library",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/autopilot",
    label: "LifeWise Autopilot: Safe to Spend Today, Bounce Shield & Loan Killer",
    changeFrequency: "weekly",
    priority: 0.95
  },
  {
    path: "/family-hub",
    label: "LifeWise Family Hub: 22 Member Modules",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/medicine-reminders",
    label: "Medicine Reminder App for Parents & Caregivers India",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/family-money",
    label: "Family Money Shared Khata & Safety Net Funds",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/wiseai",
    label: "WiseAI Bilingual Voice & Privacy-First Family Assistant",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/family-safety",
    label: "Family Safety, Consent Location, SOS & Wearables Sync",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/insurance-vault",
    label: "Family Document Vault, Insurance Coverage & RC/PUC Tracker",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/life-score",
    label: "Life Score, Smart Automation, 25 Custom Sounds & PDF Reports",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/family-trips",
    label: "Family Trips, IndiGo/Air India & IRCTC Live Countdown App",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/nri-parents-care",
    label: "NRI Remote Parent Care in India from USA, UK, UAE & Singapore",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/about",
    label: "About LifeWise & Axoryte Infosoft | Official India Family App",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/contact",
    label: "Contact LifeWise & Axoryte Infosoft | Email, WhatsApp & Phone",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/authors/ruchit-lukhi",
    label: "Ruchit Lukhi - Founder & Lead Architect at LifeWise",
    changeFrequency: "monthly",
    priority: 0.8
  },
  {
    path: "/support",
    label: "LifeWise Support & Contact India | Customer Care WhatsApp",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/docs",
    label: "LifeWise API & Agent Discovery Documentation",
    changeFrequency: "weekly",
    priority: 0.8
  },
  {
    path: "/privacy-policy",
    label: "LifeWise Privacy Policy - DPDP Act India",
    changeFrequency: "monthly",
    priority: 0.7
  },
  {
    path: "/terms-and-conditions",
    label: "LifeWise Terms and Conditions India",
    changeFrequency: "monthly",
    priority: 0.7
  }
];

export function absoluteUrl(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;
}
