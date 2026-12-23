import Image from "next/image";
import Link from "next/link";
import { LEGAL_ENTITY } from "@/lib/legal";
import { SUPPORT_EMAIL, SUPPORT_PHONE_DISPLAY, TEL_URL, WHATSAPP_URL } from "@/lib/seo";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/stores";

export function Footer() {
  return (
    <footer className="relative z-10 bg-[#E8E3FF] pb-24 pt-10 text-slate-900 transition-colors md:pb-14 md:pt-12">
      <div className="section-max">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/v12/logo.webp"
                alt="LifeWise"
                width={32}
                height={32}
                className="h-8 w-8 rounded-[9px]"
              />
              <span className="font-display text-xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                LifeWise
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              LifeWise: Your Smart Life Assistant. Medicines, bills, Autopilot EMIs, insurance,
              family money and consent-based location in one calm hub, developed by{" "}
              <a
                href={LEGAL_ENTITY.companyWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#5B3FE4] underline-offset-2 hover:underline dark:text-white"
              >
                Axoryte Infosoft
              </a>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-slate-900 shadow-sm transition hover:-translate-y-0.5 dark:bg-slate-800 dark:text-white"
              >
                Google Play
              </a>
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-slate-900 shadow-sm transition hover:-translate-y-0.5 dark:bg-slate-800 dark:text-white"
              >
                App Store
              </a>
              <Link
                href="/get"
                className="inline-flex min-h-[36px] items-center rounded-full bg-[#5B3FE4] px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:-translate-y-0.5"
              >
                QR Download
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white">
              Explore
            </h2>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              <li><Link href="/features" className="block py-0.5 hover:text-[#5B3FE4]">All 20 Modules</Link></li>
              <li><Link href="/how-it-works" className="block py-0.5 hover:text-[#5B3FE4]">How It Works</Link></li>
              <li><Link href="/who-its-for" className="block py-0.5 hover:text-[#5B3FE4]">Who It Is For</Link></li>
              <li><Link href="/use-cases" className="block py-0.5 hover:text-[#5B3FE4]">Use Cases</Link></li>
              <li><Link href="/compare" className="block py-0.5 hover:text-[#5B3FE4]">Compare Apps</Link></li>
              <li><Link href="/pricing" className="block py-0.5 hover:text-[#5B3FE4]">Pricing</Link></li>
              <li><Link href="/faq" className="block py-0.5 hover:text-[#5B3FE4]">FAQ</Link></li>
              <li><Link href="/demo" className="block py-0.5 hover:text-[#5B3FE4]">Demo Video</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white">
              Guides &amp; Features
            </h2>
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              <Link href="/guides" className="col-span-2 block py-0.5 font-semibold text-[#5B3FE4] dark:text-[#C4B5FD]">
                All 10 Guides Hub &#8594;
              </Link>
              <Link href="/autopilot" className="block py-0.5 hover:text-[#5B3FE4]">Autopilot &amp; EMIs</Link>
              <Link href="/family-hub" className="block py-0.5 hover:text-[#5B3FE4]">Family Hub</Link>
              <Link href="/medicine-reminders" className="block py-0.5 hover:text-[#5B3FE4]">Medicines</Link>
              <Link href="/family-money" className="block py-0.5 hover:text-[#5B3FE4]">Family Money</Link>
              <Link href="/wiseai" className="block py-0.5 hover:text-[#5B3FE4]">WiseAI Chat</Link>
              <Link href="/family-safety" className="block py-0.5 hover:text-[#5B3FE4]">Family Safety</Link>
              <Link href="/insurance-vault" className="block py-0.5 hover:text-[#5B3FE4]">Insurance Vault</Link>
              <Link href="/life-score" className="block py-0.5 hover:text-[#5B3FE4]">Life Score</Link>
              <Link href="/family-trips" className="block py-0.5 hover:text-[#5B3FE4]">Family Trips</Link>
              <Link href="/nri-parents-care" className="block py-0.5 hover:text-[#5B3FE4]">NRI Parent Care</Link>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white">
              Company &amp; Support
            </h2>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              <li><Link href="/about" className="block py-0.5 hover:text-[#5B3FE4]">About LifeWise</Link></li>
              <li><Link href="/security" className="block py-0.5 hover:text-[#5B3FE4]">Security &amp; Privacy</Link></li>
              <li><Link href="/glossary" className="block py-0.5 hover:text-[#5B3FE4]">Glossary</Link></li>
              <li><Link href="/contact" className="block py-0.5 hover:text-[#5B3FE4]">Contact Us</Link></li>
              <li><Link href="/support" className="block py-0.5 hover:text-[#5B3FE4]">India Support</Link></li>
              <li><Link href="/docs" className="block py-0.5 hover:text-[#5B3FE4]">API &amp; Agent Docs</Link></li>
              <li>
                <a href={`mailto:${SUPPORT_EMAIL}`} className="block py-0.5 font-semibold text-slate-800 hover:text-[#5B3FE4] dark:text-slate-200">
                  {SUPPORT_EMAIL}
                </a>
              </li>
              <li>
                <a href={TEL_URL} className="block py-0.5 hover:text-[#5B3FE4]">
                  {SUPPORT_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="block py-0.5 font-semibold text-[#065F46] hover:underline dark:text-emerald-300">
                  WhatsApp Care Desk
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-900/10 pt-5 text-xs text-slate-600 dark:border-white/10 dark:text-slate-400">
          <p>
            © 2026-27 LifeWise. Developed by{" "}
            <a
              href={LEGAL_ENTITY.companyWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#5B3FE4] underline-offset-2 hover:underline"
            >
              Axoryte Infosoft
            </a>
            . Made in India. Not affiliated with US insurance entities of a similar name.
          </p>
          <div className="flex flex-wrap items-center gap-4 font-semibold">
            <Link href="/privacy-policy" className="hover:text-[#5B3FE4]">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-[#5B3FE4]">Terms of Service</Link>
            <Link href="/security" className="hover:text-[#5B3FE4]">Security</Link>
            <a href="https://x.com/lifewiseeapp" target="_blank" rel="noopener noreferrer" className="hover:text-[#5B3FE4]">X</a>
            <a href="https://www.instagram.com/lifewiseapp/" target="_blank" rel="noopener noreferrer" className="hover:text-[#5B3FE4]">Instagram</a>
            <a href="https://www.youtube.com/@LifeWiseApp" target="_blank" rel="noopener noreferrer" className="hover:text-[#5B3FE4]">YouTube</a>
            <a href="https://discord.gg/XFzhXWBan" target="_blank" rel="noopener noreferrer" className="hover:text-[#5B3FE4]">Discord</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
