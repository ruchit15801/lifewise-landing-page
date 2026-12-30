"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { cn } from "@/components/cn";
import { LwIcon, type LwIconName, type LwIconTone } from "@/components/v12/LwIcon";
import { LEGAL_ENTITY } from "@/lib/legal";

type FactItem = {
  id: string;
  num: string;
  sub: string;
  icon: LwIconName;
  tone: LwIconTone;
  rot: number;
  leftPct: number;
  topPct: number;
};

const FACTS: FactItem[] = [
  { id: "f1", num: "₹0", sub: "free to start", icon: "wallet", tone: "g", rot: -4, leftPct: 4, topPct: 14 },
  { id: "f2", num: "₹99", sub: "paid plans from, per month", icon: "receipt", tone: "a", rot: 3, leftPct: 37, topPct: 9 },
  { id: "f3", num: "iPhone + Android", sub: "both platforms", icon: "check", tone: "v", rot: -2, leftPct: 66, topPct: 14 },
  { id: "f4", num: "7", sub: "Indian languages", icon: "spark", tone: "b", rot: 4, leftPct: 7, topPct: 43 },
  { id: "f5", num: "24", sub: "modules per member", icon: "users", tone: "v", rot: -3, leftPct: 40, topPct: 38 },
  { id: "f6", num: "30 min", sub: "missed-dose alert", icon: "bell", tone: "r", rot: 2, leftPct: 68, topPct: 44 },
  { id: "f7", num: "0 ads", sub: "data never sold", icon: "lock", tone: "g", rot: -3, leftPct: 5, topPct: 71 },
  { id: "f8", num: "Made in India", sub: "Axoryte Infosoft", icon: "pin", tone: "a", rot: 3, leftPct: 37, topPct: 68 },
  { id: "f9", num: "lifewiseee.com", sub: "official site", icon: "home", tone: "v", rot: -2, leftPct: 65, topPct: 72 }
];

const QUICK_QA = [
  [
    "What is LifeWise?",
    "LifeWise: Your Smart Life Assistant is a family management app for Indian households. It tracks medicines, bills, Autopilot Safe to Spend, insurance, family money, documents and routines for every family member in one Family Hub."
  ],
  [
    "How is it different from a reminder app?",
    "It reminds the right person and every connected caregiver. If a dose is not marked done within 30 minutes, LifeWise marks it Missed and alerts the caregivers automatically."
  ],
  [
    "How much does it cost?",
    "Free is ₹0 forever. Starter is ₹99 a month, Family (Recommended) is ₹199 and Pro is ₹499, with yearly prices of ₹799, ₹1,499 and ₹3,999."
  ],
  [
    "Is my family's data private?",
    "Yes. LifeWise shows no ads and never sells personal data. Location, health and money are permissioned separately, and vault document images are never sent to WiseAI."
  ]
] as const;

export function HowItWorksSectionV12({ hideHeading = false }: { hideHeading?: boolean }) {
  const [switches, setSwitches] = useState({ med: true, doc: true, bill: true, veh: false });

  return (
    <section className={cn("v12-s pt-2", hideHeading && "pt-0")} id="how-it-works">
      <div className="v12-wrap">
        {!hideHeading ? (
          <div className="v12-head">
            <span className="pillb mb-4">How it works</span>
            <h2>
              <span className="g">Set up in minutes.</span>
              <br />
              Calm from day one.
            </h2>
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Card 1 */}
          <div className="flex flex-col rounded-[36px] bg-[var(--vsoft)] p-7">
            <span className="mb-5 grid h-10 w-10 place-items-center rounded-full bg-white text-sm font-extrabold text-slate-900">
              1
            </span>
            <h3 className="text-2xl font-extrabold tracking-tight">Add your family</h3>
            <p className="mb-6 mt-2 text-[15px] text-[#475467]">
              One card for each person, with a photo and their role.
            </p>
            <div className="mt-auto space-y-2 rounded-[24px] bg-white/65 p-3.5">
              <div className="flex items-center gap-3 rounded-[18px] border border-[var(--line)] bg-[var(--card)] px-3.5 py-3 text-sm font-bold">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#F472B6] text-xs font-extrabold text-white">A</span>
                <div>Anjali Mehta<small className="block text-xs font-medium text-[var(--mute)]">mother</small></div>
              </div>
              <div className="flex items-center gap-3 rounded-[18px] border border-[var(--line)] bg-[var(--card)] px-3.5 py-3 text-sm font-bold">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#5B3FE4] text-xs font-extrabold text-white">R</span>
                <div>Rajesh Mehta<small className="block text-xs font-medium text-[var(--mute)]">father</small></div>
              </div>
              <div className="flex items-center gap-3 rounded-[18px] border border-[var(--line)] bg-[var(--card)] px-3.5 py-3 text-sm font-bold">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#10B981] text-xs font-extrabold text-white">V</span>
                <div>Vihaan Mehta<small className="block text-xs font-medium text-[var(--mute)]">son</small></div>
              </div>
              <div className="flex items-center justify-center rounded-[18px] border border-dashed border-[#5B3FE4]/35 bg-[#EEEBFF]/50 py-3 text-sm font-bold text-[#5B3FE4]">
                + Add a member
              </div>
            </div>
          </div>

          {/* Card 2 (Interactive Toggle Rows) */}
          <div className="flex flex-col rounded-[36px] bg-[var(--peach)] p-7">
            <span className="mb-5 grid h-10 w-10 place-items-center rounded-full bg-white text-sm font-extrabold text-slate-900">
              2
            </span>
            <h3 className="text-2xl font-extrabold tracking-tight">Choose what to track</h3>
            <p className="mb-6 mt-2 text-[15px] text-[#475467]">
              Medicines, bills, vehicles, study. Switch on only what fits.
            </p>
            <div className="mt-auto space-y-2 rounded-[24px] bg-white/65 p-3.5">
              {(
                [
                  { k: "med", l: "Medicine tracking", i: "pill", t: "v" },
                  { k: "doc", l: "Doctor visits", i: "pulse", t: "r" },
                  { k: "bill", l: "Bills", i: "receipt", t: "a" },
                  { k: "veh", l: "Vehicles", i: "car", t: "g" }
                ] as const
              ).map((item) => {
                const on = switches[item.k];
                return (
                  <button
                    key={item.k}
                    type="button"
                    onClick={() => setSwitches((s) => ({ ...s, [item.k]: !s[item.k] }))}
                    aria-pressed={on}
                    className="flex w-full items-center gap-3 rounded-[18px] border border-[var(--line)] bg-[var(--card)] px-3.5 py-3 text-left text-sm font-bold"
                  >
                    <LwIcon name={item.i} tone={item.t} size="sm" />
                    <span>{item.l}</span>
                    <span
                      className={cn(
                        "relative ml-auto h-[26px] w-[44px] shrink-0 rounded-full transition-colors",
                        on ? "bg-[var(--v)]" : "bg-slate-300"
                      )}
                    >
                      <span
                        className={cn(
                          "absolute top-[3px] h-5 w-5 rounded-full bg-white shadow transition-all",
                          on ? "left-[21px]" : "left-[3px]"
                        )}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col rounded-[36px] bg-[var(--mint)] p-7">
            <span className="mb-5 grid h-10 w-10 place-items-center rounded-full bg-white text-sm font-extrabold text-slate-900">
              3
            </span>
            <h3 className="text-2xl font-extrabold tracking-tight">Connect caregivers</h3>
            <p className="mb-6 mt-2 text-[15px] text-[#475467]">
              Everyone gets the same alerts. Done once, updated for all.
            </p>
            <div className="mt-auto space-y-2 rounded-[24px] bg-white/65 p-3.5">
              <div className="flex items-center gap-3 rounded-[18px] border border-[var(--line)] bg-[var(--card)] px-3.5 py-3 text-sm font-bold">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#5B3FE4] text-xs font-extrabold text-white">A</span>
                <div className="min-w-0 flex-1">
                  Aarav Mehta
                  <small className="block truncate text-xs font-medium text-[var(--mute)]">
                    care@lifewiseee.com
                  </small>
                </div>
                <span className="rounded-full bg-[var(--vsoft)] px-2.5 py-1 text-[11px] font-bold text-[var(--v)]">
                  Owner
                </span>
              </div>
              <div className="flex items-center gap-3 rounded-[18px] border border-[var(--line)] bg-[var(--card)] px-3.5 py-3 text-sm font-bold">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#F472B6] text-xs font-extrabold text-white">P</span>
                <div className="min-w-0 flex-1">
                  Priya
                  <small className="block text-xs font-medium text-[var(--mute)]">Caregiver</small>
                </div>
                <span className="rounded-full bg-[var(--mint)] px-2.5 py-1 text-[11px] font-bold text-[#065F46]">
                  Synced
                </span>
              </div>
              <div className="flex items-center justify-center rounded-[18px] border border-dashed border-[#5B3FE4]/35 bg-[#EEEBFF]/50 py-3 text-sm font-bold text-[#5B3FE4]">
                Invite a caregiver by email
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function GlanceProblemsHowV12() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [qaIdx, setQaIdx] = useState(0);

  // Pointer drag + velocity glide inertia matching V12 dragify()
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>, baseRot: number) => {
    if (e.button > 0) return;
    const el = e.currentTarget;
    const box = boxRef.current;
    if (!box) return;

    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    const startX = e.clientX;
    const startY = e.clientY;
    const prevX = Number(el.dataset.dx || 0);
    const prevY = Number(el.dataset.dy || 0);
    let x = prevX;
    let y = prevY;
    let vx = 0;
    let vy = 0;
    let moved = false;

    const getLimits = () => ({
      x0: -el.offsetLeft + 8,
      x1: box.clientWidth - el.offsetLeft - el.offsetWidth - 8,
      y0: -el.offsetTop + 8,
      y1: box.clientHeight - el.offsetTop - el.offsetHeight - 8
    });

    const paint = (scale: number) => {
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${baseRot}deg) scale(${scale})`;
    };

    el.style.zIndex = String(Date.now() % 10000);
    paint(1.06);

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      const lim = getLimits();
      const nx = Math.min(lim.x1, Math.max(lim.x0, prevX + dx));
      const ny = Math.min(lim.y1, Math.max(lim.y0, prevY + dy));
      vx = nx - x;
      vy = ny - y;
      x = nx;
      y = ny;
      paint(1.06);
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      el.dataset.dx = String(x);
      el.dataset.dy = String(y);
      if (!moved) {
        paint(1);
        return;
      }
      const glide = () => {
        const lim = getLimits();
        vx *= 0.9;
        vy *= 0.9;
        x += vx;
        y += vy;
        if (x < lim.x0 || x > lim.x1) {
          vx *= -0.5;
          x = Math.min(lim.x1, Math.max(lim.x0, x));
        }
        if (y < lim.y0 || y > lim.y1) {
          vy *= -0.5;
          y = Math.min(lim.y1, Math.max(lim.y0, y));
        }
        el.dataset.dx = String(x);
        el.dataset.dy = String(y);
        paint(1);
        if (Math.abs(vx) + Math.abs(vy) > 0.4) {
          requestAnimationFrame(glide);
        }
      };
      requestAnimationFrame(glide);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  return (
    <>
      {/* 1b2. AT A GLANCE DRAGGABLE/THROWABLE FACT STICKERS + Q&A CHIPS */}
      <section className="v12-s pt-2">
        <div className="v12-wrap">
          <div
            ref={boxRef}
            className="v12-canvas-glow relative mx-auto max-w-[1080px] overflow-hidden rounded-[32px] border border-[var(--line)] bg-[var(--card)] p-5 shadow-[var(--sh)] select-none md:h-[420px] md:rounded-[44px]"
          >
            <div className="relative z-10 mb-4 flex items-center justify-between md:absolute md:left-6 md:top-5">
              <span className="v12-hint-dot inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-4 py-2 text-xs font-bold text-[var(--mute)] shadow-sm dark:bg-slate-800">
                Drag the facts around. Throw them.
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:block">
              {FACTS.map((f) => (
                <div
                  key={f.id}
                  onPointerDown={(e) => onPointerDown(e, f.rot)}
                  style={{
                    left: `${f.leftPct}%`,
                    top: `${f.topPct}%`,
                    transform: `rotate(${f.rot}deg)`,
                    touchAction: "none"
                  }}
                  className="flex cursor-grab items-center gap-3 rounded-[22px] bg-[var(--card)] p-3 pr-5 shadow-[0_0_0_4px_var(--card),0_20px_34px_-14px_rgba(15,23,42,0.28)] active:cursor-grabbing md:absolute md:whitespace-nowrap"
                >
                  <LwIcon name={f.icon} tone={f.tone} size="lg" />
                  <div>
                    <b className="block font-display text-xl font-extrabold leading-tight tracking-[-0.04em]">
                      {f.num}
                    </b>
                    <small className="block text-xs font-semibold text-[var(--mute)]">
                      {f.id === "f8" ? (
                        <a
                          href={LEGAL_ENTITY.companyWebsite}
                          target="_blank"
                          rel="noopener noreferrer"
                          onPointerDown={(e) => e.stopPropagation()}
                          className="font-bold text-[#5B3FE4] hover:underline"
                        >
                          {f.sub}
                        </a>
                      ) : (
                        f.sub
                      )}
                    </small>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-6 flex max-w-[980px] flex-wrap justify-center gap-2.5">
            {QUICK_QA.map(([q], idx) => (
              <button
                key={q}
                type="button"
                onClick={() => setQaIdx(idx)}
                className={cn(
                  "rounded-full border px-4 py-2.5 text-sm font-bold transition",
                  qaIdx === idx
                    ? "border-[var(--v)] bg-[var(--v)] text-white"
                    : "border-[var(--line)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--v)] hover:bg-[var(--vsoft)]"
                )}
              >
                {q}
              </button>
            ))}
          </div>

          <div
            aria-live="polite"
            className="mx-auto mt-4 flex min-h-[84px] max-w-[760px] items-center justify-center rounded-[28px] border border-[var(--line)] bg-[var(--card)] px-6 py-5 text-center text-[15.5px] leading-relaxed text-[#374151] shadow-[var(--sh)] dark:text-slate-200"
          >
            {QUICK_QA[qaIdx][1]}
          </div>
        </div>
      </section>

      {/* 2. REAL PROBLEMS (4 Folder Cards with Exact Reenie Beanie Notes, Scanning Receipt & Street Map) */}
      <section className="v12-s v12-auto" id="problems">
        <div className="v12-wrap">
          <div className="v12-head">
            <span className="pillb mb-4">Real problems, real families</span>
            <h2>
              <span className="g">Family life runs on memory.</span>
              <br />
              Memory forgets.
            </h2>
          </div>

          <div className="v12-pg">
            {/* Folder 1: Health */}
            <article className="v12-pc v12-c1">
              <span className="lab">Health</span>
              <div className="fill">
                <span className="v12-note-hand text-[#BE123C]">
                  forgets at night
                  <svg viewBox="0 0 46 28" className="mt-1 h-7 w-11 fill-none stroke-current stroke-[2]" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 4C12 2 26 6 38 22M30 20l9 3 1-10" />
                  </svg>
                </span>
                <div className="v12-mini right-[2%] top-[48px] -rotate-2 sm:left-[26%] sm:right-auto sm:top-[44px]">
                  <LwIcon name="pill" tone="r" size="sm" />
                  <div>
                    Papa · BP tablet
                    <small>Missed 8:30 PM</small>
                  </div>
                  <span className="ml-auto rounded-full bg-[var(--rose)] px-2.5 py-1 text-[11px] font-bold text-[#B91C1C]">
                    Missed
                  </span>
                </div>
                <div className="v12-mini right-[2%] top-[128px] rotate-2 sm:right-[6%]">
                  <div className="flex">
                    <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-[#5B3FE4] text-xs font-extrabold text-white">
                      R
                    </span>
                    <span className="-ml-2.5 grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-[#F472B6] text-xs font-extrabold text-white">
                      P
                    </span>
                  </div>
                  <div>
                    2 caregivers alerted
                    <small>30 minutes after schedule</small>
                  </div>
                </div>
              </div>
              <div className="v12-pn">
                <h3>Papa missed his tablet</h3>
                <hr />
                <p className="q">
                  &ldquo;He takes four tablets a day. Some days he forgets, and I only find out at night.&rdquo;
                </p>
                <div className="v12-fx">
                  <i>&#10003;</i>
                  <span>
                    A reminder at the right time. If a dose is missed, every caregiver gets an alert.{" "}
                    <Link href="/medicine-reminders" className="text-[#BE123C] underline">
                      Guide &#8594;
                    </Link>
                  </span>
                </div>
              </div>
            </article>

            {/* Folder 2: Money */}
            <article className="v12-pc v12-c2">
              <span className="lab">Money</span>
              <div className="fill">
                <span className="v12-note-hand r text-[#9A3412]">
                  late fee. again!
                  <svg viewBox="0 0 46 28" className="mt-1 h-7 w-11 fill-none stroke-current stroke-[2]" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 4C12 2 26 6 38 22M30 20l9 3 1-10" />
                  </svg>
                </span>
                <div className="v12-receipt" aria-hidden>
                  <i style={{ width: "60%" }} />
                  <i />
                  <i style={{ width: "80%" }} />
                  <i style={{ width: "40%" }} />
                  <i />
                </div>
                <div className="v12-mini right-[4%] top-[88px] rotate-3">
                  <LwIcon name="scan" tone="a" size="sm" />
                  <div>
                    ₹1,840
                    <small>Due 22 Nov</small>
                  </div>
                </div>
                <div className="v12-mini right-[2%] top-[146px] -rotate-2 sm:left-[32%] sm:right-auto">
                  <span className="rounded-full bg-[var(--rose)] px-2.5 py-1 text-[11px] font-bold text-[#B91C1C]">
                    Overdue
                  </span>
                  <span>Water bill · 3 Oct</span>
                </div>
              </div>
              <div className="v12-pn">
                <h3>The water bill was 12 days late</h3>
                <hr />
                <p className="q">
                  &ldquo;Bills come on paper, SMS and WhatsApp. One slips and the late fee arrives.&rdquo;
                </p>
                <div className="v12-fx">
                  <i>&#10003;</i>
                  <span>
                    Scan or lock it in Autopilot. Every due date sits in one list, urgent first.{" "}
                    <Link href="/autopilot" className="text-[#9A3412] underline">
                      Calculator &#8594;
                    </Link>
                  </span>
                </div>
              </div>
            </article>

            {/* Folder 3: Family */}
            <article className="v12-pc v12-c3">
              <span className="lab">Family</span>
              <div className="fill">
                <span className="v12-note-hand text-[#1D4ED8]">
                  who&apos;s doing what?
                  <svg viewBox="0 0 46 28" className="mt-1 h-7 w-11 fill-none stroke-current stroke-[2]" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 4C12 2 26 6 38 22M30 20l9 3 1-10" />
                  </svg>
                </span>
                <div className="v12-bub right-[2%] top-[34px] sm:left-[32%] sm:right-auto">Did anyone call Mummy?</div>
                <div className="v12-bub me right-[2%] top-[86px] sm:right-[5%]">Who&apos;s taking her tomorrow?</div>
                <div className="v12-bub right-[2%] top-[138px] !border-emerald-500/45 sm:left-[18%] sm:right-auto">
                  Priya: I am. Marked on the calendar.
                </div>
              </div>
              <div className="v12-pn">
                <h3>Nobody knows who is taking Mummy</h3>
                <hr />
                <p className="q">
                  &ldquo;Five people, one group chat, and the doctor visit is tomorrow.&rdquo;
                </p>
                <div className="v12-fx">
                  <i>&#10003;</i>
                  <span>
                    One shared calendar and hub. Mark it done and everyone sees it instantly.{" "}
                    <Link href="/family-hub" className="text-[#1D4ED8] underline">
                      Family Hub &#8594;
                    </Link>
                  </span>
                </div>
              </div>
            </article>

            {/* Folder 4: Safety */}
            <article className="v12-pc v12-c4">
              <span className="lab">Safety</span>
              <div className="fill">
                <div className="absolute inset-x-0 bottom-0 top-[30px] overflow-hidden rounded-[22px]">
                  <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
                    <rect width="400" height="200" fill="#E9F1EC" />
                    <ellipse cx="60" cy="150" rx="70" ry="40" fill="#D2EBDD" />
                    <path d="M0 20C80 40 160 0 260 30S380 20 400 40V0H0z" fill="#CFE6F7" />
                    <g stroke="#fff" strokeLinecap="round" fill="none">
                      <path d="M-10 120L410 70" strokeWidth="14" />
                      <path d="M140 -10L190 210" strokeWidth="12" />
                      <path d="M300 -10L260 210" strokeWidth="10" />
                      <path d="M-10 180L410 150" strokeWidth="7" />
                    </g>
                    <path d="M80 112L180 98 240 86 310 76" stroke="#5B3FE4" strokeWidth="3" strokeDasharray="6 6" fill="none" />
                    <circle cx="80" cy="112" r="30" fill="rgba(16,185,129,0.18)" stroke="#10B981" strokeDasharray="4 4" />
                    <circle cx="80" cy="112" r="8" fill="#fff" stroke="#5B3FE4" strokeWidth="3" />
                    <circle cx="240" cy="86" r="13" fill="#F472B6" stroke="#fff" strokeWidth="3" />
                    <text x="240" y="91" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
                      A
                    </text>
                  </svg>
                </div>
                <span className="v12-note-hand r z-[4] text-[#5B3FE4]">
                  is she back yet?
                  <svg viewBox="0 0 46 28" className="mt-1 h-7 w-11 fill-none stroke-current stroke-[2]" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 4C12 2 26 6 38 22M30 20l9 3 1-10" />
                  </svg>
                </span>
                <div className="v12-mini left-[6%] top-[144px] z-[4]">
                  <LwIcon name="pin" tone="g" size="sm" />
                  <div>
                    Anjali is 2 km from Home
                    <small>Live now</small>
                  </div>
                </div>
              </div>
              <div className="v12-pn">
                <h3>Is Mummy back from the clinic?</h3>
                <hr />
                <p className="q">
                  &ldquo;She went alone and isn&apos;t picking up. I keep calling.&rdquo;
                </p>
                <div className="v12-fx">
                  <i>&#10003;</i>
                  <span>
                    Share live location with people you choose, for as long as you choose.{" "}
                    <Link href="/family-safety" className="text-[var(--v)] underline">
                      Safety Guide &#8594;
                    </Link>
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <HowItWorksSectionV12 />
    </>
  );
}
