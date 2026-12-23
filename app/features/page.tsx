import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { LwIcon } from "@/components/v12/LwIcon";
import { ShelfSectionV12 } from "@/components/v12/SetupAndShowcaseV12";
import {
  V12_MODULES,
  V12CtaBand,
  V12PageHead,
  V12QuickAnswer
} from "@/components/v12/V12PageLayout";
import { breadcrumbSchema, featureItemListSchema } from "@/lib/json-ld";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const TITLE = "20 Modules for Every Family Member | LifeWise Features";
const DESC =
  "Medicine tracking, Autopilot bills, insurance vault, Family Ledger, vehicles, routines and safety. Explore all 20 LifeWise modules per family member.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/features` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/features`,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESC,
    locale: "en_IN",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: TITLE }]
  }
};

export default function FeaturesPage() {
  return (
    <>
      <JsonLd
        data={[
          featureItemListSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Features", path: "/features" }
          ])
        ]}
      />
      <main id="main-content" className="overflow-x-clip">
        <V12PageHead
          crumb="Features"
          titleLead="20 modules."
          titleDark="One card per person."
          lead="Switch on only what each person needs. Here is everything LifeWise tracks, grouped the way Family Hub organises it."
        />

        <section className="v12-s pt-2">
          <div className="v12-wrap">
            <V12QuickAnswer
              question="What can LifeWise track?"
              answer="LifeWise: Your Smart Life Assistant includes 20 per-member modules across Care and body (8), Money and papers (5), Daily life (5), and Home and movement (2), allowing Indian households to switch on only what fits each parent, spouse, or child. In 2026 benchmarks, our Family Hub model separates bill schedules from Family Ledger expenses, routes missed doses to connected caregivers within 30 minutes, and protects vaults under India's DPDP Act 2023 safeguards with Free plans starting at Rs. 0 and annual Family tiers saving 37%."
            >
              <div className="no-scrollbar mt-5 overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-900">
                      <th className="py-2 pr-4 font-bold">Module Group</th>
                      <th className="px-3 py-2 font-bold">Modules</th>
                      <th className="pl-3 py-2 font-bold">Primary Capabilities</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <td className="py-2 pr-4 font-semibold text-slate-900">Care and body</td>
                      <td className="px-3 py-2 font-semibold text-[#5B3FE4]">8 modules</td>
                      <td className="pl-3 py-2">Medicines, refills, doctor visits, wearables sync, Emergency SOS, diet, fitness, wellness</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-semibold text-slate-900">Money and papers</td>
                      <td className="px-3 py-2 font-semibold text-[#9A3412]">5 modules</td>
                      <td className="pl-3 py-2">Bill management, insurance Quick Card, subscriptions, Family Ledger, encrypted vault</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-semibold text-slate-900">Daily life</td>
                      <td className="px-3 py-2 font-semibold text-[#065F46]">5 modules</td>
                      <td className="pl-3 py-2">Daily routines, check-ins, family trips, study plans, custom modules</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-semibold text-slate-900">Home and movement</td>
                      <td className="px-3 py-2 font-semibold text-[#1D4ED8]">2 modules</td>
                      <td className="pl-3 py-2">Vehicle RC, insurance &amp; PUC tracking, home AMC &amp; service reminders</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-slate-600">
                Verified in 2026 against live production listings on{" "}
                <a href="https://play.google.com/store/apps/details?id=com.lifewise" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#5B3FE4] hover:underline">
                  Google Play [1]
                </a>{" "}
                and the{" "}
                <a href="https://apps.apple.com/us/app/lifewise-smart-life-assistant/id6803865970" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#5B3FE4] hover:underline">
                  Apple App Store [2]
                </a>.
              </p>
            </V12QuickAnswer>
          </div>
        </section>

        <ShelfSectionV12 />

        <section className="v12-s">
          <div className="v12-wrap grid gap-6 md:grid-cols-2">
            {V12_MODULES.map((grp, gi) => (
              <div key={grp.group} className="v12-card p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <LwIcon
                    name={["pill", "wallet", "cal", "home"][gi] as "pill" | "wallet" | "cal" | "home"}
                    tone={["v", "a", "g", "b"][gi] as "v" | "a" | "g" | "b"}
                    size="md"
                  />
                  <div>
                    <h2 className="font-display text-xl font-extrabold text-slate-950">
                      {grp.group}
                    </h2>
                    <span className="text-xs font-bold text-[var(--mute)]">{grp.count}</span>
                  </div>
                </div>

                <ul className="mt-5 divide-y divide-[var(--line)]">
                  {grp.items.map((mod) => (
                    <li key={mod.name} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                      <LwIcon name={mod.icon} tone={mod.tone} size="sm" />
                      <div className="min-w-0">
                        <b className="block text-sm font-extrabold text-slate-950">{mod.name}</b>
                        <span className="text-xs text-[var(--mute)]">{mod.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <V12CtaBand />
      </main>
    </>
  );
}
