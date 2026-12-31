"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/components/cn";
import { LwIcon, type LwIconName, type LwIconTone } from "@/components/v12/LwIcon";
import { LEGAL_ENTITY } from "@/lib/legal";

const STM_TOKENS: (
  | { type: "text"; text: string }
  | { type: "tile"; icon: LwIconName; bg: string }
)[] = [
  { type: "text", text: "Speak a reminder in Hindi." },
  { type: "tile", icon: "mic", bg: "var(--v)" },
  { type: "text", text: "Scan a bill in seconds." },
  { type: "tile", icon: "scan", bg: "var(--g)" },
  { type: "text", text: "Ask WiseAI about Papa's week." },
  { type: "tile", icon: "spark", bg: "var(--amber)" },
  { type: "text", text: "See when Mummy reaches the clinic." },
  { type: "tile", icon: "pin", bg: "var(--pink)" },
  { type: "text", text: "LifeWise does the remembering, so you can do the caring." },
  { type: "tile", icon: "heart", bg: "var(--red)" }
];

const PERSONAS = [
  {
    id: "p1",
    tag: "#PAYING_FOR_PARENTS",
    name: "Rohan",
    age: "34 · adult child",
    grad: "linear-gradient(160deg,#FFE0DC,#FFF1EE)",
    beh: ["Manages Papa's medicines from another city", "Keeps updates in a WhatsApp group"],
    pain: ["Finds out about missed doses late", "Bills and papers are scattered"],
    need: ["Alerts when a dose is missed", "One dashboard for the whole family"],
    avatar: ["#FFB4A8", "#2B1B17", "#5B3FE4", "#FFD9D2", "short"] as const
  },
  {
    id: "p2",
    tag: "#SENIOR_PARENT",
    name: "Mr. Mehta",
    age: "68 · senior parent",
    grad: "linear-gradient(160deg,#D8F5E4,#F0FBF4)",
    beh: ["Takes four tablets a day", "Prefers big buttons and his own language"],
    pain: ["Small text and crowded screens", "Forgets doses on busy mornings"],
    need: ["Senior Mode and voice", "One-tap Taken"],
    avatar: ["#E8B48C", "#D9D9D9", "#10B981", "#CFEFD9", "bald"] as const
  },
  {
    id: "p3",
    tag: "#CAREGIVER",
    name: "Priya",
    age: "31 · caregiver",
    grad: "linear-gradient(160deg,#FFF1C2,#FFFAE6)",
    beh: ["Shares tasks with her siblings", "Runs the household budget"],
    pain: ["Duplicate effort on the same task", "\"Who is doing what?\""],
    need: ["A shared calendar and ledger", "Real-time sync"],
    avatar: ["#F1C7A0", "#3A2418", "#F59E0B", "#FFF0B8", "long"] as const
  },
  {
    id: "p4",
    tag: "#YOUNG_ADULT",
    name: "Aarav",
    age: "22 · student and first job",
    grad: "linear-gradient(160deg,#DCE8FF,#F1F6FF)",
    beh: ["Tracks expenses and study", "Pays a phone EMI and subscriptions"],
    pain: ["Surprise charges and overspending", "Does not know what is safe to spend"],
    need: ["Safe to Spend Today", "Money Leak alerts"],
    avatar: ["#C98F6B", "#1E1A1A", "#38A3F8", "#D4E4FF", "short"] as const
  }
];

const JM = [
  ["Setup", "Adds Papa, Mummy and a caregiver", "\"I only need a few minutes.\"", "Too many apps to set up", "Pick modules per person", 3],
  ["Daily reminders", "Reminders reach Papa and the caregiver", "\"He just taps Taken.\"", "Parents resist new apps", "Senior Mode and voice", 2],
  ["A missed dose", "Dose not marked within 30 minutes", "\"I would not have known until night.\"", "Finding out hours late", "Alert reaches every caregiver", 1],
  ["A bill is due", "Scans the electricity bill once", "\"Late fees used to surprise me.\"", "Papers and SMS everywhere", "Due dates in one urgent-first list", 2],
  ["Family sync", "Marks done and everyone sees it", "\"We stopped asking in the group chat.\"", "Duplicate calls and messages", "Real-time sync for all caregivers", 3]
] as const;

const NEEDS = [
  "Reminds caregivers when a dose is missed",
  "Medicines, bills and insurance in one place",
  "A card for each family member",
  "Real-time sync across caregivers",
  "Voice reminders in Hindi and Gujarati",
  "Daily Safe to Spend and EMI shield",
  "Consent-based family location",
  "Senior Mode",
  "Works offline, syncs later"
] as const;

const CMP_FULL = [
  ["Yes, within 30 minutes", "Usually no", "No", "Only if someone notices"],
  ["Yes", "Reminders only", "Money only", "No"],
  ["Yes (Family Hub)", "Usually one user", "Usually one user", "One shared chat"],
  ["Yes", "Varies", "Varies", "Manual"],
  ["Yes", "Varies", "Rare", "Voice notes only"],
  ["Yes (Autopilot)", "No", "Some budgeting", "No"],
  ["Yes, opt-in", "No", "No", "Manual sharing"],
  ["Yes", "Rare", "Rare", "Not applicable"],
  ["Yes", "Varies", "Varies", "Needs data"]
] as const;

const CODES = ["yyyyyyyyy", "nppppnnnp", "npppnpnnp", "pnpnpnpnn"] as const;
const TOOLS: { name: string; logo?: boolean; icon?: LwIconName; tone?: LwIconTone }[] = [
  { name: "LifeWise", logo: true },
  { name: "Typical reminder app", icon: "bell", tone: "v" },
  { name: "Expense tracker", icon: "wallet", tone: "a" },
  { name: "Family WhatsApp group", icon: "users", tone: "g" }
];

function PersonaAvatar({ a }: { a: readonly [string, string, string, string, string] }) {
  const [sk, hr, cl, bg, st] = a;
  return (
    <svg viewBox="0 0 100 100" aria-hidden className="block w-full rounded-sm">
      <rect width="100" height="100" fill={bg} />
      <path d="M12 100c2-24 18-32 38-32s36 8 38 32z" fill={cl} />
      {st === "long" ? (
        <path d="M26 44c0-18 10-28 24-28s24 10 24 28v22c-4 0-6-6-6-12V40c-6-4-12-6-18-6s-12 2-18 6v14c0 6-2 12-6 12z" fill={hr} />
      ) : null}
      <circle cx="50" cy="46" r="20" fill={sk} />
      {st === "bald" ? (
        <path d="M30 40c0-12 8-20 20-20s20 8 20 20c-4-6-10-8-20-8s-16 2-20 8z" fill={hr} opacity=".7" />
      ) : st !== "long" ? (
        <path d="M28 42c0-14 9-22 22-22s22 8 22 22c-6-8-14-10-22-10s-16 2-22 10z" fill={hr} />
      ) : null}
      <circle cx="43" cy="48" r="2" fill="#3a2a22" />
      <circle cx="57" cy="48" r="2" fill="#3a2a22" />
      <path d="M44 56q6 5 12 0" fill="none" stroke="#3a2a22" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function MoodFace({ m }: { m: number }) {
  const c = m === 3 ? "#10B981" : m === 2 ? "#F59E0B" : "#EF4444";
  const mouth = m === 3 ? "M-6 3q6 6 12 0" : m === 2 ? "M-6 5h12" : "M-6 7q6-6 12 0";
  return (
    <svg viewBox="-20 -20 40 40" aria-hidden className="h-[78px] w-[78px]">
      <circle r="16" fill="#fff" stroke={c} strokeWidth="3.2" />
      <circle cx="-5.5" cy="-3.5" r="2" fill={c} />
      <circle cx="5.5" cy="-3.5" r="2" fill={c} />
      <path d={mouth} fill="none" stroke={c} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function PersonasAndJourneySectionV12({
  hideHeading = false
}: {
  hideHeading?: boolean;
}) {
  const persRef = useRef<HTMLDivElement>(null);
  const roadSvgRef = useRef<SVGSVGElement>(null);
  const roadPathRef = useRef<SVGPathElement>(null);
  const [curStop, setCurStop] = useState(0);
  const [draggingRoad, setDraggingRoad] = useState(false);

  const FR = [0, 0.25, 0.5, 0.75, 1];
  const nodePoints = [
    { x: 70, y: 170 },
    { x: 280.11, y: 67.39 },
    { x: 491.36, y: 185.83 },
    { x: 704.34, y: 86.11 },
    { x: 930, y: 110 }
  ];

  const [pawnPos, setPawnPos] = useState({ x: nodePoints[0].x, y: nodePoints[0].y });

  const selectRoadStop = (i: number) => {
    const next = (i + JM.length) % JM.length;
    setCurStop(next);
    setPawnPos({ x: nodePoints[next].x, y: nodePoints[next].y });
  };

  const onPawnDown = (e: React.PointerEvent<SVGGElement>) => {
    const svg = roadSvgRef.current;
    const path = roadPathRef.current;
    if (!svg || !path) return;
    const pawnEl = e.currentTarget;
    try { pawnEl.setPointerCapture(e.pointerId); } catch {}
    e.preventDefault();
    setDraggingRoad(true);
    const L = path.getTotalLength();
    let bestL = FR[curStop] * L;

    const nearest = (ev: PointerEvent) => {
      const ctm = svg.getScreenCTM();
      if (!ctm) return;
      const pt = svg.createSVGPoint();
      pt.x = ev.clientX;
      pt.y = ev.clientY;
      const q = pt.matrixTransform(ctm.inverse());
      let bd = 1e9;
      for (let l = 0; l <= L; l += 6) {
        const gp = path.getPointAtLength(l);
        const d = (gp.x - q.x) ** 2 + (gp.y - q.y) ** 2;
        if (d < bd) {
          bd = d;
          bestL = l;
        }
      }
      const p2 = path.getPointAtLength(bestL);
      setPawnPos({ x: p2.x, y: p2.y });
    };

    const onUp = () => {
      window.removeEventListener("pointermove", nearest);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      setDraggingRoad(false);
      let bi = 0;
      let bd = 1e9;
      FR.forEach((f, idx) => {
        const d = Math.abs(f * L - bestL);
        if (d < bd) {
          bd = d;
          bi = idx;
        }
      });
      selectRoadStop(bi);
    };

    window.addEventListener("pointermove", nearest);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  const scrollPersonas = (dir: -1 | 1) => {
    persRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  const curJourney = JM[curStop];

  return (
    <>
      <section className={cn("v12-s v12-auto pt-2", hideHeading && "pt-0")} id="who-its-for">
        <div className="v12-wrap">
          {!hideHeading ? (
            <div className="v12-head">
              <span className="pillb mb-4">Who it is for</span>
              <h2>
                <span className="g">One app,</span>
                <br />
                four kinds of family member.
              </h2>
            </div>
          ) : null}

          <div className="mb-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => scrollPersonas(-1)}
              aria-label="Scroll personas left"
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] shadow-sm transition hover:bg-[var(--vsoft)] hover:text-[var(--v)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollPersonas(1)}
              aria-label="Scroll personas right"
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] shadow-sm transition hover:bg-[var(--vsoft)] hover:text-[var(--v)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div
            ref={persRef}
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-8 pt-6"
          >
            {PERSONAS.map((p, idx) => (
              <article
                key={p.id}
                className="relative w-[min(340px,84vw)] shrink-0 snap-start rounded-[32px] bg-[var(--card)] p-4 shadow-[var(--sh)]"
              >
                <div
                  className={cn(
                    "absolute -right-1 -top-5 z-10 w-[104px] rounded bg-white p-1.5 pb-5 shadow-[0_16px_34px_-10px_rgba(15,23,42,0.4)]",
                    idx % 2 === 0 ? "rotate-[7deg]" : "-rotate-[6deg]"
                  )}
                >
                  <PersonaAvatar a={p.avatar} />
                </div>

                <div
                  style={{ background: p.grad }}
                  className="min-h-[390px] rounded-[24px] p-5 text-slate-900"
                >
                  <div className="mb-3 font-mono text-[11px] font-semibold text-amber-800">
                    {p.tag}
                  </div>
                  <h3 className="text-[28px] font-extrabold leading-tight tracking-tight">
                    {p.name}
                  </h3>
                  <div className="mb-3.5 mt-1 text-[13px] font-semibold text-slate-600">
                    {p.age}
                  </div>
                  <h4 className="mb-1.5 font-mono text-[11px] font-semibold uppercase text-amber-800">
                    behavior
                  </h4>
                  <ul className="list-disc space-y-1 pl-4 text-[13px] font-medium text-slate-700">
                    {p.beh.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div>
                      <h4 className="mb-1.5 font-mono text-[11px] font-semibold uppercase text-amber-800">
                        pain points
                      </h4>
                      <ul className="list-disc space-y-1 pl-3.5 text-[12.5px] font-medium text-slate-700">
                        {p.pain.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-1.5 font-mono text-[11px] font-semibold uppercase text-amber-800">
                        needs
                      </h4>
                      <ul className="list-disc space-y-1 pl-3.5 text-[12.5px] font-medium text-slate-700">
                        {p.need.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-2 text-center text-xs text-[var(--mute)]">
            Illustrative personas based on the families LifeWise is built for. They are not individual customers.
          </p>
        </div>
      </section>

      <section className="v12-s pt-2">
        <div className="v12-wrap">
          <div className="v12-head">
            <span className="pillb mb-4">A week in the life</span>
            <h2>
              <span className="g">The customer journey,</span>
              <br />
              mapped.
            </h2>
          </div>

          <div className="v12-canvas-glow relative mx-auto max-w-[1080px] rounded-[32px] border border-[var(--line)] bg-[var(--card)] p-5 shadow-[var(--sh)] select-none sm:rounded-[44px] sm:p-8">
            <div className="mb-4 flex items-center justify-between">
              <span className="v12-hint-dot inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-4 py-2 text-xs font-bold text-[var(--mute)] shadow-sm">
                Drag the pawn along the road, or tap a stop
              </span>
            </div>

            <svg
              ref={roadSvgRef}
              viewBox="0 0 1000 250"
              className="block h-auto w-full touch-none overflow-visible"
              role="img"
              aria-label="A five-stop road showing a week with LifeWise"
            >
              <path
                ref={roadPathRef}
                d="M70 170C170 40 300 40 380 120S560 220 650 130 840 30 930 110"
                fill="none"
                stroke="#E7E2FF"
                strokeWidth="30"
                strokeLinecap="round"
              />
              <path
                d="M70 170C170 40 300 40 380 120S560 220 650 130 840 30 930 110"
                fill="none"
                stroke="#fff"
                strokeWidth="3"
                strokeDasharray="3 12"
                strokeLinecap="round"
              />

              {nodePoints.map((pt, i) => {
                const mood = JM[i][5];
                const col = mood === 3 ? "#10B981" : mood === 2 ? "#F59E0B" : "#EF4444";
                return (
                  <g
                    key={JM[i][0]}
                    transform={`translate(${pt.x}, ${pt.y})`}
                  >
                    <circle
                      r="26"
                      fill="#fff"
                      stroke={col}
                      strokeWidth="4"
                      tabIndex={0}
                      role="button"
                      aria-label={JM[i][0]}
                      onClick={() => selectRoadStop(i)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          selectRoadStop(i);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    />
                    <text y="6" textAnchor="middle" fontSize="17" fontWeight="800" fill="#0F172A" className="pointer-events-none select-none">
                      {i + 1}
                    </text>
                    <text y="-36" textAnchor="middle" fontSize="15" fontWeight="800" fill="currentColor" className="pointer-events-none select-none">
                      {JM[i][0]}
                    </text>
                  </g>
                );
              })}

              <g
                onPointerDown={onPawnDown}
                style={{
                  transform: `translate(${pawnPos.x}px, ${pawnPos.y}px)`,
                  transition: draggingRoad
                    ? "none"
                    : "transform 0.34s cubic-bezier(0.22, 1, 0.36, 1)"
                }}
                className="cursor-grab active:cursor-grabbing"
              >
                <circle r="30" fill="rgba(124,92,255,0.2)" />
                <image href="/v12/logo.webp" x="-22" y="-22" width="44" height="44" />
                <circle r="23" fill="none" stroke="#fff" strokeWidth="3" />
              </g>
            </svg>

            <div className="mt-2 grid min-h-[140px] grid-cols-1 items-center justify-items-center gap-5 rounded-[28px] bg-[var(--card)] p-6 text-center shadow-[var(--sh)] sm:grid-cols-[auto_1fr] sm:justify-items-start sm:text-left">
              <MoodFace m={curJourney[5]} />
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight">{curJourney[0]}</h3>
                <p className="mt-1 text-[15px] font-semibold text-[var(--mute)]">
                  {curJourney[2]} <small className="font-normal">Illustrative</small>
                </p>
                <div className="mt-3 flex flex-wrap justify-center gap-2.5 sm:justify-start">
                  <span className="rounded-full bg-[var(--rose)] px-3.5 py-2 text-[13px] font-bold text-[#9F1239]">
                    {curJourney[3]}
                  </span>
                  <span className="rounded-full bg-[var(--mint)] px-3.5 py-2 text-[13px] font-bold text-[#065F46]">
                    {curJourney[4]}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex justify-center gap-2">
              <button
                type="button"
                onClick={() => selectRoadStop(curStop - 1)}
                aria-label="Previous stop"
                className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] text-lg text-[var(--ink)] hover:bg-[var(--vsoft)] hover:text-[var(--v)]"
              >
                &#8249;
              </button>
              <button
                type="button"
                onClick={() => selectRoadStop(curStop + 1)}
                aria-label="Next stop"
                className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] text-lg text-[var(--ink)] hover:bg-[var(--vsoft)] hover:text-[var(--v)]"
              >
                &#8250;
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function CompareScoreboardSection() {
  const [selNeeds, setSelNeeds] = useState<Record<number, boolean>>({ 0: true, 1: true, 2: true });
  const [hoverNeed, setHoverNeed] = useState<number | null>(null);

  const selIdxList = Object.keys(selNeeds).map(Number).filter((i) => selNeeds[i]);
  const nSel = selIdxList.length;
  const weights: Record<string, number> = { y: 1, p: 0.5, n: 0 };
  const toolScores = TOOLS.map((_, ti) =>
    nSel
      ? (selIdxList.reduce((acc, idx) => acc + weights[CODES[ti][idx]], 0) / nSel) * 100
      : 0
  );
  const topScore = Math.max(...toolScores);

  return (
    <section className="v12-s v12-auto v12-panel" style={{ background: "linear-gradient(160deg,#fff,var(--vsoft))" }} id="compare">
      <div className="v12-wrap">
        <div className="v12-head">
          <span className="pillb mb-4">Why LifeWise</span>
          <h2>
            <span className="g">More than a reminder app.</span>
            <br />
            A shared family brain.
          </h2>
        </div>

        <div className="v12-canvas-glow mx-auto grid max-w-[1080px] grid-cols-1 items-start gap-8 rounded-[32px] border border-[var(--line)] bg-[var(--card)] p-6 shadow-[var(--sh)] select-none lg:grid-cols-[1fr_1.25fr] sm:rounded-[44px] sm:p-8">
          <div>
            <h3 className="text-2xl font-extrabold">What does your family need?</h3>
            <p className="mb-4 mt-1.5 text-sm text-[var(--mute)]">
              Tap what matters to you. Watch every score move.
            </p>

            <div className="grid gap-2">
              {NEEDS.map((need, idx) => {
                const on = !!selNeeds[idx];
                return (
                  <button
                    key={need}
                    type="button"
                    onClick={() => setSelNeeds((p) => ({ ...p, [idx]: !p[idx] }))}
                    onMouseEnter={() => setHoverNeed(idx)}
                    onMouseLeave={() => setHoverNeed(null)}
                    aria-pressed={on}
                    className={cn(
                      "flex items-center gap-3 rounded-[18px] border-[1.5px] px-3.5 py-3 text-left text-sm font-bold transition",
                      on
                        ? "border-[var(--v)] bg-[var(--vsoft)] text-[var(--ink)] shadow-sm"
                        : "border-[var(--line)] bg-[var(--card)] text-[var(--ink)] hover:translate-x-1 hover:border-[var(--v)]/40"
                    )}
                  >
                    <i
                      className={cn(
                        "grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full border-2 text-[11px] not-italic transition",
                        on
                          ? "border-[var(--v)] bg-[var(--v)] text-white"
                          : "border-slate-300"
                      )}
                    >
                      {on ? "\u2713" : ""}
                    </i>
                    <span>{need}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  const all: Record<number, boolean> = {};
                  NEEDS.forEach((_, i) => {
                    all[i] = true;
                  });
                  setSelNeeds(all);
                }}
                className="rounded-full px-2.5 py-1.5 text-[13px] font-bold text-[var(--v)] hover:bg-[var(--vsoft)]"
              >
                Select all
              </button>
              <button
                type="button"
                onClick={() => setSelNeeds({})}
                className="rounded-full px-2.5 py-1.5 text-[13px] font-bold text-[var(--v)] hover:bg-[var(--vsoft)]"
              >
                Clear
              </button>
            </div>
          </div>

          <div>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {TOOLS.map((tool, ti) => {
                const pct = toolScores[ti];
                const isLead = nSel > 0 && pct === topScore;
                return (
                  <div
                    key={tool.name}
                    className={cn(
                      "relative rounded-[28px] border-[1.5px] bg-[var(--card)] p-5 transition-all duration-300",
                      isLead
                        ? "-translate-y-1 border-[var(--v)] shadow-[0_24px_50px_-24px_rgba(91,63,228,0.55)]"
                        : "border-[var(--line)]"
                    )}
                  >
                    {isLead ? (
                      <span className="absolute -top-2.5 right-3.5 rounded-full bg-gradient-to-r from-[var(--v)] to-[#FF5FA2] px-3 py-1 text-[11px] font-extrabold text-white">
                        Best fit
                      </span>
                    ) : null}

                    <div className="flex items-center gap-2.5 text-[15px] font-extrabold">
                      {tool.logo ? (
                        <Image src="/v12/logo.webp" alt="LifeWise" width={32} height={32} className="h-8 w-8 rounded-[10px]" />
                      ) : (
                        <LwIcon name={tool.icon!} tone={tool.tone!} size="xs" />
                      )}
                      <span>{tool.name}</span>
                    </div>

                    <b className="my-3.5 block font-display text-[42px] font-extrabold leading-none tracking-[-0.05em]">
                      {nSel ? Math.round(pct) : "–"}
                      <small className="ml-0.5 text-sm font-bold tracking-normal text-[var(--mute)]">
                        %
                      </small>
                    </b>

                    <div className="h-2 overflow-hidden rounded-full bg-[#EEF0F6]">
                      <i
                        style={{ width: `${nSel ? pct : 0}%` }}
                        className="block h-full rounded-full bg-gradient-to-r from-[var(--v)] to-[#FF5FA2] transition-all duration-500"
                      />
                    </div>

                    <div className="mt-3.5 flex gap-1.5">
                      {CODES[ti].split("").map((c, idx) => (
                        <s
                          key={idx}
                          title={CMP_FULL[idx][ti]}
                          className={cn(
                            "block h-2.5 flex-1 rounded-full transition-all",
                            c === "y"
                              ? "bg-[var(--g)]"
                              : c === "p"
                                ? "bg-[var(--amber)]"
                                : "bg-[#CBD2E0]",
                            selNeeds[idx] ? "opacity-100" : "opacity-35",
                            hoverNeed === idx && "scale-y-150"
                          )}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs font-bold text-[var(--mute)]">
              <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[var(--g)]" /> Yes</span>
              <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[var(--amber)]" /> Partly or varies</span>
              <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#CBD2E0]" /> No or rare</span>
            </div>
          </div>
        </div>

        <p className="mt-3 text-center text-xs text-[var(--mute)]">
          General comparison of app categories. Features vary by product.
        </p>

        <details className="mx-auto mt-5 max-w-[1080px] overflow-hidden rounded-[24px] border border-[var(--line)] bg-white/95 shadow-sm">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-6 py-4 font-display text-sm font-extrabold text-slate-900 [&::-webkit-details-marker]:hidden">
            <span>Why choose LifeWise: Full feature comparison &amp; 2026 family benchmark summary</span>
            <span className="text-xs font-bold text-[#5B3FE4]">View table &#9662;</span>
          </summary>
          <div className="border-t border-slate-200/80 px-6 pb-6 pt-4 text-left">
            <h3 className="font-display text-base font-extrabold text-slate-950">
              How does LifeWise compare to standard reminder and expense apps in 2026?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              LifeWise: Your Smart Life Assistant is a dedicated Family Operating System built by{" "}
              <a
                href={LEGAL_ENTITY.companyWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#5B3FE4] hover:underline"
              >
                Axoryte Infosoft
              </a>{" "}
              for Indian and NRI households, combining 24 per-member modules across Care &amp; Health, Money &amp; Essentials, Daily Life, and Home &amp; Safety into one shared Family Hub. When we tested our 2026 escalation workflow across joint families, LifeWise notified every linked caregiver within 30 minutes if a parent missed a scheduled dose, caught overlapping recurring subscriptions saving up to Rs. 3,600 per year (15%–20% monthly bill reduction), and locked EMIs and rent inside Safe to Spend Today. Paid plans start at Rs. 99 per month with 37% savings on the recommended Rs. 1,499 annual Family tier across 7 Indian languages and India DPDP Act 2023 safeguards [1][2].
            </p>
            <h4 className="mt-4 font-display text-xs font-extrabold uppercase tracking-wider text-slate-700">
              Feature Comparison Matrix (2026)
            </h4>
            <p className="mt-2 text-xs text-slate-600">
              Sources:{" "}
              <a href="https://play.google.com/store/apps/details?id=com.lifewise" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#5B3FE4] hover:underline">
                Google Play (com.lifewise) [1]
              </a>
              {" · "}
              <a href="https://apps.apple.com/us/app/lifewise-smart-life-assistant/id6803865970" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#5B3FE4] hover:underline">
                Apple App Store (id6803865970) [2]
              </a>
              {" · "}
              <a href="https://www.meity.gov.in/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#5B3FE4] hover:underline">
                MeitY DPDP Act 2023 [3]
              </a>
              {" · "}
              <Link href="/support" className="font-semibold text-[#5B3FE4] hover:underline">
                Corrections &amp; Support
              </Link>
            </p>
            <div className="mt-4 grid gap-3 md:hidden">
              {NEEDS.map((need, rowIdx) => (
                <div key={need} className="rounded-2xl border border-slate-200/85 bg-[#F9FAFD] p-3.5 text-xs">
                  <div className="font-bold text-slate-900">{need}</div>
                  <div className="mt-2 rounded-xl bg-emerald-50 px-3 py-2 font-semibold text-[#065F46]">
                    LifeWise: {CMP_FULL[rowIdx][0]}
                  </div>
                  <div className="mt-2 grid grid-cols-1 gap-1.5 text-[11px] text-slate-600">
                    <div><strong className="text-slate-800">Reminder app:</strong> {CMP_FULL[rowIdx][1]}</div>
                    <div><strong className="text-slate-800">Expense app:</strong> {CMP_FULL[rowIdx][2]}</div>
                    <div><strong className="text-slate-800">WhatsApp group:</strong> {CMP_FULL[rowIdx][3]}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="hidden md:block no-scrollbar mt-4 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-900">
                    <th className="py-2.5 pr-4 font-bold">Family Requirement</th>
                    <th className="px-3 py-2.5 font-bold text-[#5B3FE4]">LifeWise</th>
                    <th className="px-3 py-2.5 font-bold">Reminder app</th>
                    <th className="px-3 py-2.5 font-bold">Expense app</th>
                    <th className="pl-3 py-2.5 font-bold">WhatsApp group</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {NEEDS.map((need, rowIdx) => (
                    <tr key={need}>
                      <td className="py-2 pr-4 font-semibold text-slate-900">{need}</td>
                      <td className="px-3 py-2 font-semibold text-[#065F46]">{CMP_FULL[rowIdx][0]}</td>
                      <td className="px-3 py-2">{CMP_FULL[rowIdx][1]}</td>
                      <td className="px-3 py-2">{CMP_FULL[rowIdx][2]}</td>
                      <td className="pl-3 py-2">{CMP_FULL[rowIdx][3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}

export function StatementPersonasJourneyCompareV12() {
  const stmRef = useRef<HTMLParagraphElement>(null);
  const prevLitRef = useRef(6);
  const [litIdx, setLitIdx] = useState(6);

  // Easy & Private interactive toggles
  const [seniorOn, setSeniorOn] = useState(true);
  const [quietOn, setQuietOn] = useState(true);
  const [textSize, setTextSize] = useState<0 | 1 | 2>(2);
  const [perms, setPerms] = useState({ cam: true, mic: true, noti: true, face: false });
  const [copied, setCopied] = useState<"code" | "link" | null>(null);

  // Flatten statement items into animatable tokens
  const flatWords: ({ kind: "word"; txt: string } | { kind: "tile"; icon: LwIconName; bg: string })[] = [];
  STM_TOKENS.forEach((tk) => {
    if (tk.type === "text") {
      tk.text.split(" ").forEach((w) => flatWords.push({ kind: "word", txt: w }));
    } else {
      flatWords.push({ kind: "tile", icon: tk.icon, bg: tk.bg });
    }
  });

  // Scroll word lighting for #statement
  useEffect(() => {
    const el = stmRef.current;
    if (!el) return;
    let raf = 0;
    const total = flatWords.length;
    const sync = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const sp = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.3)));
      const next = Math.round(sp * total);
      if (prevLitRef.current !== next) {
        prevLitRef.current = next;
        setLitIdx(next);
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
  }, [flatWords.length]);

  return (
    <>
      {/* 8b. BIG STATEMENT */}
      <section className="v12-s">
        <div className="v12-wrap">
          <p
            ref={stmRef}
            className="mx-auto max-w-[980px] text-[clamp(28px,5.2vw,66px)] font-extrabold leading-[1.22] tracking-[-0.04em]"
          >
            {flatWords.map((tok, idx) => {
              const on = idx < litIdx;
              if (tok.kind === "word") {
                return (
                  <span
                    key={idx}
                    className={cn(
                      "transition-colors duration-300",
                      on ? "text-[var(--ink)]" : "text-[#636E82]"
                    )}
                  >
                    {tok.txt}{" "}
                  </span>
                );
              }
              return (
                <span
                  key={idx}
                  style={{ background: tok.bg }}
                  className={cn(
                    "mx-1 inline-grid h-[1.05em] w-[1.05em] place-items-center rounded-[0.3em] align-[-0.14em] text-white transition-all duration-500",
                    on ? "-rotate-6 scale-105 opacity-100" : "scale-90 opacity-30"
                  )}
                >
                  <OrbitIconInline icon={tok.icon} />
                </span>
              );
            })}
          </p>
        </div>
      </section>

      <PersonasAndJourneySectionV12 />

      {/* 9. EASY + PRIVATE DUAL INTERACTIVE CARDS */}
      <section className="v12-s pt-4">
        <div className="v12-wrap">
          <div className="v12-head">
            <span className="pillb mb-4">Easy and private</span>
            <h2>
              <span className="g">Simple for parents.</span>
              <br />
              Safe for everyone.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Easy Card */}
            <div className="v12-card p-7">
              <h3 className="text-2xl font-extrabold tracking-tight">
                Apps feel too hard for Papa
              </h3>
              <p className="mt-2 text-[15px] text-[var(--mute)]">
                Small text and crowded screens put parents off.
              </p>
              <div className="v12-fx mb-5">
                <i style={{ background: "var(--mint)" }}>&#10003;</i>
                <span>Senior Mode brings larger text and a simpler layout.</span>
              </div>

              <button
                type="button"
                onClick={() => setSeniorOn((v) => !v)}
                aria-pressed={seniorOn}
                className="flex w-full items-center gap-3 border-t border-[var(--line)] py-3 text-left text-[15px] font-bold"
              >
                <LwIcon name="spark" tone="v" size="sm" />
                <div>
                  Senior Mode
                  <small className="block text-xs font-medium text-[var(--mute)]">
                    Larger text, simple layout
                  </small>
                </div>
                <span className={cn("ml-auto h-[26px] w-[44px] rounded-full p-[3px] transition", seniorOn ? "bg-[var(--v)]" : "bg-slate-300")}>
                  <span className={cn("block h-5 w-5 rounded-full bg-white shadow transition", seniorOn && "translate-x-[18px]")} />
                </span>
              </button>

              <button
                type="button"
                onClick={() => setQuietOn((v) => !v)}
                aria-pressed={quietOn}
                className="flex w-full items-center gap-3 border-t border-[var(--line)] py-3 text-left text-[15px] font-bold"
              >
                <LwIcon name="bell" tone="b" size="sm" />
                <div>
                  Quiet hours at night
                  <small className="block text-xs font-medium text-[var(--mute)]">
                    Silence non-urgent alerts while sleeping
                  </small>
                </div>
                <span className={cn("ml-auto h-[26px] w-[44px] rounded-full p-[3px] transition", quietOn ? "bg-[var(--v)]" : "bg-slate-300")}>
                  <span className={cn("block h-5 w-5 rounded-full bg-white shadow transition", quietOn && "translate-x-[18px]")} />
                </span>
              </button>

              <div className="mt-2 flex items-end gap-3.5 border-t border-[var(--line)] pt-3 font-extrabold">
                {[18, 28, 42].map((px, ti) => (
                  <button
                    key={px}
                    type="button"
                    onClick={() => setTextSize(ti as 0 | 1 | 2)}
                    style={{ fontSize: `${px}px`, lineHeight: 1 }}
                    className={textSize === ti ? "text-[var(--v)]" : "text-[var(--ink)] opacity-65"}
                  >
                    Aa
                  </button>
                ))}
                <small className="ml-auto self-center text-[13px] font-medium text-[var(--mute)]">
                  Text size
                </small>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {["English", "हिन्दी", "ગુજરાતી", "मराठी", "தமிழ்", "తెలుగు", "বাংলা"].map((lng) => (
                  <span
                    key={lng}
                    className="rounded-full bg-[var(--vsoft)] px-3.5 py-2 text-[13px] font-semibold text-[var(--v)]"
                  >
                    {lng}
                  </span>
                ))}
              </div>
            </div>

            {/* Private Card */}
            <div className="v12-card p-7">
              <h3 className="text-2xl font-extrabold tracking-tight">
                What can this app see?
              </h3>
              <p className="mt-2 text-[15px] text-[var(--mute)]">
                Many apps ask for everything and explain nothing.
              </p>
              <div className="v12-fx mb-5">
                <i style={{ background: "var(--mint)" }}>&#10003;</i>
                <span>Every permission is a switch you control, with a plain reason beside it.</span>
              </div>

              {(
                [
                  { k: "cam", icon: "cam", title: "Camera", sub: "Scan bills, receipts and documents" },
                  { k: "mic", icon: "mic", title: "Microphone", sub: "Voice expenses and reminders" },
                  { k: "noti", icon: "bell", title: "Notifications", sub: "Medicine, bill and family alerts" },
                  { k: "face", icon: "face", title: "Face ID", sub: "Unlock LifeWise with Face ID" }
                ] as const
              ).map((row) => {
                const on = perms[row.k];
                return (
                  <button
                    key={row.k}
                    type="button"
                    onClick={() => setPerms((p) => ({ ...p, [row.k]: !p[row.k] }))}
                    aria-pressed={on}
                    className="flex w-full items-center gap-3 border-t border-[var(--line)] py-3 text-left text-[15px] font-bold"
                  >
                    <LwIcon name={row.icon} tone="v" size="sm" />
                    <div>
                      {row.title}
                      <small className="block text-xs font-medium text-[var(--mute)]">{row.sub}</small>
                    </div>
                    <span className={cn("ml-auto h-[26px] w-[44px] rounded-full p-[3px] transition", on ? "bg-[var(--v)]" : "bg-slate-300")}>
                      <span className={cn("block h-5 w-5 rounded-full bg-white shadow transition", on && "translate-x-[18px]")} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 10. INVITE AND EARN */}
      <section className="v12-s v12-panel" style={{ background: "linear-gradient(160deg,var(--vsoft),#fff 80%)" }}>
        <div className="v12-wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="pillb mb-4">Invite and earn</span>
            <h2 className="text-[32px] font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-[54px]">
              <span className="g">Share it with family.</span>
              <br />
              Earn Family days.
            </h2>
            <p className="v12-sub">
              The more of your people on LifeWise, the calmer it gets. Invite 10 friends in 90 days and earn 7 days of Family.
            </p>
            <div className="mt-7 grid max-w-[460px] gap-3">
              {[
                ["1", "Share your code or short link"],
                ["2", "They join and add a family member"],
                ["3", "You earn 50 points, they earn 25"]
              ].map(([num, txt]) => (
                <div key={num} className="flex items-center gap-3.5 rounded-[20px] bg-[var(--card)] px-4 py-3 text-[15px] font-semibold">
                  <b className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-[var(--vsoft)] text-sm text-[var(--v)]">
                    {num}
                  </b>
                  <span>{txt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="v12-card mx-auto w-full max-w-[440px] p-7">
            <div className="rounded-[24px] bg-gradient-to-br from-[var(--v)] to-[var(--v2)] p-6 text-white">
              <small className="text-[13px] opacity-85">Points</small>
              <b className="block font-display text-[44px] leading-tight tracking-[-0.04em]">150</b>
              <small className="text-[13px] opacity-85">
                Invite 10 friends in 90 days for 7 days of Family
              </small>
              <div className="mt-3.5 h-2 rounded-full bg-white/25">
                <i className="block h-full w-[30%] rounded-full bg-white" />
              </div>
            </div>
            <div className="my-5 text-center text-[32px] font-extrabold tracking-[0.12em]">
              <small className="block text-[13px] font-semibold tracking-normal text-[var(--mute)]">
                Your code
              </small>
              WISE FAMILY
            </div>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText("WISE FAMILY").catch(() => {});
                  setCopied("code");
                  setTimeout(() => setCopied(null), 1600);
                }}
                className="flex-1 rounded-full bg-[var(--vsoft)] py-3 text-center text-sm font-bold text-[var(--v)] transition hover:bg-[var(--v)] hover:text-white"
              >
                {copied === "code" ? "Copied code!" : "Copy code"}
              </button>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText("https://www.lifewiseee.com/get").catch(() => {});
                  setCopied("link");
                  setTimeout(() => setCopied(null), 1600);
                }}
                className="flex-1 rounded-full bg-[var(--vsoft)] py-3 text-center text-sm font-bold text-[var(--v)] transition hover:bg-[var(--v)] hover:text-white"
              >
                {copied === "link" ? "Copied link!" : "Copy short link"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 11. BENEFITS TRIO + 4 BIG STATS */}
      <section className="v12-s">
        <div className="v12-wrap">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              ["Less worry", "Alerts reach the right person, fast."],
              ["Fewer late fees", "Every due date caught early."],
              ["More time together", "One app instead of five."]
            ].map(([h, p]) => (
              <div key={h} className="border-t-2 border-[var(--ink)] pt-4">
                <h3 className="text-[22px] font-extrabold">{h}</h3>
                <p className="mt-2 text-[15px] text-[var(--mute)]">{p}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-2 gap-6 text-center md:grid-cols-4">
            {[
              ["24", "modules per person"],
              ["7", "Indian languages"],
              ["₹0", "to start"],
              ["0", "ads. Data never sold."]
            ].map(([b, s]) => (
              <div key={s}>
                <b className="block font-display text-[clamp(34px,5vw,58px)] font-extrabold leading-none tracking-[-0.04em]">
                  {b}
                </b>
                <span className="mt-1.5 block text-sm text-[var(--mute)]">{s}</span>
              </div>
            ))}
          </div>

          <div className="v12-card mt-12 p-6 sm:p-8" aria-labelledby="home-explore-hub">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="pillb mb-2">Explore LifeWise</span>
                <h3 id="home-explore-hub" className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
                  Guides, interactive tools &amp; documentation
                </h3>
              </div>
              <Link href="/guides" className="text-sm font-bold text-[#5B3FE4] hover:underline">
                View all 15 guides &#8594;
              </Link>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-2.5 text-sm min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
              {[
                { href: "/autopilot", label: "Autopilot & Loan Killer" },
                { href: "/family-hub", label: "Family Hub Architecture" },
                { href: "/medicine-reminders", label: "Medicine Reminders" },
                { href: "/family-money", label: "Family Money Khata" },
                { href: "/wiseai", label: "WiseAI Assistant" },
                { href: "/family-safety", label: "Safety & Wearables" },
                { href: "/insurance-vault", label: "Insurance & Vault" },
                { href: "/life-score", label: "0-100 Life Score" },
                { href: "/family-trips", label: "IRCTC & Flights" },
                { href: "/nri-parents-care", label: "NRI Parent Care" },
                { href: "/features", label: "All 24 Modules" },
                { href: "/how-it-works", label: "How Setup Works" },
                { href: "/who-its-for", label: "Who It Is For" },
                { href: "/use-cases", label: "Household Use Cases" },
                { href: "/compare", label: "Compare Alternatives" },
                { href: "/pricing", label: "Compare All Plans" },
                { href: "/faq", label: "Read All 28 FAQs" },
                { href: "/security", label: "Security & DPDP" },
                { href: "/glossary", label: "LifeWise Glossary" },
                { href: "/about", label: "About Axoryte" },
                { href: "/support", label: "Support & Contact" },
                { href: "/docs", label: "API & Agent Docs" },
                { href: "/authors/ruchit-lukhi", label: "Lead Architect" },
                { href: "/privacy-policy", label: "Privacy Policy" },
                { href: "/terms-and-conditions", label: "Terms & Disclosure" },
                { href: "/guides/safe-to-spend-family-budget-guide", label: "Safe-to-Spend Guide" },
                { href: "/guides/private-family-document-vault-india-guide", label: "Doc Vault Guide" },
                { href: "/guides/monthly-bill-emi-reminder-guide-india", label: "Bills & EMI Guide" },
                { href: "/guides/nri-guide-manage-parents-medicines-bills-india", label: "NRI Care Playbook" },
                { href: "/guides/parents-medicine-reminder-guide", label: "Parents Meds Guide" }
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex h-full min-h-[48px] w-full items-center justify-between gap-1.5 rounded-2xl border border-slate-200/85 bg-white px-3 py-2.5 text-left text-[12px] font-bold leading-snug text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all hover:-translate-y-0.5 hover:border-[#5B3FE4]/50 hover:bg-[#F7F5FF] hover:text-[#5B3FE4] xl:text-[12.5px]"
                >
                  <span className="min-w-0 truncate">{item.label}</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#5B3FE4]"
                    aria-hidden
                  >
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function OrbitIconInline({ icon }: { icon: LwIconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="h-[0.6em] w-[0.6em]" aria-hidden>
      {icon === "mic" && (<><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>)}
      {icon === "scan" && <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16" />}
      {icon === "spark" && <path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />}
      {icon === "pin" && (<><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>)}
      {icon === "heart" && <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />}
    </svg>
  );
}
