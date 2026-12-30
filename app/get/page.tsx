"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  buildGetAppUrl,
  buildStoreUrl,
  detectPlatform,
  qrCodeUrl,
  readUtmParams
} from "@/lib/store-links";
import { trackCtaClick, trackStoreRedirect } from "@/lib/analytics";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/stores";

type QrMode = "auto" | "android" | "ios";

const QR_MODES: { id: QrMode; label: string; caption: string; hint: string }[] = [
  {
    id: "auto",
    label: "Auto",
    caption: "Android & iPhone (Auto)",
    hint: "Scan with your phone camera to open Play Store or App Store automatically."
  },
  {
    id: "android",
    label: "Android",
    caption: "Google Play Store QR",
    hint: "Direct scan to LifeWise (com.lifewise) on Google Play."
  },
  {
    id: "ios",
    label: "iPhone",
    caption: "Apple App Store QR",
    hint: "Direct scan to LifeWise: Smart Life Assistant on App Store."
  }
];

export default function GetPage() {
  const [utm, setUtm] = useState<Record<string, string>>({});
  const [deviceOs, setDeviceOs] = useState<"ios" | "android" | null>(null);
  const [qrMode, setQrMode] = useState<QrMode>("auto");

  useEffect(() => {
    const params = readUtmParams();
    setUtm(params);
    const searchParams = new URLSearchParams(window.location.search);
    const shouldAutoRedirect = searchParams.get("auto") === "1";
    const ua = navigator.userAgent || "";
    const isCrawler = /bot|crawl|spider|slurp|mediapartners|lighthouse/i.test(ua);
    const detected = detectPlatform(ua);

    if (detected === "ios" || detected === "android") {
      setDeviceOs(detected);
      if (shouldAutoRedirect && !isCrawler) {
        trackStoreRedirect(detected, "get");
        window.location.replace(buildStoreUrl(detected, params));
      }
    }
  }, []);

  const hasUtm = Object.keys(utm).length > 0;
  const iosUrl = useMemo(
    () => (hasUtm ? buildStoreUrl("ios", utm) : APP_STORE_URL),
    [hasUtm, utm]
  );
  const androidUrl = useMemo(
    () => (hasUtm ? buildStoreUrl("android", utm) : PLAY_STORE_URL),
    [hasUtm, utm]
  );
  const autoQrUrl = useMemo(() => buildGetAppUrl(utm, true), [utm]);

  const staticQrSrc =
    qrMode === "android"
      ? "/qr/download-android.svg"
      : qrMode === "ios"
        ? "/qr/download-ios.svg"
        : "/qr/download-auto.svg";

  const qrTargetUrl =
    qrMode === "android" ? androidUrl : qrMode === "ios" ? iosUrl : autoQrUrl;
  const qrSrc = hasUtm ? qrCodeUrl(qrTargetUrl, 240) : staticQrSrc;
  const activeQrMeta = QR_MODES.find((m) => m.id === qrMode) ?? QR_MODES[0];

  return (
    <main
      id="main-content"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-x-clip px-5 pb-14 pt-28 text-center"
    >
      <div aria-hidden className="v12-canvas-glow pointer-events-none fixed inset-0 -z-10" />

      <div className="v12-card grid w-full max-w-3xl items-center gap-7 p-6 sm:p-9 md:grid-cols-[1.15fr_0.85fr] md:text-left">
        <div className="flex flex-col items-center md:items-start">
          <div className="flex items-center gap-3.5">
            <Image
              src="/v12/logo.webp"
              alt="LifeWise"
              width={64}
              height={64}
              priority
              className="h-16 w-16 rounded-2xl shadow-md"
            />
            <span className="v12-pill-eyebrow">Official App Download</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-4xl dark:text-white">
            Download <span className="v12-grad-text">LifeWise</span>
          </h1>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Your Smart Life Assistant: medicines, Autopilot Safe to Spend, bills &amp; family in one place.
          </p>

          <div className="mt-6 flex w-full flex-col gap-3">
            <a
              href={iosUrl}
              id="btn-appstore"
              aria-label="Download LifeWise on the App Store"
              onClick={() => {
                trackCtaClick("get", "ios");
                trackStoreRedirect("ios", "get");
              }}
              className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-[#F6F7FB] px-5 py-4 text-slate-950 transition hover:-translate-y-0.5 hover:border-[#5B3FE4]/40 hover:bg-white hover:shadow-sm dark:border-white/10 dark:bg-slate-900 dark:text-white"
            >
              <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <span className="flex flex-col text-left">
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Download on the
                </span>
                <span className="font-display text-base font-extrabold">App Store</span>
              </span>
              <span className="ml-auto text-xs font-semibold text-slate-500">
                {deviceOs === "ios" ? "Recommended · iPhone" : "iPhone"}
              </span>
            </a>

            <a
              href={androidUrl}
              id="btn-playstore"
              aria-label="Get LifeWise on Google Play"
              onClick={() => {
                trackCtaClick("get", "android");
                trackStoreRedirect("android", "get");
              }}
              className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-[#F6F7FB] px-5 py-4 text-slate-950 transition hover:-translate-y-0.5 hover:border-[#5B3FE4]/40 hover:bg-white hover:shadow-sm dark:border-white/10 dark:bg-slate-900 dark:text-white"
            >
              <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M3.18 23.76c.32.18.68.22 1.04.1l11.8-6.81-2.56-2.56-10.28 9.27z" fill="#EA4335" />
                <path d="M21.54 10.27 18.1 8.3 15.2 11l2.9 2.9 3.44-1.99c.98-.57.98-1.58 0-2.64z" fill="#FBBC05" />
                <path d="M4.22.14C3.86.02 3.5.06 3.18.24L13.46 10.5l2.56-2.56L4.22.14z" fill="#4285F4" />
                <path d="M3.18.24C2.46.65 2 1.42 2 2.35v19.3c0 .93.46 1.7 1.18 2.11l.06.04 10.82-10.8v-.26L3.24.2l-.06.04z" fill="#34A853" />
              </svg>
              <span className="flex flex-col text-left">
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Get it on
                </span>
                <span className="font-display text-base font-extrabold">Google Play</span>
              </span>
              <span className="ml-auto text-xs font-semibold text-slate-500">
                {deviceOs === "android" ? "Recommended · Android" : "Android"}
              </span>
            </a>
          </div>

          <p className="mt-5 text-xs text-slate-500 dark:text-slate-400">
            Questions? Visit{" "}
            <Link href="/support" className="font-bold text-[#5B3FE4] hover:underline dark:text-[#C4B5FD]">
              India Support
            </Link>{" "}
            or explore{" "}
            <Link href="/guides" className="font-bold text-[#5B3FE4] hover:underline dark:text-[#C4B5FD]">
              All 15 Guides
            </Link>
            .
          </p>
        </div>

        <div
          id="qr-download-box"
          className="flex flex-col items-center rounded-[24px] border border-slate-200/80 bg-[#F6F7FB] p-5 text-center dark:border-white/10 dark:bg-slate-900/70"
        >
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#5B3FE4]">
            Scan QR Code
          </span>
          <h2 className="mt-1 font-display text-base font-extrabold text-slate-950 dark:text-white">
            {activeQrMeta.caption}
          </h2>

          <div
            role="tablist"
            aria-label="Choose QR code platform"
            className="mt-3 inline-flex gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-sm dark:border-white/10 dark:bg-slate-800"
          >
            {QR_MODES.map((m) => {
              const active = qrMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setQrMode(m.id)}
                  className={`min-h-[40px] whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    active
                      ? "bg-[#5B3FE4] text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-2xl border border-slate-200/90 bg-white p-3 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={qrSrc}
              alt={`QR code to download LifeWise (${activeQrMeta.caption})`}
              width={184}
              height={184}
              onError={(e) => {
                if (!e.currentTarget.src.endsWith(staticQrSrc)) {
                  e.currentTarget.src = staticQrSrc;
                }
              }}
              className="h-[184px] w-[184px] rounded-lg bg-white"
            />
          </div>

          <p className="mt-3 max-w-[230px] text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {activeQrMeta.hint}
          </p>
        </div>
      </div>

      <section
        aria-label="Official LifeWise install guide and compatibility"
        className="mt-6 grid w-full max-w-3xl gap-4 text-left sm:grid-cols-2"
      >
        <div className="v12-card p-5">
          <h2 className="font-display text-sm font-extrabold text-slate-950 dark:text-white">
            Verify Official App Store &amp; Play Store Listings
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Always confirm package ID <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[11px] dark:bg-slate-800">com.lifewise</code> on Google Play and listing <strong>LifeWise: Smart Life Assistant</strong> on the Apple App Store, developed by Axoryte Infosoft for Indian households and NRIs.
          </p>
        </div>
        <div className="v12-card p-5">
          <h2 className="font-display text-sm font-extrabold text-slate-950 dark:text-white">
            What Is Included After Installing Free
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Set up{" "}
            <Link href="/medicine-reminders" className="font-semibold text-[#5B3FE4] hover:underline">
              parents&apos; medicine alerts
            </Link>
            ,{" "}
            <Link href="/autopilot" className="font-semibold text-[#5B3FE4] hover:underline">
              Autopilot Safe to Spend
            </Link>
            ,{" "}
            <Link href="/family-hub" className="font-semibold text-[#5B3FE4] hover:underline">
              24 Family Hub modules
            </Link>
            , and{" "}
            <Link href="/wiseai" className="font-semibold text-[#5B3FE4] hover:underline">
              WiseAI voice chat
            </Link>{" "}
            in English, Hindi, Gujarati, Marathi, Tamil, Telugu, and Bengali.
          </p>
        </div>
        <div className="v12-card p-5">
          <h2 className="font-display text-sm font-extrabold text-slate-950 dark:text-white">
            Device Support &amp; Offline Reliability
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Runs smoothly on Android 8.0+ smartphones and iOS 15+ iPhones and iPads. Scheduled medicine and bill alarms continue working offline on each family member&apos;s phone and sync caregiver confirmations once internet access returns, while NRIs can monitor parents across India in USD, GBP, or AED.
          </p>
        </div>
        <div className="v12-card p-5">
          <h2 className="font-display text-sm font-extrabold text-slate-950 dark:text-white">
            Privacy, Data Control &amp; Quick Setup
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Create your Family Hub in under two minutes with zero ads, share invite codes safely across grandparents and spouses, and protect family health, Aadhaar/PAN, insurance Quick Cards, and consent-only live location under India DPDP privacy rules. Review{" "}
            <Link href="/pricing" className="font-semibold text-[#5B3FE4] hover:underline">
              plans from ₹0 free
            </Link>{" "}
            or read the{" "}
            <Link href="/faq" className="font-semibold text-[#5B3FE4] hover:underline">
              LifeWise FAQ
            </Link>
            .
          </p>
        </div>
      </section>

      <nav
        aria-label="Explore LifeWise site"
        className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs font-medium text-slate-600 dark:text-slate-300"
      >
        <Link href="/" className="hover:text-[#5B3FE4] hover:underline">Home</Link>
        <Link href="/features" className="hover:text-[#5B3FE4] hover:underline">All 24 Modules</Link>
        <Link href="/pricing" className="hover:text-[#5B3FE4] hover:underline">Pricing</Link>
        <Link href="/security" className="hover:text-[#5B3FE4] hover:underline">Security</Link>
        <Link href="/privacy-policy" className="hover:text-[#5B3FE4] hover:underline">Privacy Policy</Link>
        <Link href="/terms-and-conditions" className="hover:text-[#5B3FE4] hover:underline">Terms</Link>
      </nav>
    </main>
  );
}
