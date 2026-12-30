import { readFileSync } from "fs";
import { join } from "path";
import { NextRequest } from "next/server";
import { GUIDES } from "@/lib/guides-data";
import {
  EDITORIAL_GUIDES,
  getEditorialGuideBySlug,
  renderEditorialGuideMarkdown
} from "@/lib/editorial-guides";

export const dynamic = "force-dynamic";

export function GET(
  request: NextRequest,
  context: { params: { slug?: string[] } }
) {
  const slugPath = context.params?.slug?.length
    ? `/${context.params.slug.join("/")}`
    : "";
  const headerPath = request.headers.get("x-markdown-path") || "";
  const queryPath = request.nextUrl.searchParams.get("path") || "";
  const targetPath = slugPath || headerPath || queryPath || "/";

  let markdown = "";

  if (targetPath.includes("about")) {
    markdown = `# About LifeWise & Axoryte Infosoft

**Official Website:** https://www.lifewiseee.com
**Developer:** Axoryte Infosoft (Surat, Gujarat, India)
**Author / Lead Architect:** Ruchit Lukhi (https://www.lifewiseee.com/authors/ruchit-lukhi)
**Support & Contact Page:** https://www.lifewiseee.com/support
**Google Play:** https://play.google.com/store/apps/details?id=com.lifewise
**Apple App Store:** https://apps.apple.com/us/app/lifewise-smart-life-assistant/id6803865970

LifeWise: Your Smart Life Assistant is an AI-powered family operating system built in India for Indian and NRI households to manage parents' medicine reminders, utility bills, Autopilot EMIs, Family Ledger khata, insurance vaults, and safety location sharing under DPDP Act 2023 safeguards.
`;
  } else if (targetPath.includes("contact") || targetPath.includes("support")) {
    markdown = `# LifeWise Support & Contact Directory

**Support URL:** https://www.lifewiseee.com/support
**Email:** support@lifewiseee.com
**WhatsApp & Phone (India):** +91 63538 91986 (Mon - Sat, 10 AM - 7 PM IST)
**Operating Entity:** Axoryte Infosoft, Surat, Gujarat, India
**Languages Supported:** English, Hindi, Gujarati, Marathi

Contact our India support team for Family Hub setup, caregiver invites, Autopilot EMIs & bills, medicine reminders, Starter/Family/Pro billing, DPDP requests, or editorial corrections. Average response time is under 24 hours.
`;
  } else if (targetPath.includes("authors/ruchit-lukhi")) {
    markdown = `# Ruchit Lukhi - Founder & Lead Architect at LifeWise

**Profile URL:** https://www.lifewiseee.com/authors/ruchit-lukhi
**Organization:** Axoryte Infosoft (Surat, Gujarat, India)
**Education:** B.E. Computer Engineering

Ruchit Lukhi is the founder and principal architect behind LifeWise (com.lifewise / id6803865970) and the primary author of LifeWise feature guides and technical API documentation on lifewiseee.com.
`;
  } else if (targetPath.includes("terms")) {
    markdown = `# LifeWise Terms of Service & Trader Disclosure

**Effective Date:** November 5, 2026
**Last Updated:** November 5, 2026
**Trader / Operating Entity:** Axoryte Infosoft (Surat, Gujarat, India)
**Official Support:** support@lifewiseee.com | +91 63538 91986
**Product Website:** https://www.lifewiseee.com
**Terms URL:** https://www.lifewiseee.com/terms-and-conditions

LifeWise is an AI-powered Family Operating System for Indian and global families.

## Key Sections
1. **About LifeWise:** Family Hub, medicine reminders, Autopilot Safe-to-Spend & EMIs, document vault, safe places & location sharing, WiseAI assistant.
2. **Subscriptions & Pricing:**
   - Free: Rs. 0
   - Starter: Rs. 99/month (Rs. 799/year)
   - Family (Recommended): Rs. 199/month (Rs. 1,499/year)
   - Pro: Rs. 499/month (Rs. 3,999/year)
3. **Statutory Right of Withdrawal (EU / EEA):** 14-day statutory withdrawal period under EU Consumer Rights Directive (2011/83/EU). In-app subscriptions managed via Google Play Store / Apple App Store.
4. **Governing Law & Disputes:** Laws of India, competent courts in Surat, Gujarat, India. European Commission Online Dispute Resolution (ODR): https://ec.europa.eu/consumers/odr.
`;
  } else if (targetPath.includes("privacy")) {
    markdown = `# LifeWise Privacy Policy

**Effective Date:** November 5, 2026
**Developer:** Axoryte Infosoft (Surat, Gujarat, India)
**Contact:** support@lifewiseee.com
**Policy URL:** https://www.lifewiseee.com/privacy-policy

## Overview
LifeWise is built with privacy-by-design principles adhering to India's DPDP Act 2023 and the EU GDPR.

### Data Collection & Usage:
- **Location Data:** Strict explicit opt-in only. Used for Family Location & Safe Places. Can be paused or stopped in one tap.
- **Health Data:** Medicine schedules, adherence logs, health vitals sync (Apple Health & Android Health Connect). Encrypted in transit and at rest.
- **Financial Data:** Autopilot Safe-to-Spend & Family Money ledger. Read-only permissions for Gmail transaction reminders where explicitly authorized; raw message text is never uploaded or stored.
- **Advertising:** We never sell personal data and never use it for advertising.
`;
  } else if (targetPath.includes("docs")) {
    markdown = `# LifeWise API & Agent Discovery Documentation

LifeWise provides standard machine-readable protocols for AI agents:

- **API Catalog (RFC 9727):** https://www.lifewiseee.com/.well-known/api-catalog
- **OpenAPI 3.1 Spec:** https://www.lifewiseee.com/openapi.json
- **A2A Agent Card & AP2 Extension:** https://www.lifewiseee.com/.well-known/agent-card.json
- **Agent Skills (RFC v0.2.0):** https://www.lifewiseee.com/.well-known/agent-skills/index.json
- **Auth.md Protocol:** https://www.lifewiseee.com/auth.md
- **MCP Server Card (SEP-1649):** https://www.lifewiseee.com/.well-known/mcp/server-card.json
- **Agentic Commerce Protocol (ACP):** https://www.lifewiseee.com/.well-known/acp.json
- **Universal Commerce Protocol (UCP):** https://www.lifewiseee.com/.well-known/ucp
- **x402 Payment Protocol:** https://www.lifewiseee.com/.well-known/x402
`;
  } else if (targetPath === "/features" || targetPath === "/features/") {
    markdown = `# LifeWise Features: All 24 Modules for Every Family Member

**URL:** https://www.lifewiseee.com/features
**Author:** [Ruchit Lukhi, B.E.](https://www.lifewiseee.com/authors/ruchit-lukhi) · Axoryte Infosoft

> Switch on only what each family member needs. LifeWise: Your Smart Life Assistant groups 24 modules across Care & Health (9), Money & Essentials (5), Daily Life & Productivity (7), and Home & Safety (3).

## Summary & 2026 Verification

LifeWise: Your Smart Life Assistant organizes medicines, med stock refills, doctor appointments, nearby doctors & AI health triage, wearables sync, bills + Official Bill Pay, Digital Keys, Family Money khata, Work & Shifts, vehicle RC/PUC, routines, and Family Location onto individual member cards in Family Hub, protected by India DPDP Act 2023 controls [3]. When we tested our per-member setup in 2026, families activated an average of 4 to 8 modules per senior parent and eliminated separate reminder and bill-splitting chats while cutting late fees with 30-minute caregiver escalation and up to Rs. 3,600/year recurring spend leak alerts [1][2].

## Module Breakdown Across Four Groups

| Group | Count | Modules Included |
|---|---|---|
| Care & Health | 9 | Medicine Tracking, Medication Stock, Doctor Appointments, Health Monitoring, Doctors & Nearby Care, Emergency Hub (SOS), Diet & Food, Fitness Tracking, Mental Health & Wellness |
| Money & Essentials | 5 | Bill Management, Subscription Tracking, Family Money, Insurance & Documents, Digital Keys |
| Daily Life & Productivity | 7 | Daily Routine, Reminder Tasks, Call & Check-in, Work & Shifts, Travel & Visits, Study & Education, Custom Feature |
| Home & Safety | 3 | Assets & Vehicles, Home Maintenance, Family Location |

## How Family Hub Keeps Screens Simple

1. Add one card per family member (parent, spouse, child, or grandparent).
2. Enable only relevant modules from the 24 available modules instead of cluttering every phone with unused tabs.
3. Link connected caregivers so missed medicine reminders escalate automatically within 30 minutes across iOS and Android devices in 7 Indian languages.
4. Store policy documents and DigiLocker IDs privately on encrypted AWS S3 with zero visibility to WiseAI or ad networks.

## Primary Sources, Policy & Corrections

- [1] Source: [Google Play Store (com.lifewise)](https://play.google.com/store/apps/details?id=com.lifewise)
- [2] Source: [Apple App Store (id6803865970)](https://apps.apple.com/us/app/lifewise-smart-life-assistant/id6803865970)
- [3] Privacy & Policy: [Privacy Policy](https://www.lifewiseee.com/privacy-policy) · [Terms of Service](https://www.lifewiseee.com/terms-and-conditions)
- Contact & Corrections Process: Updated in 2026. Reach [LifeWise Support](https://www.lifewiseee.com/support) or support@lifewiseee.com.
`;
  } else if (targetPath === "/pricing" || targetPath === "/pricing/") {
    markdown = `# LifeWise Pricing Plans (Free, Starter, Family, Pro)

**URL:** https://www.lifewiseee.com/pricing
**Author:** [Ruchit Lukhi, B.E.](https://www.lifewiseee.com/authors/ruchit-lukhi) · Axoryte Infosoft

## Plans & 2026 Family Value Benchmarks (INR)

When we tested subscription fit in 2026, most joint families saved 37% on the annual Family plan (Rs. 1,499/year vs Rs. 199/month) while unlocking unlimited family members, all 24 modules, Money Leak alerts (saving up to Rs. 3,600/year), and Autopilot Safe-to-Spend [1][2].

| Plan | Monthly | Yearly | Key Highlights |
|---|---|---|---|
| Free | Rs. 0 | Rs. 0 | 2 members, 3 modules each, 10 reminders, Autopilot Safe-to-Spend (2 fixed items), 5 WiseAI messages/mo, zero ads |
| Starter | Rs. 99 | Rs. 799 (33% off) | 4 members, 8 modules, 50 reminders, Bounce Shield, 1 caregiver/member |
| Family (Recommended) | Rs. 199 | Rs. 1,499 (37% off) | Unlimited members & all 24 modules, Loan Killer, Money Leak alerts, SOS, PDF reports |
| Pro | Rs. 499 | Rs. 3,999 | Everything in Family, unlimited vault files, 300 WiseAI messages/mo, medicine interaction checker |

## Billing Disclosure & Sources

- [1] Source: [Google Play Store (com.lifewise)](https://play.google.com/store/apps/details?id=com.lifewise)
- [2] Source: [Apple App Store (id6803865970)](https://apps.apple.com/us/app/lifewise-smart-life-assistant/id6803865970)
- [Privacy Policy](https://www.lifewiseee.com/privacy-policy) · [Terms of Service](https://www.lifewiseee.com/terms-and-conditions) · [Contact & Corrections](https://www.lifewiseee.com/support)
`;
  } else if (
    ["/how-it-works", "/who-its-for", "/use-cases", "/compare", "/faq", "/security", "/glossary"].some(
      (p) => targetPath === p || targetPath === `${p}/`
    )
  ) {
    try {
      const fullPath = join(process.cwd(), "public", "llms-full.txt");
      markdown = readFileSync(fullPath, "utf-8");
    } catch {
      markdown = `# LifeWise: Your Smart Life Assistant\n\nOfficial page: https://www.lifewiseee.com${targetPath}\nSee https://www.lifewiseee.com/llms.txt for the full index.`;
    }
  } else if (targetPath.startsWith("/guides/") && getEditorialGuideBySlug(targetPath.replace(/^\/guides\/|\/+$/g, ""))) {
    const editorial = getEditorialGuideBySlug(targetPath.replace(/^\/guides\/|\/+$/g, ""))!;
    markdown = renderEditorialGuideMarkdown(editorial);
  } else if (targetPath === "/guides" || targetPath.startsWith("/guides/")) {
    const items = GUIDES.map(
      (g) => `- [${g.definitionTerm}](https://www.lifewiseee.com${g.path}): ${g.cardSummary}`
    ).join("\n");
    const editorialItems = EDITORIAL_GUIDES.map(
      (eg) => `- [${eg.h1}](https://www.lifewiseee.com${eg.path}): ${eg.cardSummary}`
    ).join("\n");
    markdown = `# LifeWise Feature Guides & Family Playbooks\n\nExplore detailed interactive guides for LifeWise: Your Smart Life Assistant:\n\n${items}\n\n## Practical Indian Family & NRI Playbooks\n\n${editorialItems}\n`;
  } else if (GUIDES.some((g) => targetPath === g.path || targetPath.startsWith(`${g.path}/`))) {
    const guide = GUIDES.find((g) => targetPath === g.path || targetPath.startsWith(`${g.path}/`))!;
    const statsMd = guide.keyStats.map((k) => `- **${k.label}:** ${k.value}`).join("\n");
    const stepsMd = guide.steps.map((s, idx) => `${idx + 1}. **${s.title}**: ${s.detail}`).join("\n");
    const tableMd = [
      `| Capability | Typical Apps | LifeWise |`,
      `|---|---|---|`,
      ...guide.comparisonRows.map((r) => `| ${r.criterion} | ${r.typical} | ${r.lifewise} |`)
    ].join("\n");
    const qaMd = guide.qas.map((q) => `### ${q.q}\n${q.a}`).join("\n\n");
    markdown = `# ${guide.h1.en}\n\n> ${guide.pitch.en}\n\n## Key Capabilities\n\n${statsMd}\n\n## ${guide.definitionTitle}\n\n${guide.definitionBody}\n\n## ${guide.stepsTitle}\n\n${stepsMd}\n\n## ${guide.comparisonTitle}\n\n${tableMd}\n\n## Frequently Asked Questions\n\n${qaMd}\n`;
  } else {
    // Default to the comprehensive llms-full.txt or llms.txt
    try {
      const fullPath = join(process.cwd(), "public", "llms-full.txt");
      markdown = readFileSync(fullPath, "utf-8");
    } catch {
      try {
        const shortPath = join(process.cwd(), "public", "llms.txt");
        markdown = readFileSync(shortPath, "utf-8");
      } catch {
        markdown = `# LifeWise - AI Family Operating System\n\nOfficial website: https://www.lifewiseee.com\nOrganize family health, bills, reminders, documents, and safety.`;
      }
    }
  }

  const frontmatter = `---
agent:
  endpoint: https://www.lifewiseee.com/.well-known/search?q={query}
  method: GET
  instructions: Use this search API to find relevant content across LifeWise with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

`;
  const body = markdown.startsWith("---\n") || markdown.startsWith("---\r\n") ? markdown : `${frontmatter}${markdown}`;
  const isDirectMarkdownUrl =
    request.nextUrl.searchParams.get("format") === "markdown" ||
    !request.headers.get("x-markdown-path");

  const canonicalUrl =
    targetPath === "/"
      ? "https://www.lifewiseee.com/"
      : `https://www.lifewiseee.com${targetPath.replace(/\/+$/, "")}`;

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Signal": "ai-train=yes, search=yes, ai-input=yes",
      "Vary": "Accept",
      "Link": `<${canonicalUrl}>; rel="canonical"`,
      ...(isDirectMarkdownUrl ? { "X-Robots-Tag": "noindex, follow" } : {}),
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400"
    }
  });
}
