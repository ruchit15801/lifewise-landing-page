"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { LEGAL_ENTITY } from "@/lib/legal";
import { buildStoreUrl, readUtmParams } from "@/lib/store-links";
import { trackCtaClick, trackStoreRedirect } from "@/lib/analytics";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/stores";

export function FinalPairCtaV12() {
  const [utm, setUtm] = useState<Record<string, string>>({});

  useEffect(() => {
    setUtm(readUtmParams());
  }, []);

  const playHref = Object.keys(utm).length ? buildStoreUrl("android", utm) : PLAY_STORE_URL;
  const appHref = Object.keys(utm).length ? buildStoreUrl("ios", utm) : APP_STORE_URL;

  return (
    <section
      id="download"
      className="relative overflow-x-clip pb-16 pt-14 text-center sm:pb-20"
      style={{ background: "linear-gradient(180deg, var(--bg), #E8E3FF 72%, #E8E3FF)" }}
    >
      <div className="v12-wrap relative z-10">
        <h2 className="mx-auto max-w-[900px] text-[clamp(38px,7.2vw,96px)] font-extrabold leading-[1.03] tracking-[-0.045em] text-slate-950">
          Give your family <span className="text-[#98A2B3]">peace of mind.</span>
        </h2>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={playHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackCtaClick("footer", "android");
              trackStoreRedirect("android", "footer");
            }}
            className="btn-primary"
          >
            Google Play
          </a>
          <a
            href={appHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackCtaClick("footer", "ios");
              trackStoreRedirect("ios", "footer");
            }}
            className="btn-secondary"
          >
            App Store
          </a>
        </div>

        <p className="mt-4 text-sm text-slate-600">
          Free to start. Paid plans from ₹99. ·{" "}
          <Link href="/get" className="font-semibold text-[#5B3FE4] hover:underline">
            QR &amp; direct download
          </Link>{" "}
          · Developed by{" "}
          <a
            href={LEGAL_ENTITY.companyWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#5B3FE4] hover:underline"
          >
            Axoryte Infosoft
          </a>
        </p>
      </div>

      {/* Exact V12 Large Watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-8 select-none whitespace-nowrap text-center text-[clamp(100px,26vw,340px)] font-light leading-[0.9] tracking-[-0.06em] text-[#5B3FE4]/[0.14] sm:bottom-10"
      >
        lifewise
      </div>

      {/* Exact V12 Angled Dual Phones (nothing cropped) */}
      <div className="relative z-10 mt-12 flex items-start justify-center">
        <Image
          src="/v12/pair-hub.webp"
          alt="LifeWise Family Hub on iPhone"
          width={290}
          height={580}
          className="-mx-4 block h-auto w-[min(190px,44vw)] drop-shadow-[0_22px_26px_rgba(91,63,228,0.18)] sm:-mx-6 sm:w-[270px]"
        />
        <Image
          src="/v12/pair-home.webp"
          alt="LifeWise home on iPhone"
          width={290}
          height={580}
          className="-mx-4 mt-10 block h-auto w-[min(190px,44vw)] drop-shadow-[0_22px_26px_rgba(91,63,228,0.18)] sm:-mx-6 sm:mt-12 sm:w-[270px]"
        />
      </div>
    </section>
  );
}
