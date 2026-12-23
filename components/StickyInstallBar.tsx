"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SmartInstallCTA } from "@/components/SmartInstallCTA";

export function StickyInstallBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) {
      setVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[70] rounded-t-[20px] border-t border-slate-200/80 bg-white/95 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-10px_32px_rgba(15,23,42,0.1)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/95 md:hidden"
      role="region"
      aria-label="Install LifeWise"
    >
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <div className="flex items-center gap-2">
          <Image
            src="/v12/logo.webp"
            alt=""
            width={34}
            height={34}
            className="h-[34px] w-[34px] rounded-[9px]"
            aria-hidden
          />
          <div className="hidden xs:block">
            <div className="font-display text-xs font-extrabold text-slate-950 dark:text-white">
              LifeWise
            </div>
            <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
              Free on Android &amp; iOS
            </div>
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <SmartInstallCTA
            location="sticky"
            label="Install Free"
            showDesktopStores={false}
            size="md"
            variant="bar"
            className="[&>a]:w-full"
          />
        </div>
      </div>
    </div>
  );
}
