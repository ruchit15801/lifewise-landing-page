"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Maximize2 } from "lucide-react";
import { cn } from "@/components/cn";
import { VideoModal } from "@/components/VideoModal";
import { LwIcon } from "@/components/v12/LwIcon";
import { buildStoreUrl, readUtmParams } from "@/lib/store-links";
import { trackCtaClick, trackStoreRedirect, trackVideo75, trackVideoPlay } from "@/lib/analytics";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/stores";

const CHAPTERS = [
  ["Why one app", 0, "0:00"],
  ["Different apps, different reminders", 20, "0:20"],
  ["Scan bill and pay", 60, "1:00"],
  ["Their own space", 100, "1:40"],
  ["Safety Net Funds", 140, "2:20"],
  ["Dark and Senior Mode", 190, "3:10"],
  ["LifeWise", 220, "3:40"]
] as const;

const DEMO_SRC = "/videos/lifewise-demo.mp4";
const DEMO_POSTER = "/v12/video-poster.webp";

export function HeroAndVideoV12() {
  const heroRef = useRef<HTMLElement>(null);
  const [utm, setUtm] = useState<Record<string, string>>({});

  useEffect(() => {
    setUtm(readUtmParams());
  }, []);

  // Desktop mouse pointer parallax (--mx / --my) matching lifewise-site-v12.html
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      const mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const my = ((e.clientY - r.top) / r.height - 0.5) * 2;
      hero.style.setProperty("--mx", mx.toFixed(3));
      hero.style.setProperty("--my", my.toFixed(3));
    };
    hero.addEventListener("pointermove", onMove, { passive: true });
    return () => hero.removeEventListener("pointermove", onMove);
  }, []);

  const playHref = Object.keys(utm).length ? buildStoreUrl("android", utm) : PLAY_STORE_URL;
  const appHref = Object.keys(utm).length ? buildStoreUrl("ios", utm) : APP_STORE_URL;

  return (
    <>
      {/* 1. HERO (Exact V12 Layout, Copy, 5 SVG Stickers & 3 Frosted Chips) */}
      <section ref={heroRef} id="top" className="v12-hero">
        <div className="v12-wrap">
          <h1 className="v12-h1">
            Your family&apos;s memory,
            <br />
            <span className="g">on autopilot.</span>
          </h1>
          <p className="v12-lead">
            Medicines, bills, location and money for everyone you love.{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              LifeWise: Your Smart Life Assistant
            </strong>{" "}
            tells the right person the moment something is missed.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={playHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackCtaClick("hero", "android");
                trackStoreRedirect("android", "hero");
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
                trackCtaClick("hero", "ios");
                trackStoreRedirect("ios", "hero");
              }}
              className="btn-secondary"
            >
              App Store
            </a>
          </div>
          <p className="mt-4 text-sm text-[var(--mute)]">
            Free to start. No card. No ads. 7 Indian languages on Android &amp; iPhone &middot;{" "}
            <Link href="/guides" className="font-semibold text-[var(--v)] hover:underline">
              Explore all 10 guides
            </Link>
          </p>
        </div>

        <div className="v12-stage">
          <div className="v12-ph" style={{ "--w": "340px" } as React.CSSProperties}>
            <div className="scr">
              <Image
                src="/v12/screen-home.webp"
                alt="LifeWise home screen showing Family Hub, medicines and Safe to Spend Today"
                width={420}
                height={850}
                priority
                fetchPriority="high"
                sizes="(max-width: 900px) 280px, 340px"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <Image
              src="/v12/iphone-frame.webp"
              alt=""
              width={460}
              height={930}
              priority
              fetchPriority="high"
              sizes="(max-width: 900px) 280px, 340px"
              aria-hidden
              className="frm h-full w-full object-contain"
            />
          </div>

          {/* 5 Exact V12 Illustrated SVG Floating Stickers with Pointer Parallax */}
          <svg
            aria-hidden
            className="v12-stk v12-s1"
            viewBox="0 0 120 120"
            style={{
              rotate: "-12deg",
              transform: "translate(calc(var(--mx,0)*16px), calc(var(--my,0)*16px))"
            }}
          >
            <g stroke="#fff" strokeWidth="9" strokeLinejoin="round" paintOrder="stroke">
              <rect x="32" y="12" width="56" height="24" rx="8" fill="#FFB84D" />
              <rect x="24" y="32" width="72" height="80" rx="15" fill="#FF8A3D" />
            </g>
            <rect x="34" y="54" width="52" height="36" rx="9" fill="#fff" />
            <path d="M60 62v20M50 72h20" stroke="#FF8A3D" strokeWidth="5" strokeLinecap="round" />
          </svg>

          <svg
            aria-hidden
            className="v12-stk v12-s2"
            viewBox="0 0 120 120"
            style={{
              rotate: "8deg",
              transform: "translate(calc(var(--mx,0)*-12px), calc(var(--my,0)*-12px))"
            }}
          >
            <g stroke="#fff" strokeWidth="9" strokeLinejoin="round" paintOrder="stroke">
              <path d="M26 10h68v100l-11-8-11 8-12-8-12 8-11-8-11 8z" fill="#fff" />
            </g>
            <rect x="38" y="26" width="30" height="7" rx="3.5" fill="#DDE3EC" />
            <rect x="38" y="40" width="44" height="7" rx="3.5" fill="#DDE3EC" />
            <circle cx="60" cy="72" r="15" fill="#FFD04D" />
            <path d="M62 60l-8 14h6l-2 10 9-14h-6z" fill="#B7791F" />
          </svg>

          <svg
            aria-hidden
            className="v12-stk v12-s3"
            viewBox="0 0 120 120"
            style={{
              rotate: "12deg",
              transform: "translate(calc(var(--mx,0)*-18px), calc(var(--my,0)*-18px))"
            }}
          >
            <g stroke="#fff" strokeWidth="9" strokeLinejoin="round" paintOrder="stroke">
              <rect x="16" y="20" width="88" height="88" rx="20" fill="#fff" />
              <path d="M16 40a20 20 0 0 1 20-20h48a20 20 0 0 1 20 20v8H16z" fill="#5B3FE4" />
            </g>
            <text x="60" y="92" textAnchor="middle" fontWeight="800" fontSize="38" fill="#0F172A">
              17
            </text>
          </svg>

          <svg
            aria-hidden
            className="v12-stk v12-s4"
            viewBox="0 0 120 120"
            style={{
              rotate: "-8deg",
              transform: "translate(calc(var(--mx,0)*14px), calc(var(--my,0)*14px))"
            }}
          >
            <g stroke="#fff" strokeWidth="9" strokeLinejoin="round" paintOrder="stroke">
              <path d="M60 10l42 15v31c0 29-19 46-42 54-23-8-42-25-42-54V25z" fill="#6B4DFF" />
            </g>
            <path d="M40 60l14 14 27-28" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>

          <svg
            aria-hidden
            className="v12-stk v12-s5"
            viewBox="0 0 120 120"
            style={{
              rotate: "10deg",
              transform: "translate(calc(var(--mx,0)*10px), calc(var(--my,0)*10px))"
            }}
          >
            <g stroke="#fff" strokeWidth="9" strokeLinejoin="round" paintOrder="stroke">
              <path d="M60 10c-19 0-31 14-31 35 0 25-11 32-11 32h84s-11-7-11-32c0-21-12-35-31-35z" fill="#FFD04D" />
              <circle cx="60" cy="92" r="10" fill="#FFB020" />
            </g>
          </svg>

          {/* 3 Floating Glass Chips */}
          <div
            className="v12-chip v12-h1c"
            style={{ transform: "translate(calc(var(--mx,0)*15px), calc(var(--my,0)*15px))" }}
          >
            <LwIcon name="bell" tone="r" size="sm" />
            <div>
              Tablet missed
              <small>2 caregivers alerted</small>
            </div>
          </div>

          <div
            className="v12-chip v12-h2c"
            style={{ transform: "translate(calc(var(--mx,0)*-12px), calc(var(--my,0)*-12px))" }}
          >
            <LwIcon name="check" tone="g" size="sm" />
            <div>
              Marked done by Priya
              <small>Synced for everyone</small>
            </div>
          </div>

          <div
            className="v12-chip v12-h3c"
            style={{ transform: "translate(calc(var(--mx,0)*13px), calc(var(--my,0)*13px))" }}
          >
            <LwIcon name="bolt" tone="a" size="sm" />
            <div>
              Bill due in 2 days
              <small>Scanned in seconds</small>
            </div>
          </div>
        </div>
      </section>

      <DemoVideoShowcaseV12 />
    </>
  );
}

export function DemoVideoShowcaseV12({ hideHeading = false }: { hideHeading?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoBoxRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [showPoster, setShowPoster] = useState(true);
  const [muted, setMuted] = useState(true);
  const [activeChap, setActiveChap] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const userPausedRef = useRef(false);
  const playedRef = useRef(false);
  const hit75Ref = useRef(false);

  useEffect(() => {
    const box = videoBoxRef.current;
    if (!box) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: number | null = null;

    const io = new IntersectionObserver(
      ([entry]) => {
        const vid = videoRef.current;
        if (!entry) return;
        if (entry.isIntersecting) {
          setShouldLoad(true);
          if (reduce || modalOpen || userPausedRef.current || !vid || !vid.paused) return;
          timer = window.setTimeout(() => {
            if (!videoRef.current || !videoRef.current.paused || userPausedRef.current) return;
            videoRef.current.play().catch(() => {
              if (!videoRef.current) return;
              videoRef.current.muted = true;
              setMuted(true);
              videoRef.current.play().catch(() => {});
            });
          }, 2200);
        } else {
          if (timer) window.clearTimeout(timer);
          if (vid && !vid.paused) vid.pause();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(box);
    return () => {
      if (timer) window.clearTimeout(timer);
      io.disconnect();
    };
  }, [modalOpen]);

  const onTimeUpdate = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    if (el.currentTime > 0.05) setShowPoster(false);
    let idx = 0;
    for (let i = 0; i < CHAPTERS.length; i++) {
      if (el.currentTime >= CHAPTERS[i][1]) idx = i;
    }
    setActiveChap((prev) => (prev === idx ? prev : idx));
    if (el.duration && !hit75Ref.current && el.currentTime / el.duration >= 0.75) {
      hit75Ref.current = true;
      trackVideo75();
    }
  }, []);

  const togglePlay = async () => {
    const el = videoRef.current;
    if (!el) return;
    setShouldLoad(true);
    if (el.paused) {
      userPausedRef.current = false;
      try {
        el.muted = muted;
        await el.play();
      } catch {
        // fallback handled cleanly
      }
    } else {
      userPausedRef.current = true;
      el.pause();
    }
  };

  const jumpChapter = (time: number, idx: number) => {
    const el = videoRef.current;
    if (!el) return;
    setActiveChap(idx);
    setShouldLoad(true);
    userPausedRef.current = false;
    const seekAndPlay = () => {
      el.currentTime = time;
      el.play().catch(() => {});
    };
    if (el.readyState > 0) seekAndPlay();
    else {
      el.addEventListener("loadedmetadata", seekAndPlay, { once: true });
      el.load();
    }
    videoBoxRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <>
      <section id="demo" className={cn("v12-s scroll-mt-20 pb-6", hideHeading && "pt-0")}>
        <div className="v12-wrap">
          {!hideHeading ? (
            <div className="v12-head">
              <span className="pillb mb-4">Watch the demo</span>
              <h2>
                <span className="g">See LifeWise</span>
                <br />
                in under four minutes.
              </h2>
            </div>
          ) : null}

          <div
            ref={videoBoxRef}
            className="relative mx-auto aspect-video max-w-[1000px] overflow-hidden rounded-[26px] bg-slate-950 shadow-[0_40px_80px_-36px_rgba(15,23,42,0.5)] sm:rounded-[40px]"
          >
            <video
              ref={videoRef}
              src={shouldLoad ? DEMO_SRC : undefined}
              poster={DEMO_POSTER}
              muted={muted}
              playsInline
              preload="metadata"
              controls={playing}
              onPlay={() => {
                setPlaying(true);
                if (!playedRef.current) {
                  playedRef.current = true;
                  trackVideoPlay();
                }
              }}
              onPlaying={() => {
                setPlaying(true);
                setShowPoster(false);
              }}
              onPause={() => setPlaying(false)}
              onTimeUpdate={onTimeUpdate}
              className="h-full w-full object-cover"
              aria-label="LifeWise product demo"
            />

            {showPoster ? (
              <Image
                src={DEMO_POSTER}
                alt="LifeWise product demo poster"
                fill
                sizes="(max-width: 1000px) 100vw, 1000px"
                className="pointer-events-none object-cover"
              />
            ) : null}

            {!playing ? (
              <button
                type="button"
                onClick={() => void togglePlay()}
                aria-label="Play the LifeWise demo video"
                className="group absolute inset-0 grid place-items-center bg-gradient-to-b from-slate-950/5 to-slate-950/35"
              >
                <span className="grid h-[74px] w-[74px] place-items-center rounded-full bg-white shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)] transition-transform duration-200 group-hover:scale-105 sm:h-24 sm:w-24">
                  <svg viewBox="0 0 24 24" className="ml-1.5 h-8 w-8 fill-[#5B3FE4] sm:h-9 sm:w-9" aria-hidden>
                    <path d="M7 4l13 8-13 8z" />
                  </svg>
                </span>
              </button>
            ) : null}

            {!playing ? (
              <span className="pointer-events-none absolute bottom-5 left-5 rounded-full bg-slate-950/70 px-3 py-1.5 text-xs font-bold text-white">
                3:47
              </span>
            ) : null}

            <div className="absolute right-4 top-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const next = !muted;
                  setMuted(next);
                  if (videoRef.current) videoRef.current.muted = next;
                }}
                aria-label={muted ? "Unmute demo video" : "Mute demo video"}
                className="grid h-9 w-9 place-items-center rounded-full bg-slate-950/70 text-white backdrop-blur-md hover:bg-slate-900"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (videoRef.current && !videoRef.current.paused) videoRef.current.pause();
                  setModalOpen(true);
                }}
                aria-label="Open fullscreen video modal"
                className="grid h-9 w-9 place-items-center rounded-full bg-slate-950/70 text-white backdrop-blur-md hover:bg-slate-900"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mx-auto mt-6 flex max-w-[1000px] flex-wrap justify-center gap-2.5">
            {CHAPTERS.map(([title, sec, dur], idx) => (
              <button
                key={title}
                type="button"
                onClick={() => jumpChapter(sec, idx)}
                className={cn(
                  "rounded-full border px-4 py-2.5 text-sm font-semibold transition",
                  activeChap === idx
                    ? "border-[var(--v)] bg-[var(--vsoft)] text-[var(--v)]"
                    : "border-[var(--line)] bg-[var(--card)] text-[var(--ink)] hover:bg-[var(--vsoft)] hover:text-[var(--v)]"
                )}
              >
                {title}
                <small className="ml-2 font-semibold text-[var(--mute)]">{dur}</small>
              </button>
            ))}
          </div>

          <p className="mt-4 text-center text-sm">
            <Link href="/guides" className="font-bold text-[var(--v)] hover:underline">
              Explore all 10 feature guides &amp; calculators &#8594;
            </Link>
          </p>
        </div>
      </section>

      <VideoModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
