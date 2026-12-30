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
    label: "LifeWise Family Hub: 24 Member Modules",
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
    path: "/guides/safe-to-spend-family-budget-guide",
    label: "Safe-to-Spend Calculator & Family Budget Guide India",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/guides/private-family-document-vault-india-guide",
    label: "Private Family Document Vault India: Aadhaar, PAN & Insurance",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/guides/monthly-bill-emi-reminder-guide-india",
    label: "Monthly Bill & EMI Reminder Guide for Indian Families",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/guides/nri-guide-manage-parents-medicines-bills-india",
    label: "NRI Guide: Manage Parents' Medicines, Bills & Docs in India",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/guides/parents-medicine-reminder-guide",
    label: "Parents' Medicine Reminder Guide India with Caregiver Alerts",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/features",
    label: "All 24 LifeWise Modules & Features Shelf",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/how-it-works",
    label: "How LifeWise Works: 3-Step Family Setup",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/who-its-for",
    label: "Who LifeWise Is For: Parents, Seniors & Caregivers",
    changeFrequency: "weekly",
    priority: 0.8
  },
  {
    path: "/use-cases",
    label: "LifeWise Use Cases: NRI Parents, Joint Bills & Trips",
    changeFrequency: "weekly",
    priority: 0.8
  },
  {
    path: "/compare",
    label: "LifeWise vs Reminder App, Expense Tracker & WhatsApp",
    changeFrequency: "weekly",
    priority: 0.8
  },
  {
    path: "/pricing",
    label: "LifeWise Pricing: Free, Starter ₹99, Family ₹199, Pro ₹499",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/faq",
    label: "LifeWise FAQ: Answers About Family Hub & Plans",
    changeFrequency: "weekly",
    priority: 0.9
  },
  {
    path: "/security",
    label: "LifeWise Security, Permissions & Data Table",
    changeFrequency: "weekly",
    priority: 0.8
  },
  {
    path: "/glossary",
    label: "LifeWise Plain-Language Glossary",
    changeFrequency: "monthly",
    priority: 0.8
  },
  {
    path: "/about",
    label: "About LifeWise & Axoryte Infosoft | Official India Family App",
    changeFrequency: "weekly",
    priority: 0.9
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
    path: "/get",
    label: "Download LifeWise App on Android, iPhone & QR Install",
    changeFrequency: "weekly",
    priority: 0.85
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
