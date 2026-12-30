"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/components/cn";
import { LwIcon, type LwIconName, type LwIconTone } from "@/components/v12/LwIcon";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/stores";
import { trackCtaClick, trackStoreRedirect } from "@/lib/analytics";
import { resolveSectionHash, scrollToSection } from "@/lib/section-nav";

const EXPLORE_ITEMS: {
  label: string;
  href: string;
  desc: string;
  icon: LwIconName;
  tone: LwIconTone;
}[] = [
  { label: "How it works", href: "/how-it-works", desc: "Set up in minutes", icon: "check", tone: "v" },
  { label: "Who it is for", href: "/who-its-for", desc: "Personas and journey", icon: "users", tone: "g" },
  { label: "Use cases", href: "/use-cases", desc: "Six real scenarios", icon: "spark", tone: "a" },
  { label: "Compare", href: "/compare", desc: "LifeWise vs reminder apps", icon: "trend", tone: "b" },
  { label: "Security", href: "/security", desc: "Data handling by type", icon: "lock", tone: "r" },
  { label: "Glossary", href: "/glossary", desc: "Terms in plain words", icon: "book", tone: "v" },
  { label: "About", href: "/about", desc: "Who builds LifeWise", icon: "heart", tone: "r" },
  { label: "Demo video", href: "/#demo", desc: "See it in under 4 minutes", icon: "mic", tone: "g" },
  { label: "Get the app", href: "/get", desc: "iPhone and Android", icon: "pin", tone: "a" }
];

const EXPLORE_PATHS = new Set(EXPLORE_ITEMS.map((i) => i.href));

export function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState(false);
  const [openDrop, setOpenDrop] = useState(false);
  const [appModalOpen, setAppModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(false);
    setOpenDrop(false);
    setAppModalOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setOpenDrop(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDrop(false);
        setOpenMenu(false);
        setAppModalOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const handleHashLink = async (e: React.MouseEvent, href: string) => {
    setOpenDrop(false);
    setOpenMenu(false);
    if (!href.startsWith("/#")) return;
    if (pathname === "/") {
      e.preventDefault();
      const ok = await scrollToSection(resolveSectionHash(href.slice(1)));
      if (!ok) {
        const el = document.getElementById(href.slice(2));
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-3 z-[80] flex justify-center px-3 sm:top-4 sm:px-5">
        <nav
          aria-label="Primary navigation"
          className={cn(
            "pointer-events-auto flex w-full max-w-[1040px] items-center justify-between gap-2 rounded-full border px-2.5 py-1.5 transition-all duration-300 sm:gap-4 sm:px-4 sm:py-2",
            "backdrop-blur-2xl backdrop-saturate-150",
            scrolled
              ? "border-slate-200/90 bg-white/92 shadow-[0_14px_38px_rgba(15,23,42,0.09)] dark:border-white/15 dark:bg-slate-900/92"
              : "border-slate-200/75 bg-white/80 shadow-[0_8px_28px_rgba(15,23,42,0.05)] dark:border-white/10 dark:bg-slate-900/78"
          )}
        >
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 rounded-full py-1 pl-1 pr-2 font-display text-[17px] font-extrabold tracking-tight text-slate-950 transition hover:opacity-85 dark:text-white"
          >
            <Image
              src="/v12/logo.webp"
              alt="LifeWise"
              width={28}
              height={28}
              className="h-7 w-7 rounded-[8px] object-cover"
              priority
            />
            <span>LifeWise</span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            <Link
              href="/features"
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[14px] font-semibold transition",
                pathname === "/features"
                  ? "bg-[#EEEBFF] text-[#5B3FE4]"
                  : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-950"
              )}
            >
              Features
            </Link>

            <Link
              href="/guides"
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[14px] font-semibold transition",
                pathname === "/guides"
                  ? "bg-[#EEEBFF] text-[#5B3FE4]"
                  : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-950"
              )}
            >
              Guides
            </Link>

            <Link
              href="/pricing"
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[14px] font-semibold transition",
                pathname === "/pricing"
                  ? "bg-[#EEEBFF] text-[#5B3FE4]"
                  : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-950"
              )}
            >
              Pricing
            </Link>

            <div className="relative" ref={dropRef}>
              <button
                type="button"
                aria-expanded={openDrop}
                onClick={() => setOpenDrop((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[14px] font-semibold transition",
                  openDrop || EXPLORE_PATHS.has(pathname)
                    ? "bg-[#EEEBFF] text-[#5B3FE4]"
                    : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-950"
                )}
              >
                <span>Explore</span>
                <ChevronDown
                  className={cn("h-3.5 w-3.5 transition-transform duration-200", openDrop && "rotate-180")}
                />
              </button>

              <AnimatePresence>
                {openDrop ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: [0.25, 1, 0.5, 1] }}
                    className="absolute left-1/2 top-[calc(100%+12px)] w-[min(540px,calc(100vw-32px))] -translate-x-1/2 rounded-[28px] border border-slate-200/85 bg-white p-3 shadow-[0_30px_70px_-20px_rgba(15,23,42,0.28)]"
                  >
                    <div className="grid grid-cols-2 gap-1">
                      {EXPLORE_ITEMS.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={(e) => void handleHashLink(e, item.href)}
                          className="flex items-start gap-3 rounded-[18px] p-3 transition hover:bg-[#EEEBFF]"
                        >
                          <LwIcon name={item.icon} tone={item.tone} size="sm" />
                          <div className="min-w-0">
                            <b className="block text-[14px] font-bold leading-snug text-slate-900">
                              {item.label}
                            </b>
                            <small className="mt-0.5 block text-[12px] font-medium leading-[1.3] text-slate-500">
                              {item.desc}
                            </small>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <Link
              href="/faq"
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[14px] font-semibold transition",
                pathname === "/faq"
                  ? "bg-[#EEEBFF] text-[#5B3FE4]"
                  : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-950"
              )}
            >
              FAQ
            </Link>

            <Link
              href="/support"
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[14px] font-semibold transition",
                pathname === "/support"
                  ? "bg-[#EEEBFF] text-[#5B3FE4]"
                  : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-950"
              )}
            >
              Support
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setAppModalOpen(true)}
              className="inline-flex min-h-[38px] items-center justify-center rounded-full bg-gradient-to-br from-[#7C5CFF] to-[#5B3FE4] px-4 py-2 text-[13px] font-bold text-white shadow-[0_8px_20px_rgba(91,63,228,0.28)] transition hover:-translate-y-0.5 active:scale-95 sm:px-5"
            >
              Get the app
            </button>
            <button
              type="button"
              onClick={() => setOpenMenu((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={openMenu}
              className="grid h-9 w-9 place-items-center rounded-full border border-slate-200/80 bg-white text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white lg:hidden"
            >
              {openMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {openMenu ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[90] flex flex-col bg-[#F6F7FB]/98 px-6 pb-8 pt-6 backdrop-blur-xl dark:bg-slate-950/98 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setOpenMenu(false)}
                className="flex items-center gap-2.5 font-display text-lg font-extrabold text-slate-950 dark:text-white"
              >
                <Image
                  src="/v12/logo.webp"
                  alt="LifeWise"
                  width={30}
                  height={30}
                  className="h-7 w-7 rounded-lg"
                />
                <span>LifeWise</span>
              </Link>
              <button
                type="button"
                onClick={() => setOpenMenu(false)}
                aria-label="Close navigation menu"
                className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="no-scrollbar mt-6 flex-1 space-y-1.5 overflow-y-auto pb-4">
              {[
                { label: "Home", href: "/" },
                { label: "Features", href: "/features" },
                { label: "Guides", href: "/guides" },
                { label: "Pricing", href: "/pricing" },
                { label: "How it works", href: "/how-it-works" },
                { label: "Who it is for", href: "/who-its-for" },
                { label: "Use cases", href: "/use-cases" },
                { label: "Compare", href: "/compare" },
                { label: "Security", href: "/security" },
                { label: "Glossary", href: "/glossary" },
                { label: "Demo video", href: "/demo" },
                { label: "FAQ", href: "/faq" },
                { label: "Support", href: "/support" },
                { label: "About", href: "/about" }
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => void handleHashLink(e, link.href)}
                  className="flex min-h-[46px] items-center justify-between rounded-2xl border border-transparent px-4 py-2.5 font-display text-lg font-bold text-slate-900 transition hover:border-[#5B3FE4]/20 hover:bg-white"
                >
                  <span>{link.label}</span>
                  <span className="text-sm text-[#5B3FE4]">&#8594;</span>
                </Link>
              ))}
            </div>

            <div className="pt-3">
              <button
                type="button"
                onClick={() => {
                  setOpenMenu(false);
                  setAppModalOpen(true);
                }}
                className="btn-primary w-full"
              >
                Download LifeWise Free
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Theme-Matched Store Selector Modal for "Get the app" */}
      <AnimatePresence>
        {appModalOpen ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Download LifeWise"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setAppModalOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[440px] overflow-hidden rounded-[32px] border border-slate-200/90 bg-white p-6 text-center shadow-[0_32px_90px_rgba(15,23,42,0.28)] sm:p-8"
              style={{
                background:
                  "radial-gradient(circle at 50% -15%, rgba(124,92,255,0.16), transparent 60%), #ffffff"
              }}
            >
              <button
                type="button"
                onClick={() => setAppModalOpen(false)}
                aria-label="Close download modal"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white/90 text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EEEBFF] shadow-sm">
                <Image
                  src="/v12/logo.webp"
                  alt="LifeWise: Your Smart Life Assistant"
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-[12px] object-cover"
                />
              </div>

              <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-slate-950">
                Get LifeWise Free
              </h2>
              <p className="mt-1.5 text-sm font-medium text-slate-600">
                Lifewise : Your Smart Life Assistant for Android &amp; iPhone
              </p>

              <div className="mt-6 grid gap-3">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackCtaClick("get", "android");
                    trackStoreRedirect("android", "get");
                  }}
                  className="flex items-center gap-3.5 rounded-2xl bg-gradient-to-br from-[#7C5CFF] to-[#5B3FE4] px-5 py-3.5 text-left text-white shadow-[0_14px_30px_-10px_rgba(91,63,228,0.45)] transition hover:-translate-y-0.5"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/15">
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
                      <path d="M3.61 1.814L13.793 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .61-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
                    </svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-white/80">
                      Get it on
                    </span>
                    <span className="block font-display text-base font-extrabold">
                      Google Play Store
                    </span>
                  </span>
                  <span className="text-sm font-bold text-white/90">&#8599;</span>
                </a>

                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackCtaClick("get", "ios");
                    trackStoreRedirect("ios", "get");
                  }}
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-left text-slate-950 shadow-sm transition hover:-translate-y-0.5 hover:border-[#5B3FE4]/40"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-900">
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                    </svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Download on the
                    </span>
                    <span className="block font-display text-base font-extrabold">
                      Apple App Store
                    </span>
                  </span>
                  <span className="text-sm font-bold text-[#5B3FE4]">&#8599;</span>
                </a>
              </div>

              <div className="mt-5 flex flex-col items-center gap-1.5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                <span>Free to start. No credit card needed.</span>
                <Link
                  href="/get"
                  onClick={() => setAppModalOpen(false)}
                  className="font-bold text-[#5B3FE4] hover:underline"
                >
                  Open QR code download page &#8594;
                </Link>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
