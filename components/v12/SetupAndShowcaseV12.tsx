"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/components/cn";
import { LwIcon, type LwIconName, type LwIconTone } from "@/components/v12/LwIcon";

const NOTES = [
  { label: "Problem", text: "Five apps, one group chat, too much memory.", bg: "#FFE680", left: 3, top: 6, rot: -4 },
  { label: "Goal", text: "One card per person. The right people alerted.", bg: "#FFC8DD", left: 35, top: 12, rot: 2.5 },
  { label: "Solution", text: "Family Hub, set up in minutes.", bg: "#C9E4FF", left: 67, top: 5, rot: -2 }
] as const;

type GanttItem = { name: string; s: number; l: number; primary?: boolean };
const INITIAL_GANTT: GanttItem[] = [
  { name: "Add your family", s: 0, l: 1, primary: true },
  { name: "Choose modules", s: 0, l: 2 },
  { name: "Set reminders", s: 1, l: 3 },
  { name: "Invite caregivers", s: 2, l: 2, primary: true },
  { name: "Scan bills and papers", s: 3, l: 3 },
  { name: "Turn on location (optional)", s: 5, l: 2 }
];

const CHAPTERS = [
  {
    h: "Everyone in one place.",
    was: "Five apps and a family group chat.",
    now: "One card per person, with their medicines, bills and health.",
    img: "/v12/screen-hub.webp",
    alt: "Family Hub screen inside LifeWise"
  },
  {
    h: "Never miss a due date.",
    was: "Bills and refills buried in notes.",
    now: "Every bill, subscription and refill in one list, urgent first.",
    img: "/v12/screen-reminders.webp",
    alt: "Reminders screen inside LifeWise"
  },
  {
    h: "See the whole day at a glance.",
    was: "Who needs what, and when?",
    now: "Personal and family tasks on one calendar, from week to year.",
    img: "/v12/screen-calendar.webp",
    alt: "Shared Calendar screen inside LifeWise"
  },
  {
    h: "Know how the family is doing.",
    was: "No idea if tablets were taken.",
    now: "A daily score, tasks done and a PDF report in one tap.",
    img: "/v12/screen-reports.webp",
    alt: "Reports and Life Score screen inside LifeWise"
  }
] as const;

type ShelfSlot = { x: number; row: 0 | 1; lx: number; ly: number };

const SHELF_SLOTS: ShelfSlot[] = [
  { x: 80, row: 0, lx: 80, ly: 44 },
  { x: 200, row: 0, lx: 200, ly: 120 },
  { x: 320, row: 0, lx: 320, ly: 44 },
  { x: 440, row: 0, lx: 440, ly: 120 },
  { x: 560, row: 0, lx: 560, ly: 44 },
  { x: 680, row: 0, lx: 680, ly: 120 },
  { x: 800, row: 0, lx: 800, ly: 44 },
  { x: 920, row: 0, lx: 920, ly: 120 },
  { x: 80, row: 1, lx: 80, ly: 326 },
  { x: 200, row: 1, lx: 200, ly: 392 },
  { x: 320, row: 1, lx: 320, ly: 326 },
  { x: 440, row: 1, lx: 440, ly: 392 },
  { x: 560, row: 1, lx: 560, ly: 326 },
  { x: 680, row: 1, lx: 680, ly: 392 },
  { x: 800, row: 1, lx: 800, ly: 326 },
  { x: 920, row: 1, lx: 920, ly: 392 }
];

const SHELF_ITEMS = [
  { key: "pill", label: "Medicine reminders", href: "/medicine-reminders" },
  { key: "bill", label: "Bill scanning", href: "/autopilot" },
  { key: "cal", label: "Family calendar", href: "/life-score" },
  { key: "shield", label: "Insurance vault", href: "/insurance-vault" },
  { key: "heart", label: "Life Score", href: "/life-score" },
  { key: "bell", label: "Missed-dose alerts", href: "/medicine-reminders" },
  { key: "coins", label: "Family ledger", href: "/family-money" },
  { key: "mic", label: "Voice in Hindi", href: "/wiseai" },
  { key: "house", label: "Family Hub", href: "/family-hub" },
  { key: "car", label: "Vehicle papers", href: "/insurance-vault" },
  { key: "pin", label: "Safe places", href: "/family-safety" },
  { key: "case", label: "Family trips", href: "/family-trips" },
  { key: "gym", label: "Fitness tracking", href: "/guides" },
  { key: "phone", label: "The LifeWise app", href: "/get" },
  { key: "box", label: "Document vault", href: "/insurance-vault" },
  { key: "orb", label: "WiseAI", href: "/wiseai" }
] as const;

const TIMELINE: {
  time: string;
  icon: LwIconName;
  tone: LwIconTone;
  title: string;
  prob: string;
  fix: string;
}[] = [
  {
    time: "7:30 AM",
    icon: "pill",
    tone: "v",
    title: "Papa's BP tablet",
    prob: "The morning gets busy and he forgets.",
    fix: "A voice reminder plays in his language. He taps done and you see it."
  },
  {
    time: "10:15 AM",
    icon: "receipt",
    tone: "a",
    title: "The electricity bill",
    prob: "The paper bill is somewhere in a drawer.",
    fix: "Scan it. The amount and due date are saved, with a reminder."
  },
  {
    time: "1:00 PM",
    icon: "pin",
    tone: "g",
    title: "Mummy reaches the clinic",
    prob: "She went alone and you wonder if she got there.",
    fix: "A safe-place alert tells you the moment she arrives."
  },
  {
    time: "4:30 PM",
    icon: "cal",
    tone: "b",
    title: "Who is collecting the medicines?",
    prob: "Two people each assume the other is going.",
    fix: "Assign it on the shared calendar. When one marks it done, everyone sees it."
  },
  {
    time: "8:30 PM",
    icon: "bell",
    tone: "r",
    title: "A missed evening dose",
    prob: "You find out the next morning.",
    fix: "Caregivers are alerted within 30 minutes, while it still matters."
  }
];

function ShelfObj({ type }: { type: string }) {
  switch (type) {
    case "pill":
      return (
        <>
          <rect x="-26" y="-92" width="52" height="92" rx="12" fill="#E07A52" />
          <rect x="-30" y="-110" width="60" height="22" rx="8" fill="#E3B04B" />
          <rect x="-20" y="-70" width="40" height="40" rx="8" fill="#FBF4E8" />
          <path d="M0-62v24M-12-50h24" stroke="#E07A52" strokeWidth="6" strokeLinecap="round" />
        </>
      );
    case "bill":
      return (
        <>
          <path d="M-30-100h60v100l-10-7-10 7-10-7-10 7-10-7-10 7z" fill="#FBF4E8" />
          <rect x="-20" y="-86" width="26" height="6" rx="3" fill="#D9CDB8" />
          <rect x="-20" y="-72" width="38" height="6" rx="3" fill="#D9CDB8" />
          <circle cx="0" cy="-40" r="14" fill="#E3B04B" />
          <path d="M2-50l-8 14h6l-2 10 9-14h-6z" fill="#8A5A12" />
        </>
      );
    case "cal":
      return (
        <>
          <rect x="-34" y="-84" width="68" height="84" rx="12" fill="#FBF4E8" />
          <path d="M-34-72a12 12 0 0 1 12-12h44a12 12 0 0 1 12 12v14h-68z" fill="#5B3FE4" />
          <path d="M-16-42h6v24M-2-42h18l-10 24" fill="none" stroke="#4A3322" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case "shield":
      return (
        <>
          <path d="M0-104l36 13v28c0 26-16 40-36 48-20-8-36-22-36-48v-28z" fill="#6B4DFF" />
          <path d="M-16-56l12 12 22-22" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case "heart":
      return (
        <>
          <path d="M0-8C-44-34-52-62-36-80c12-12 28-6 36 6 8-12 24-18 36-6 16 18 8 46-36 72z" fill="#E55B6B" />
          <path d="M-28-52h14l7-12 9 22 7-10h14" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case "bell":
      return (
        <>
          <path d="M0-98c-22 0-36 16-36 40 0 28-12 36-12 36h96s-12-8-12-36c0-24-14-40-36-40z" fill="#E3B04B" />
          <circle cx="0" cy="-10" r="9" fill="#C98F2A" />
        </>
      );
    case "coins":
      return (
        <>
          <ellipse cx="0" cy="-8" rx="40" ry="12" fill="#C98F2A" />
          <rect x="-40" y="-30" width="80" height="22" fill="#E3B04B" />
          <ellipse cx="0" cy="-30" rx="40" ry="12" fill="#F0C65E" />
          <rect x="-40" y="-52" width="80" height="22" fill="#E3B04B" />
          <ellipse cx="0" cy="-52" rx="40" ry="12" fill="#F0C65E" />
          <text x="0" y="-46" textAnchor="middle" fontSize="18" fontWeight="800" fill="#8A5A12" className="font-serif">
            ₹
          </text>
        </>
      );
    case "mic":
      return (
        <>
          <rect x="-14" y="-96" width="28" height="52" rx="14" fill="#4E8A91" />
          <path d="M-26-60a26 26 0 0 0 52 0M0-34v28M-16-6h32" fill="none" stroke="#3B5368" strokeWidth="6" strokeLinecap="round" />
        </>
      );
    case "house":
      return (
        <>
          <rect x="-40" y="-56" width="80" height="56" fill="#FBF4E8" />
          <path d="M-50-52L0-96l50 44z" fill="#E07A52" />
          <rect x="-10" y="-34" width="20" height="34" rx="4" fill="#4E8A91" />
        </>
      );
    case "car":
      return (
        <>
          <path d="M-52-16l10-26h64l14 26v16h-88z" fill="#3B5368" />
          <path d="M-36-38h26v13h-32zM-4-38h28l8 13H-4z" fill="#9CC9D0" />
          <circle cx="-28" cy="0" r="10" fill="#2A3B4A" />
          <circle cx="28" cy="0" r="10" fill="#2A3B4A" />
        </>
      );
    case "pin":
      return (
        <>
          <path d="M0-8C-36-48-44-62-44-76a44 44 0 0 1 88 0c0 14-8 28-44 68z" fill="#4E8A91" />
          <circle cx="0" cy="-76" r="16" fill="#FBF4E8" />
        </>
      );
    case "case":
      return (
        <>
          <rect x="-44" y="-62" width="88" height="62" rx="12" fill="#E07A52" />
          <path d="M-16-62v-12h32v12" fill="none" stroke="#B85A36" strokeWidth="6" />
          <rect x="-44" y="-34" width="88" height="6" fill="#B85A36" />
          <rect x="-6" y="-38" width="12" height="14" rx="3" fill="#E3B04B" />
        </>
      );
    case "gym":
      return (
        <>
          <rect x="-46" y="-28" width="16" height="28" rx="4" fill="#6B7A86" />
          <rect x="30" y="-28" width="16" height="28" rx="4" fill="#6B7A86" />
          <rect x="-30" y="-18" width="60" height="8" fill="#8D9AA5" />
          <rect x="-56" y="-22" width="10" height="16" rx="3" fill="#4E5B66" />
          <rect x="46" y="-22" width="10" height="16" rx="3" fill="#4E5B66" />
        </>
      );
    case "phone":
      return (
        <>
          <rect x="-28" y="-112" width="56" height="112" rx="12" fill="#2A3340" />
          <rect x="-24" y="-108" width="48" height="104" rx="9" fill="#F6F7FB" />
          <rect x="-10" y="-106" width="20" height="5" rx="2.5" fill="#2A3340" />
          <rect x="-18" y="-92" width="36" height="14" rx="5" fill="#EEEBFF" />
          <rect x="-18" y="-72" width="36" height="14" rx="5" fill="#DCF7EC" />
          <rect x="-18" y="-52" width="36" height="14" rx="5" fill="#FFEBD9" />
          <rect x="-10" y="-32" width="20" height="20" rx="6" fill="url(#v12lgrad)" />
        </>
      );
    case "box":
      return (
        <>
          <rect x="-40" y="-70" width="80" height="70" rx="8" fill="#C98F2A" />
          <rect x="-40" y="-70" width="80" height="14" rx="4" fill="#E3B04B" />
          <rect x="-18" y="-46" width="36" height="8" rx="4" fill="#FBF4E8" />
        </>
      );
    default:
      return (
        <>
          <circle cx="0" cy="-52" r="44" fill="url(#v12orbg)" />
          <path d="M0-76l6 16 16 6-16 6-6 16-6-16-16-6 16-6z" fill="#fff" />
          <rect x="-22" y="-6" width="44" height="6" rx="3" fill="#D9CDB8" />
        </>
      );
  }
}

export function SetupDeskSectionV12() {
  const notesBoxRef = useRef<HTMLDivElement>(null);
  const wLanesRef = useRef<HTMLDivElement>(null);

  const [gantt, setGantt] = useState<GanttItem[]>(INITIAL_GANTT);
  const [doneMap, setDoneMap] = useState<Record<number, boolean>>({});

  const doneCount = Object.values(doneMap).filter(Boolean).length;

  const dragNote = (e: React.PointerEvent<HTMLDivElement>, rot: number) => {
    if (e.button > 0 || !notesBoxRef.current) return;
    const el = e.currentTarget;
    const box = notesBoxRef.current;
    try { el.setPointerCapture(e.pointerId); } catch {}
    const sx = e.clientX;
    const sy = e.clientY;
    const px = Number(el.dataset.dx || 0);
    const py = Number(el.dataset.dy || 0);
    let x = px;
    let y = py;

    const paint = (s: number) => {
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${rot}deg) scale(${s})`;
    };
    el.style.zIndex = String(Date.now() % 10000);
    paint(1.06);

    const onMove = (ev: PointerEvent) => {
      const limX0 = -el.offsetLeft;
      const limX1 = box.clientWidth - el.offsetLeft - el.offsetWidth;
      const limY0 = -el.offsetTop;
      const limY1 = Math.max(120, box.clientHeight - el.offsetTop - el.offsetHeight);
      x = Math.min(limX1, Math.max(limX0, px + ev.clientX - sx));
      y = Math.min(limY1, Math.max(limY0, py + ev.clientY - sy));
      paint(1.06);
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      el.dataset.dx = String(x);
      el.dataset.dy = String(y);
      paint(1);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  const dragOrToggleBar = (e: React.PointerEvent<HTMLDivElement>, idx: number) => {
    if (e.button > 0 || !wLanesRef.current) return;
    const el = e.currentTarget;
    const wl = wLanesRef.current;
    try { el.setPointerCapture(e.pointerId); } catch {}
    const sx = e.clientX;
    let moved = false;
    let dx = 0;

    const onMove = (ev: PointerEvent) => {
      dx = ev.clientX - sx;
      if (Math.abs(dx) > 5) moved = true;
      if (moved) {
        el.style.transform = `translateX(${dx.toFixed(1)}px)`;
      }
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      el.style.transform = "";
      if (!moved) {
        setDoneMap((prev) => ({ ...prev, [idx]: !prev[idx] }));
        return;
      }
      const colW = wl.clientWidth / 7;
      const colShift = Math.round(dx / colW);
      if (colShift !== 0) {
        setGantt((prev) =>
          prev.map((g, gi) =>
            gi === idx ? { ...g, s: Math.max(0, Math.min(7 - g.l, g.s + colShift)) } : g
          )
        );
      }
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  return (
    <section className="v12-s v12-auto" id="setup">
      <div className="v12-wrap">
        <div className="v12-head">
          <span className="pillb mb-4">Why we built it</span>
          <h2>
            <span className="g">Problem, goal, solution,</span>
            <br />
            and how you start.
          </h2>
        </div>

        <div className="v12-dots v12-canvas-glow relative mx-auto max-w-[1080px] rounded-[32px] bg-[#FBF7F0] p-5 shadow-[var(--sh)] select-none sm:rounded-[44px] sm:p-8">
          <div className="relative z-10 mb-4 flex items-center justify-between">
            <span className="v12-hint-dot inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-4 py-2 text-xs font-bold text-[var(--mute)] shadow-sm">
              Drag the notes. Move the bars. Tap a bar to tick it off.
            </span>
          </div>

          <div ref={notesBoxRef} className="relative grid gap-3.5 md:block md:h-[230px]">
            {NOTES.map((n) => (
              <div
                key={n.label}
                onPointerDown={(e) => dragNote(e, n.rot)}
                style={{
                  background: n.bg,
                  "--stk-x": `${n.left}%`,
                  "--stk-y": `${n.top}px`,
                  transform: `rotate(${n.rot}deg)`,
                  touchAction: "none"
                } as React.CSSProperties}
                className="relative cursor-grab rounded-[6px_6px_22px_6px] p-5 shadow-[0_22px_30px_-16px_rgba(15,23,42,0.4)] active:cursor-grabbing md:absolute md:left-[var(--stk-x)] md:top-[var(--stk-y)] md:w-[min(30%,260px)]"
              >
                <span
                  aria-hidden
                  className="absolute -top-3 left-1/2 -ml-9 h-[22px] w-[70px] -rotate-3 bg-white/70 shadow-sm"
                />
                <small className="mb-2 block text-[13px] font-extrabold text-slate-900">
                  {n.label}
                </small>
                <b className="block text-base font-extrabold leading-[1.15] tracking-[-0.03em] text-[#2B2250] sm:text-xl">
                  {n.text}
                </b>
              </div>
            ))}
          </div>

          <div className="relative mt-6 rounded-[28px] border border-[var(--line)] bg-white/88 px-4 pb-5 pt-4 sm:rounded-[32px] sm:px-6 sm:pb-6 sm:pt-5">
            <div className="mb-8 flex items-center justify-between font-extrabold">
              <span>Your first week</span>
              <span className="text-[13px] font-bold text-[var(--mute)]">
                {doneCount} of 6 done
              </span>
            </div>

            <div ref={wLanesRef} className="relative h-[312px]">
              {[1, 2, 3, 4, 5, 6, 7].map((d, i) => (
                <div
                  key={d}
                  style={{ left: `${(i / 7) * 100}%` }}
                  className="absolute inset-y-0 border-l border-dashed border-slate-900/15"
                >
                  <small className="absolute -top-6 left-1 whitespace-nowrap text-[10px] font-bold text-[var(--mute)] sm:left-2 sm:text-[11px]">
                    <span className="sm:hidden">D{d}</span>
                    <span className="hidden sm:inline">Day {d}</span>
                  </small>
                </div>
              ))}

              {gantt.map((g, i) => {
                const dn = !!doneMap[i];
                return (
                  <div
                    key={g.name}
                    onPointerDown={(e) => dragOrToggleBar(e, i)}
                    style={{
                      top: `${i * 52 + 4}px`,
                      left: `${(g.s / 7) * 100}%`,
                      width: `${(g.l / 7) * 100}%`,
                      touchAction: "none"
                    }}
                    className={cn(
                      "absolute flex h-[42px] cursor-grab items-center gap-2 overflow-hidden whitespace-nowrap rounded-full px-3.5 text-[11px] font-bold transition-colors sm:px-4 sm:text-[13.5px] active:cursor-grabbing",
                      dn
                        ? "bg-[var(--mint)] text-[#065F46] line-through"
                        : g.primary
                          ? "bg-gradient-to-r from-[var(--v)] to-[var(--v2)] text-white shadow-[0_14px_30px_-14px_rgba(91,63,228,0.65)]"
                          : "bg-[#7C5CFF]/15 text-[#3B3F8F]"
                    )}
                  >
                    <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full border-2 border-current text-[11px]">
                      {dn ? "\u2713" : ""}
                    </span>
                    <span className="truncate">{g.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const INITIAL_SHELF_ORDER = SHELF_SLOTS.map((_, idx) => idx);

export function ShelfSectionV12() {
  const router = useRouter();
  const stageRef = useRef<HTMLDivElement>(null);
  const [slotOrder, setSlotOrder] = useState<number[]>(INITIAL_SHELF_ORDER);
  const [drag, setDrag] = useState<{
    itemIdx: number;
    dx: number;
    dy: number;
    hoverSlot: number;
  } | null>(null);

  const isRearranged = slotOrder.some((v, i) => v !== i);

  const findNearestSlot = (ptrSvgX: number, ptrSvgY: number) => {
    const targetRow = ptrSvgY < 330 ? 0 : 1;
    let bestSlot = targetRow === 0 ? 0 : 8;
    let bestDist = Infinity;
    SHELF_SLOTS.forEach((sl, si) => {
      if (sl.row !== targetRow) return;
      const dist = Math.abs(sl.x - ptrSvgX);
      if (dist < bestDist) {
        bestDist = dist;
        bestSlot = si;
      }
    });
    return bestSlot;
  };

  const onShelfItemDown = (
    e: React.PointerEvent<Element>,
    itemIdx: number,
    href: string
  ) => {
    if (e.button > 0 || !stageRef.current) return;
    e.preventDefault();
    const el = e.currentTarget;
    const stage = stageRef.current;
    try { el.setPointerCapture(e.pointerId); } catch {}
    const fromSlot = slotOrder.indexOf(itemIdx);
    const sx = e.clientX;
    const sy = e.clientY;
    let moved = false;
    let latestHover = fromSlot;

    const toSvgDelta = (clientX: number, clientY: number) => {
      const rect = stage.getBoundingClientRect();
      const scaleX = 1000 / Math.max(1, rect.width);
      const scaleY = 560 / Math.max(1, rect.height);
      const dx = (clientX - sx) * scaleX;
      const dy = (clientY - sy) * scaleY;
      const ptrSvgX = (clientX - rect.left) * scaleX;
      const ptrSvgY = (clientY - rect.top) * scaleY;
      latestHover = findNearestSlot(ptrSvgX, ptrSvgY);
      return { dx, dy, hoverSlot: latestHover };
    };

    const onMove = (ev: PointerEvent) => {
      if (Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) > 6) moved = true;
      if (!moved) return;
      const next = toSvgDelta(ev.clientX, ev.clientY);
      setDrag({ itemIdx, ...next });
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      setDrag(null);
      if (!moved) {
        router.push(href);
        return;
      }
      if (latestHover !== fromSlot) {
        setSlotOrder((prev) => {
          const next = [...prev];
          const targetItem = next[latestHover];
          next[latestHover] = itemIdx;
          next[fromSlot] = targetItem;
          return next;
        });
      }
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  return (
    <section className="v12-auto scroll-mt-24 py-4" aria-label="LifeWise features shelf">
      <div className="relative mx-2 overflow-hidden rounded-[32px] bg-[#F1EADB] py-12 text-[#4A3322] font-serif sm:mx-4 sm:rounded-[48px] sm:py-16">
        <div className="v12-wrap">
          <h2 className="text-center font-serif text-[34px] font-medium leading-[1.04] tracking-[-0.02em] sm:text-[66px]">
            A shelf of everything
            <br />
            LifeWise does.
          </h2>
          <p className="mx-auto mt-3 max-w-[640px] text-center font-serif text-base opacity-85 sm:text-xl">
            Drag any feature between the top and bottom shelves to organise it, or tap an item to open its guide.
          </p>

          <div
            ref={stageRef}
            className="relative mx-auto mt-8 aspect-[1000/560] max-w-[1000px] select-none touch-none"
          >
            <svg
              viewBox="0 0 1000 560"
              className="absolute inset-0 h-full w-full overflow-visible"
              role="img"
              aria-label="A wooden shelf holding draggable objects that represent LifeWise features"
            >
              <defs>
                <linearGradient id="v12wood" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#C77C47" />
                  <stop offset="1" stopColor="#9C5630" />
                </linearGradient>
                <linearGradient id="v12lgrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#7C5CFF" />
                  <stop offset=".55" stopColor="#FF5FA2" />
                  <stop offset="1" stopColor="#FFB43A" />
                </linearGradient>
                <radialGradient id="v12orbg" cx=".35" cy=".3">
                  <stop offset="0" stopColor="#9C86FF" />
                  <stop offset="1" stopColor="#5B3FE4" />
                </radialGradient>
              </defs>

              <path d="M30 270L950 270 905 345 -15 345z" fill="rgba(120,86,50,0.12)" />
              <path d="M30 540L950 540 905 560 -15 560z" fill="rgba(120,86,50,0.10)" />
              <rect x="40" y="250" width="920" height="14" rx="3" fill="url(#v12wood)" />
              <rect x="40" y="250" width="920" height="4" rx="2" fill="rgba(255,255,255,0.28)" />
              <rect x="40" y="520" width="920" height="14" rx="3" fill="url(#v12wood)" />
              <rect x="40" y="520" width="920" height="4" rx="2" fill="rgba(255,255,255,0.28)" />

              {/* Drop slot indicators on planks while dragging */}
              {drag
                ? SHELF_SLOTS.map((sl, si) => {
                    const py = sl.row === 0 ? 248 : 518;
                    const active = drag.hoverSlot === si;
                    return (
                      <ellipse
                        key={si}
                        cx={sl.x}
                        cy={py}
                        rx={active ? 44 : 34}
                        ry={active ? 9 : 6}
                        fill={active ? "rgba(91, 63, 228, 0.35)" : "rgba(156, 86, 48, 0.14)"}
                        stroke={active ? "#5B3FE4" : "transparent"}
                        strokeWidth={active ? 2 : 0}
                      />
                    );
                  })
                : null}

              {/* Render all items cleanly ordered so dragged item floats on top */}
              {SHELF_ITEMS.map((item, idx) => ({ item, idx }))
                .sort((a, b) => (drag?.itemIdx === a.idx ? 1 : drag?.itemIdx === b.idx ? -1 : 0))
                .map(({ item, idx }) => {
                  const slotIdx = slotOrder.indexOf(idx);
                  const slot = SHELF_SLOTS[slotIdx];
                  const plankY = slot.row === 0 ? 250 : 520;
                  const isDragging = drag?.itemIdx === idx;
                  const isSwapTarget = drag !== null && drag.hoverSlot === slotIdx && !isDragging;
                  const tx = slot.x + (isDragging ? drag.dx : 0);
                  const ty = plankY + (isDragging ? drag.dy : 0);

                  return (
                    <g
                      key={item.key}
                      role="button"
                      tabIndex={0}
                      aria-label={`${item.label} (drag to rearrange or tap to open guide)`}
                      onPointerDown={(e) => onShelfItemDown(e, idx, item.href)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") router.push(item.href);
                      }}
                      style={{
                        transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px)`,
                        transition: isDragging
                          ? "none"
                          : "transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)",
                        touchAction: "none"
                      }}
                      className="group cursor-grab active:cursor-grabbing"
                    >
                      <title>{item.label}</title>
                      <ellipse
                        cx="0"
                        cy="3"
                        rx="38"
                        ry="5"
                        fill={isDragging ? "rgba(74,51,34,0.10)" : "rgba(74,51,34,0.2)"}
                      />
                      <g
                        aria-hidden="true"
                        className={cn(
                          "transition-transform duration-200 ease-out",
                          isDragging
                            ? "pointer-events-none scale-110 -translate-y-4"
                            : isSwapTarget
                              ? "pointer-events-none -translate-y-2 scale-95 opacity-75"
                              : drag === null && "group-hover:-translate-y-2.5"
                        )}
                      >
                        <ShelfObj type={item.key} />
                      </g>
                    </g>
                  );
                })}
            </svg>

            {/* Floating cream labels track their assigned slot smoothly */}
            {SHELF_ITEMS.map((item, idx) => {
              const slotIdx = slotOrder.indexOf(idx);
              const slot = SHELF_SLOTS[slotIdx];
              const isDragging = drag?.itemIdx === idx;
              const leftPct = (slot.lx + (isDragging ? drag.dx : 0)) / 10;
              const topPct = (slot.ly + (isDragging ? drag.dy : 0)) / 5.6;

              return (
                <button
                  key={item.key}
                  type="button"
                  onPointerDown={(e) => onShelfItemDown(e, idx, item.href)}
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                    transition: isDragging
                      ? "none"
                      : "left 0.38s cubic-bezier(0.22, 1, 0.36, 1), top 0.38s cubic-bezier(0.22, 1, 0.36, 1)",
                    touchAction: "none"
                  }}
                  className={cn(
                    "absolute z-10 inline-flex min-h-[26px] -translate-x-1/2 -translate-y-1/2 cursor-grab items-center whitespace-nowrap rounded-[12px] bg-white/95 px-2.5 py-1 font-serif text-[clamp(9.5px,1.2vw,14px)] text-[#4A3322] shadow-[0_10px_24px_-10px_rgba(74,51,34,0.35)] hover:bg-white hover:text-[#5B3FE4] active:cursor-grabbing",
                    isDragging && "pointer-events-none z-30 scale-105 bg-white text-[#5B3FE4] shadow-[0_20px_36px_-12px_rgba(91,63,228,0.45)]",
                    slot.row === 1 && "hidden md:inline-flex"
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 font-sans text-sm sm:text-base">
            <span>
              20 modules, one shelf.{" "}
              <Link href="/features" className="font-bold text-[#5B3FE4] hover:underline">
                See every module
              </Link>
            </span>
            {isRearranged ? (
              <button
                type="button"
                onClick={() => setSlotOrder(INITIAL_SHELF_ORDER)}
                className="rounded-full border border-[#4A3322]/25 bg-white/80 px-3.5 py-1 text-xs font-bold text-[#4A3322] transition hover:bg-white"
              >
                Reset shelf
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SetupShowcaseShelfDayV12() {
  const chapRef = useRef<HTMLDivElement>(null);
  const prevChapRef = useRef(0);
  const [activeChap, setActiveChap] = useState(0);

  // True scroll-driven 4-chapter phone showcase
  useEffect(() => {
    const chap = chapRef.current;
    if (!chap) return;
    let raf = 0;
    const sync = () => {
      raf = 0;
      if (window.innerWidth < 901) return;
      const r = chap.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(0.999, Math.max(0, -r.top / Math.max(1, r.height - vh)));
      const next = Math.floor(p * CHAPTERS.length);
      if (prevChapRef.current !== next) {
        prevChapRef.current = next;
        setActiveChap(next);
      }
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <SetupDeskSectionV12 />

      {/* 4. PINNED 4-CHAPTER PHONE SHOWCASE (Tightened 250vh Scroll Trigger + Tap Tabs on Mobile) */}
      <div ref={chapRef} id="showcase" className="relative scroll-mt-20 lg:h-[240vh]">
        <div className="v12-wrap grid items-center gap-8 py-8 lg:sticky lg:top-0 lg:h-screen lg:grid-cols-2 lg:gap-12 lg:py-16">
          <div className="order-2 lg:order-1">
            <p className="mb-3 text-sm font-bold text-[var(--v)]">Inside LifeWise</p>

            {/* Mobile switcher buttons */}
            <div className="mb-4 flex flex-wrap gap-2 lg:hidden">
              {CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.h}
                  type="button"
                  onClick={() => setActiveChap(idx)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-bold",
                    activeChap === idx
                      ? "border-[var(--v)] bg-[var(--v)] text-white"
                      : "border-[var(--line)] bg-[var(--card)] text-[var(--mute)]"
                  )}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>

            <div className="relative min-h-[250px] sm:min-h-[280px]">
              {CHAPTERS.map((ch, idx) => {
                const on = activeChap === idx;
                return (
                  <div
                    key={ch.h}
                    className={cn(
                      "transition-all duration-500",
                      on
                        ? "relative opacity-100 translate-y-0"
                        : "pointer-events-none absolute inset-0 opacity-0 translate-y-6"
                    )}
                  >
                    <h2 className="text-[32px] font-extrabold leading-[1.06] tracking-[-0.04em] sm:text-[52px]">
                      {ch.h}
                    </h2>
                    <p className="mt-5 text-[17px] text-[var(--mute)] line-through decoration-rose-500/50">
                      {ch.was}
                    </p>
                    <p className="mt-2.5 max-w-[440px] text-[19px] font-bold">
                      {ch.now}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex gap-1.5">
              {CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.h}
                  type="button"
                  aria-label={`View chapter ${idx + 1}: ${ch.h}`}
                  onClick={() => setActiveChap(idx)}
                  className="inline-flex h-7 items-center py-2"
                >
                  <span
                    className={cn(
                      "block h-1.5 rounded-full transition-all duration-300",
                      activeChap === idx ? "w-12 bg-[var(--v)]" : "w-7 bg-[var(--line)]"
                    )}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="relative order-1 grid place-items-center lg:order-2">
            <div
              aria-hidden
              className="pointer-events-none absolute h-[320px] w-[320px] rounded-full sm:h-[430px] sm:w-[430px]"
              style={{ background: "radial-gradient(closest-side,rgba(124,92,255,0.3),transparent)" }}
            />
            <div className="v12-ph" style={{ "--w": "min(290px, 68vw)" } as React.CSSProperties}>
              <div className="scr">
                {CHAPTERS.map((ch, idx) => (
                  <Image
                    key={ch.h}
                    src={ch.img}
                    alt={ch.alt}
                    width={420}
                    height={850}
                    sizes="(max-width: 900px) 265px, 290px"
                    className={cn(
                      "absolute inset-0 h-full w-full object-cover object-top transition-all duration-500",
                      activeChap === idx ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
                    )}
                  />
                ))}
              </div>
              <Image
                src="/v12/iphone-frame.webp"
                alt=""
                width={460}
                height={930}
                aria-hidden
                className="frm h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      <ShelfSectionV12 />

      {/* 5. A DAY WITH LIFEWISE (Center Spine Alternating Timeline) */}
      <section className="v12-s v12-auto">
        <div className="v12-wrap">
          <div className="v12-head">
            <span className="pillb mb-4">A day with LifeWise</span>
            <h2>
              <span className="g">Five moments.</span>
              <br />
              Five worries gone.
            </h2>
          </div>

          <div className="v12-tl">
            {TIMELINE.map((ev) => (
              <div key={ev.time} className="v12-ev">
                <div className="v12-evc v12-card">
                  <div className="flex items-center gap-3 text-2xl font-extrabold tracking-[-0.03em]">
                    <LwIcon name={ev.icon} tone={ev.tone} size="md" />
                    <span>{ev.time}</span>
                  </div>
                  <h3 className="mt-3.5 text-[19px] font-extrabold tracking-[-0.02em]">
                    {ev.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] text-[var(--mute)]">{ev.prob}</p>
                  <div className="v12-fx">
                    <i style={{ background: "var(--mint)" }}>&#10003;</i>
                    <span>{ev.fix}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
