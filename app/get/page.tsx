"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { buildStoreUrl, readUtmParams } from "@/lib/store-links";
import { trackCtaClick, trackStoreRedirect } from "@/lib/analytics";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/stores";

export default function GetPage() {
  const [utm, setUtm] = useState<Record<string, string>>({});

  useEffect(() => {
    const params = readUtmParams();
    setUtm(params);
    const ua = navigator.userAgent || "";
    if (/iPhone|iPad|iPod/i.test(ua)) {
      trackStoreRedirect("ios", "get");
      window.location.replace(buildStoreUrl("ios", params));
    } else if (/Android/i.test(ua)) {
      trackStoreRedirect("android", "get");
      window.location.replace(buildStoreUrl("android", params));
    }
  }, []);

  const iosUrl = useMemo(
    () => (Object.keys(utm).length ? buildStoreUrl("ios", utm) : APP_STORE_URL),
    [utm]
  );
  const androidUrl = useMemo(
    () => (Object.keys(utm).length ? buildStoreUrl("android", utm) : PLAY_STORE_URL),
    [utm]
  );

  return (
    <main
      id="main-content"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-x-clip px-5 pb-14 pt-28 text-center"
    >
      <div aria-hidden className="v12-canvas-glow pointer-events-none fixed inset-0 -z-10" />

      <div className="v12-card flex w-full max-w-md flex-col items-center p-7 sm:p-9">
        <Image
          src="/v12/logo.webp"
          alt="LifeWise"
          width={72}
          height={72}
          priority
          className="h-[72px] w-[72px] rounded-2xl shadow-md"
        />

        <span className="v12-pill-eyebrow mt-5">Official App Download</span>

        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-4xl dark:text-white">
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
            <span className="ml-auto text-xs font-semibold text-slate-500">iPhone</span>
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
            <span className="ml-auto text-xs font-semibold text-slate-500">Android</span>
          </a>
        </div>

        <p className="mt-6 text-xs text-slate-500 dark:text-slate-400">
          Questions? Visit{" "}
          <Link href="/support" className="font-bold text-[#5B3FE4] hover:underline dark:text-[#C4B5FD]">
            India Support
          </Link>{" "}
          or explore{" "}
          <Link href="/guides" className="font-bold text-[#5B3FE4] hover:underline dark:text-[#C4B5FD]">
            All 10 Guides
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
