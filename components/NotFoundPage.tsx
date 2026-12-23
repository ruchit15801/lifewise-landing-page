import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Home, LifeBuoy } from "lucide-react";
import { LwIcon, type LwIconName, type LwIconTone } from "@/components/v12/LwIcon";
import { LEGAL_ENTITY } from "@/lib/legal";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/stores";

const DESTINATIONS: {
  href: string;
  title: string;
  body: string;
  icon: LwIconName;
  tone: LwIconTone;
}[] = [
  {
    href: "/features",
    title: "All 20 Modules",
    body: "Medicines, bills, Autopilot, vault and routines in Family Hub.",
    icon: "pill",
    tone: "v"
  },
  {
    href: "/guides",
    title: "Guides & Calculators",
    body: "Live Safe to Spend, Loan Killer and multi-language playbooks.",
    icon: "book",
    tone: "a"
  },
  {
    href: "/pricing",
    title: "Pricing Plans",
    body: "Start free forever. Upgrade when your family needs more.",
    icon: "wallet",
    tone: "g"
  },
  {
    href: "/support",
    title: "India Support",
    body: "Reach LifeWise India care via WhatsApp, email or phone.",
    icon: "bell",
    tone: "b"
  }
];

export function NotFoundPage() {
  return (
    <main
      id="main-content"
      className="relative overflow-x-clip pb-16 pt-28 sm:pb-20 sm:pt-32"
      style={{
        background:
          "linear-gradient(180deg, rgba(246,247,251,0) 72%, #E8E3FF 100%), radial-gradient(60% 60% at 15% 15%, rgba(255,95,162,0.14), transparent 65%), radial-gradient(60% 60% at 85% 20%, rgba(124,92,255,0.16), transparent 65%), linear-gradient(180deg, #F6F7FB, #F6F7FB)"
      }}
    >
      <div className="v12-wrap text-center">
        <div className="mx-auto mb-5 flex flex-col items-center gap-3">
          <Image
            src="/v12/logo.webp"
            alt="LifeWise"
            width={64}
            height={64}
            priority
            className="h-16 w-16 rounded-2xl object-contain shadow-[0_14px_30px_-10px_rgba(91,63,228,0.45)]"
          />
          <span className="pillb">
            <span className="h-2 w-2 rounded-full bg-[#5B3FE4]" aria-hidden />
            404 · Page not found
          </span>
        </div>

        <p
          aria-hidden
          className="font-display v12-grad-text text-[clamp(88px,16vw,150px)] font-extrabold leading-none tracking-[-0.06em]"
        >
          404
        </p>

        <h1 className="mt-2 font-display text-[clamp(28px,4.6vw,48px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[var(--ink)]">
          This page is not in LifeWise.
        </h1>
        <p className="mx-auto mt-3.5 max-w-[580px] text-base leading-relaxed text-[var(--mute)] sm:text-lg">
          The link may be broken or moved. You are still on the official{" "}
          <strong className="font-semibold text-[var(--ink)]">
            LifeWise: Your Smart Life Assistant
          </strong>{" "}
          website by{" "}
          <a
            href={LEGAL_ENTITY.companyWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#5B3FE4] hover:underline"
          >
            Axoryte Infosoft
          </a>
          .
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn-primary">
            <Home className="h-4 w-4" aria-hidden />
            <span>Back to home</span>
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link href="/support" className="btn-secondary">
            <LifeBuoy className="h-4 w-4" aria-hidden />
            <span>Contact support</span>
          </Link>
        </div>

        <div className="mx-auto mt-10 grid max-w-[920px] grid-cols-1 gap-4 text-left sm:grid-cols-2">
          {DESTINATIONS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="v12-card group flex items-start gap-4 p-5 transition-transform duration-200 hover:-translate-y-0.5 sm:p-6"
            >
              <LwIcon name={item.icon} tone={item.tone} size="md" />
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-base font-extrabold text-[var(--ink)] group-hover:text-[#5B3FE4]">
                  {item.title}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-[var(--mute)]">
                  {item.body}
                </p>
                <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-[#5B3FE4]">
                  Open <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div
          className="mx-auto mt-8 max-w-[920px] rounded-[28px] border border-[var(--line)] px-6 py-5 text-sm shadow-sm sm:px-8"
          style={{ background: "linear-gradient(160deg, var(--vsoft), #ffffff 80%)" }}
        >
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:text-left">
            <p className="font-medium text-[var(--mute)]">
              <strong className="font-bold text-[var(--ink)]">Looking for the app?</strong>{" "}
              LifeWise: Your Smart Life Assistant is free on Android &amp; iPhone.
            </p>
            <div className="flex shrink-0 flex-wrap items-center justify-center gap-2.5">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary min-h-[42px] px-5 text-xs"
              >
                <span>Google Play</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary min-h-[42px] px-5 text-xs"
              >
                <span>App Store</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
