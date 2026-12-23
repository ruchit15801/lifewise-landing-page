"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { cn } from "@/components/cn";

type RoomKey = "kitchen" | "study" | "living" | "bedroom" | "garage" | "entrance";

const RM: Record<
  RoomKey,
  { n: string; r: [number, number, number, number]; t: string; h: string; g: string }
> = {
  kitchen: {
    n: "Kitchen",
    r: [160, 372, 294, 180],
    t: "Medicine reminders",
    h: "Papa forgot his tablet. Rohan knew within 30 minutes.",
    g: "/medicine-reminders"
  },
  study: {
    n: "Study",
    r: [466, 190, 294, 170],
    t: "Bills and Autopilot",
    h: "The bill was scanned once. No late fee this time.",
    g: "/autopilot"
  },
  living: {
    n: "Living room",
    r: [466, 372, 294, 180],
    t: "Family Hub",
    h: "Four people, one card each, one shared truth.",
    g: "/family-hub"
  },
  bedroom: {
    n: "Bedroom",
    r: [160, 190, 294, 170],
    t: "SOS and Senior Mode",
    h: "One tap tells everyone that Mummy is fine.",
    g: "/family-safety"
  },
  garage: {
    n: "Garage",
    r: [780, 392, 170, 168],
    t: "Vehicles and vault",
    h: "PUC and policy renewals, flagged weeks ahead.",
    g: "/insurance-vault"
  },
  entrance: {
    n: "Entrance",
    r: [20, 440, 120, 120],
    t: "Family location",
    h: "Mummy reached home. Everyone knows, nobody called.",
    g: "/family-safety"
  }
};

const ROOM_ANCHOR: Record<RoomKey, { x: number; y: number }> = {
  bedroom: { x: 325, y: 278 },
  study: { x: 618, y: 270 },
  kitchen: { x: 315, y: 454 },
  living: { x: 615, y: 444 },
  garage: { x: 865, y: 444 },
  entrance: { x: 82, y: 500 }
};

const HOBJ: { key: string; label: string; target: RoomKey; wrong: string; pos: [number, number] }[] = [
  { key: "pill", label: "Medicine", target: "kitchen", wrong: "Where Papa has breakfast", pos: [21, 86] },
  { key: "bill", label: "Bill", target: "study", wrong: "Where the desk is", pos: [33, 86] },
  { key: "phone", label: "Family Hub", target: "living", wrong: "Where everyone gathers", pos: [45, 86] },
  { key: "heart", label: "SOS", target: "bedroom", wrong: "Where Papa rests at night", pos: [57, 86] },
  { key: "car", label: "Car papers", target: "garage", wrong: "Where the car sleeps", pos: [69, 86] },
  { key: "pin", label: "Location", target: "entrance", wrong: "Where you come in", pos: [81, 86] }
];

function ObjSvg({ type }: { type: string }) {
  switch (type) {
    case "pill":
      return (
        <>
          <rect x="-26" y="-44" width="52" height="86" rx="13" fill="#E07A52" />
          <rect x="-30" y="-58" width="60" height="20" rx="8" fill="#E3B04B" />
          <rect x="-22" y="-56" width="44" height="5" rx="2.5" fill="#FDE68A" opacity=".65" />
          <rect x="-20" y="-24" width="40" height="44" rx="9" fill="#FBF4E8" />
          <path d="M0-14v24M-12-2h24" stroke="#E07A52" strokeWidth="6" strokeLinecap="round" />
        </>
      );
    case "bill":
      return (
        <>
          <path d="M-30-54h60v94l-10-6-10 6-10-6-10 6-10-6-10 6z" fill="#FBF4E8" stroke="#E5DAC5" strokeWidth="2" />
          <rect x="-20" y="-40" width="28" height="6" rx="3" fill="#D5C8B0" />
          <rect x="-20" y="-28" width="40" height="6" rx="3" fill="#D5C8B0" />
          <circle cx="0" cy="4" r="16" fill="#FDE047" />
          <path d="M2-7l-8 14h6l-2 10 9-14h-6z" fill="#8A5A12" />
        </>
      );
    case "phone":
      return (
        <>
          <rect x="-28" y="-58" width="56" height="106" rx="13" fill="#1E293B" />
          <rect x="-23" y="-53" width="46" height="96" rx="10" fill="#F8FAFC" />
          <rect x="-9" y="-50" width="18" height="4" rx="2" fill="#1E293B" />
          <rect x="-17" y="-38" width="34" height="15" rx="5" fill="#DDD6FE" />
          <rect x="-17" y="-17" width="34" height="15" rx="5" fill="#A7F3D0" />
          <rect x="-17" y="4" width="34" height="15" rx="5" fill="#FDE68A" />
          <circle cx="0" cy="30" r="7" fill="#7C5CFF" />
        </>
      );
    case "heart":
      return (
        <>
          <path d="M0 34C-46 6-54-24-36-42c13-13 28-6 36 7 8-13 23-20 36-7 18 18 10 48-36 76z" fill="#E11D48" />
          <path d="M-28-8h14l7-12 9 22 7-10h14" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case "car":
      return (
        <>
          <ellipse cx="0" cy="24" rx="46" ry="7" fill="rgba(15,23,42,0.16)" />
          <path d="M-48 2 L-38 -20 C-34 -26 -24 -28 -14 -28 H14 C25 -28 34 -24 40 -16 L50 2 C53 6 53 16 46 18 H-46 C-52 16 -52 6 -48 2 Z" fill="#3B82F6" />
          <path d="M-32 -2 L-24 -18 H22 L32 -2 Z" fill="#DBEAFE" />
          <rect x="-3" y="-19" width="4" height="17" fill="#3B82F6" />
          <path d="M40 6 H50 V12 H40 Z" fill="#FDE047" />
          <path d="M-50 6 H-42 V12 H-50 Z" fill="#F43F5E" />
          <circle cx="-26" cy="18" r="11" fill="#1E293B" />
          <circle cx="-26" cy="18" r="5" fill="#CBD5E1" />
          <circle cx="26" cy="18" r="11" fill="#1E293B" />
          <circle cx="26" cy="18" r="5" fill="#CBD5E1" />
        </>
      );
    default:
      return (
        <>
          <ellipse cx="0" cy="36" rx="22" ry="6" fill="rgba(15,23,42,0.15)" />
          <path d="M0 32C-32-4-38-18-38-30a38 38 0 0 1 76 0c0 12-6 26-38 62z" fill="#0D9488" />
          <circle cx="0" cy="-30" r="15" fill="#FBF4E8" />
          <circle cx="0" cy="-30" r="6" fill="#0D9488" />
        </>
      );
  }
}

export function ShelfTimelineHouseV12() {
  const houseRef = useRef<HTMLDivElement>(null);
  const [doneRooms, setDoneRooms] = useState<Partial<Record<RoomKey, boolean>>>({});
  const [placedRoom, setPlacedRoom] = useState<Partial<Record<number, RoomKey>>>({});
  const [dragState, setDragState] = useState<{
    idx: number;
    dx: number;
    dy: number;
    hoverRoom: RoomKey | null;
  } | null>(null);
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const [shakeIdx, setShakeIdx] = useState<number | null>(null);
  const [bubble, setBubble] = useState<{
    room: RoomKey;
    title: string;
    body: string;
    href?: string;
  } | null>(null);
  const [sunT, setSunT] = useState(0.12);

  const count = Object.values(doneRooms).filter(Boolean).length;
  const won = count === 6;

  const sky = useMemo(() => {
    const h = 6 + sunT * 15;
    const hh = Math.floor(h);
    const mm = Math.round(((h - hh) * 60) / 5) * 5;
    const finH = mm === 60 ? hh + 1 : hh;
    const finM = mm === 60 ? 0 : mm;
    const ap = finH >= 12 ? "PM" : "AM";
    const h12 = finH % 12 || 12;
    const label = `${h12}:${String(finM).padStart(2, "0")} ${ap}`;
    const night = finH >= 19 || finH < 6.3 || sunT > 0.78;
    const pal =
      sunT < 0.2
        ? ["#FFE6CF", "#E5F0FF"]
        : sunT < 0.6
          ? ["#D8EBFF", "#F4F9FF"]
          : sunT < 0.8
            ? ["#FFD7C2", "#EBDDFF"]
            : ["#CFCDF3", "#EAE8FA"];
    return { label, night, pal };
  }, [sunT]);

  const placeInRoom = (idx: number, rk: RoomKey) => {
    const item = HOBJ[idx];
    if (!item) return;
    if (item.target === rk) {
      setPlacedRoom((prev) => ({ ...prev, [idx]: rk }));
      setDoneRooms((prev) => ({ ...prev, [rk]: true }));
      setBubble({ room: rk, title: RM[rk].t, body: RM[rk].h, href: RM[rk].g });
      setPickedIdx(null);
    } else {
      setShakeIdx(idx);
      setTimeout(() => setShakeIdx(null), 420);
      setBubble({ room: rk, title: "Not quite", body: item.wrong });
    }
  };

  const detectRoomHit = (clientX: number, clientY: number): RoomKey | null => {
    const box = houseRef.current;
    if (!box) return null;
    const b = box.getBoundingClientRect();
    const rx = (clientX - b.left) / Math.max(1, b.width);
    const ry = (clientY - b.top) / Math.max(1, b.height);
    let hit: RoomKey | null = null;
    (Object.keys(RM) as RoomKey[]).forEach((rk) => {
      const rr = RM[rk].r;
      const x = rr[0] / 1000;
      const y = rr[1] / 700;
      const w = rr[2] / 1000;
      const h = rr[3] / 700;
      if (rx >= x && rx <= x + w && ry >= y && ry <= y + h) hit = rk;
    });
    return hit;
  };

  const onObjDown = (e: React.PointerEvent<HTMLDivElement>, idx: number) => {
    if (e.button > 0 || !houseRef.current) return;
    const el = e.currentTarget;
    try { el.setPointerCapture(e.pointerId); } catch {}
    const sx = e.clientX;
    const sy = e.clientY;
    let moved = false;
    let latestRoom: RoomKey | null = null;

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - sx;
      const dy = ev.clientY - sy;
      if (Math.abs(dx) + Math.abs(dy) > 5) moved = true;
      if (!moved) return;
      latestRoom = detectRoomHit(ev.clientX, ev.clientY);
      setDragState({ idx, dx, dy, hoverRoom: latestRoom });
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      setDragState(null);
      if (!moved) {
        setPickedIdx((p) => (p === idx ? null : idx));
        return;
      }
      if (latestRoom) placeInRoom(idx, latestRoom);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  const onSunDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!houseRef.current) return;
    const sunEl = e.currentTarget;
    const box = houseRef.current;
    try { sunEl.setPointerCapture(e.pointerId); } catch {}
    e.preventDefault();
    const update = (clientX: number) => {
      const b = box.getBoundingClientRect();
      const t = ((clientX - b.left) / b.width * 100 - 6) / 88;
      setSunT(Math.max(0, Math.min(1, t)));
    };
    const onMove = (ev: PointerEvent) => update(ev.clientX);
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const resetAll = () => {
    setDoneRooms({});
    setPlacedRoom({});
    setDragState(null);
    setPickedIdx(null);
    setBubble(null);
  };

  const sunLeft = 6 + 88 * sunT;
  const sunTop = 26 - 20 * (1 - Math.pow(2 * sunT - 1, 2));

  return (
    <section className="v12-s v12-auto" id="house">
      <div className="v12-wrap">
        <div className="v12-head">
          <span className="pillb mb-4">Hooks in every room</span>
          <h2>
            <span className="g">Put every worry</span>
            <br />
            in its room.
          </h2>
        </div>

        <div
          ref={houseRef}
          style={{
            background: `linear-gradient(180deg, ${sky.pal[0]}, ${sky.pal[1]} 70%)`
          }}
          className="relative mx-auto aspect-[1000/700] max-w-[1040px] select-none overflow-hidden rounded-[32px] shadow-[var(--sh)] transition-colors sm:rounded-[44px]"
        >
          {/* Ambient corner tint blend */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(40% 40% at 8% 10%,rgba(124,92,255,.12),transparent 70%),radial-gradient(40% 40% at 92% 10%,rgba(255,95,162,.10),transparent 70%)"
            }}
          />

          {/* Full V12 Illustrated SVG House */}
          <svg viewBox="0 0 1000 700" className="absolute inset-0 h-full w-full" aria-hidden>
            <defs>
              <linearGradient id="hroof" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#8B6BFF" />
                <stop offset="1" stopColor="#6B4DFF" />
              </linearGradient>
            </defs>
            <ellipse cx="500" cy="580" rx="520" ry="40" fill="#fff" opacity=".35" />
            <rect x="0" y="560" width="1000" height="140" fill="#E4F3E8" />
            <path d="M0 560h1000" stroke="#CFE8D8" strokeWidth="3" />
            <path d="M455 700L470 560h60l15 140z" fill="#F4EAD8" />
            <rect x="640" y="62" width="38" height="100" rx="4" fill="#5B3FE4" />
            <rect x="150" y="180" width="620" height="380" rx="12" fill="#fff" />
            {[
              ["bedroom", "#F5ECFF"],
              ["study", "#FFF3DD"],
              ["kitchen", "#E3F7EE"],
              ["living", "#E5F0FF"]
            ].map(([rk, col]) => {
              const r = RM[rk as RoomKey].r;
              return (
                <g key={rk}>
                  <rect x={r[0]} y={r[1]} width={r[2]} height={r[3]} rx="10" fill={col} />
                  <rect x={r[0]} y={r[1] + r[3] - 12} width={r[2]} height="12" rx="4" fill="rgba(15,23,42,.08)" />
                </g>
              );
            })}
            <path d="M110 190L460 34L810 190z" fill="url(#hroof)" />
            <path d="M110 190L460 34L810 190" fill="none" stroke="#fff" strokeWidth="4" opacity=".5" />
            <rect x="780" y="392" width="170" height="168" rx="10" fill="#EFEFF7" />
            <path d="M770 396L865 340L960 396z" fill="#8B6BFF" />
            <rect x="800" y="420" width="130" height="140" rx="6" fill="#fff" opacity=".7" />

            {/* Windows glow warm yellow when night */}
            {[
              [330, 206, 70, 56],
              [610, 206, 70, 56],
              [350, 398, 64, 54],
              [620, 398, 64, 54]
            ].map(([wx, wy, ww, wh], wi) => (
              <rect
                key={wi}
                x={wx}
                y={wy}
                width={ww}
                height={wh}
                rx="8"
                fill={sky.night ? "#FFE29A" : "#CDE9FF"}
                className="transition-colors duration-500"
              />
            ))}

            {/* Detailed Furniture Silhouettes & Rich Garage Sedan */}
            <rect x="190" y="316" width="130" height="34" rx="8" fill="#C9B8FF" />
            <rect x="194" y="302" width="38" height="18" rx="7" fill="#fff" />
            <rect x="332" y="326" width="28" height="26" rx="5" fill="#E0D4FF" />
            <path d="M337 318h18l-3-10h-12z" fill="#FDE047" />
            <rect x="520" y="326" width="170" height="10" rx="4" fill="#D9B88F" />
            <rect x="530" y="336" width="8" height="24" fill="#C79D70" />
            <rect x="672" y="336" width="8" height="24" fill="#C79D70" />
            <rect x="568" y="286" width="60" height="40" rx="6" fill="#1E293B" />
            <rect x="572" y="290" width="52" height="32" rx="3" fill="#BAE6FD" />
            <rect x="640" y="312" width="14" height="14" rx="3" fill="#F97316" />
            <rect x="176" y="496" width="270" height="56" rx="6" fill="#F4EBDD" />
            <rect x="190" y="394" width="150" height="40" rx="6" fill="#D9C7A8" />
            <ellipse cx="260" cy="494" rx="22" ry="8" fill="#9AA7B4" />
            <ellipse cx="320" cy="494" rx="22" ry="8" fill="#9AA7B4" />
            <rect x="498" y="498" width="190" height="42" rx="14" fill="#8B6BFF" />
            <rect x="498" y="476" width="190" height="28" rx="14" fill="#A58BFF" />
            <rect x="718" y="520" width="26" height="30" rx="4" fill="#C98F2A" />
            <circle cx="731" cy="506" r="22" fill="#6FBF8E" />
            {/* Realistic Layered Garage Sedan */}
            <ellipse cx="865" cy="552" rx="58" ry="6" fill="rgba(15,23,42,0.14)" />
            <path d="M806 530 L820 500 C826 492 840 490 854 490 H886 C900 490 912 496 920 508 L928 530 C932 536 930 544 922 545 H808 C802 544 802 536 806 530 Z" fill="#3B82F6" />
            <path d="M826 522 L836 502 H888 L904 522 Z" fill="#E0F2FE" />
            <rect x="860" y="502" width="4" height="20" fill="#3B82F6" />
            <rect x="916" y="528" width="10" height="6" rx="2" fill="#FDE047" />
            <rect x="804" y="528" width="8" height="6" rx="2" fill="#FB7185" />
            <rect x="822" y="544" width="84" height="3" rx="1.5" fill="#1D4ED8" />
            <circle cx="834" cy="544" r="13" fill="#0F172A" />
            <circle cx="834" cy="544" r="6" fill="#E2E8F0" />
            <circle cx="896" cy="544" r="13" fill="#0F172A" />
            <circle cx="896" cy="544" r="6" fill="#E2E8F0" />
            <g fill="#fff" stroke="#E2DAC8" strokeWidth="2">
              <rect x="24" y="500" width="14" height="60" rx="3" />
              <rect x="52" y="500" width="14" height="60" rx="3" />
              <rect x="80" y="500" width="14" height="60" rx="3" />
              <rect x="108" y="500" width="14" height="60" rx="3" />
            </g>
            <rect x="20" y="516" width="106" height="8" fill="#fff" stroke="#E2DAC8" strokeWidth="2" />
            <rect x="100" y="440" width="26" height="22" rx="4" fill="#E07A52" />
            <rect x="108" y="462" width="10" height="40" fill="#C98F2A" />
          </svg>

          {/* Top Progress + Reset */}
          <div className="absolute left-3 top-3 z-[7] flex flex-wrap items-center gap-2 sm:left-4 sm:top-4">
            <span className="rounded-full bg-white px-3.5 py-1.5 text-[11px] font-extrabold text-slate-900 shadow-sm sm:text-xs">
              Rooms organised {count} / 6
            </span>
            <button
              type="button"
              onClick={resetAll}
              className="rounded-full bg-[var(--v)] px-3.5 py-1.5 text-[11px] font-bold text-white shadow-sm sm:text-xs"
            >
              Reset
            </button>
          </div>

          {/* Time pill + Draggable Sun */}
          <div className="absolute left-1/2 top-3 z-[7] -translate-x-1/2 rounded-full bg-white px-3.5 py-1 text-xs font-extrabold text-slate-900 shadow-sm max-sm:bottom-2.5 max-sm:top-auto">
            {sky.label}
          </div>
          <div
            role="slider"
            tabIndex={0}
            aria-label="Time of day"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(sunT * 100)}
            onPointerDown={onSunDown}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") setSunT((v) => Math.min(1, v + 0.05));
              if (e.key === "ArrowLeft") setSunT((v) => Math.max(0, v - 0.05));
            }}
            style={{
              left: `${sunLeft}%`,
              top: `${sunTop}%`,
              touchAction: "none",
              background: sky.night
                ? "radial-gradient(circle at 35% 35%, #fff, #C9C9F5)"
                : "radial-gradient(circle at 35% 35%, #FFE79A, #FFB43A)",
              boxShadow: sky.night
                ? "0 0 0 8px rgba(160,160,255,.2), 0 0 40px rgba(160,160,255,.6)"
                : "0 0 0 8px rgba(255,200,80,.25), 0 0 40px rgba(255,180,58,.7)"
            }}
            className="absolute z-[6] -ml-[22px] -mt-[22px] h-[44px] w-[44px] cursor-grab rounded-full active:cursor-grabbing sm:-ml-[27px] sm:-mt-[27px] sm:h-[54px] sm:w-[54px]"
          />

          {/* Interactive Room Hotspots */}
          {(Object.keys(RM) as RoomKey[]).map((rk) => {
            const room = RM[rk];
            const r = room.r;
            const isLit = bubble?.room === rk;
            const isDropTarget = dragState?.hoverRoom === rk;
            const isDone = !!doneRooms[rk];
            return (
              <button
                key={rk}
                type="button"
                aria-label={`${room.n}: ${room.t}`}
                onClick={() => {
                  if (pickedIdx !== null) {
                    placeInRoom(pickedIdx, rk);
                  } else {
                    setBubble({ room: rk, title: room.t, body: room.h, href: room.g });
                  }
                }}
                style={{
                  left: `${(r[0] / 1000) * 100}%`,
                  top: `${(r[1] / 700) * 100}%`,
                  width: `${(r[2] / 1000) * 100}%`,
                  height: `${(r[3] / 700) * 100}%`
                }}
                className={cn(
                  "absolute rounded-[14px] transition hover:bg-[#7C5CFF]/[0.08]",
                  isDropTarget && "bg-[#7C5CFF]/20 ring-2 ring-[#5B3FE4]",
                  !isDropTarget && isLit && "bg-[#FFE28C]/40 ring-2 ring-amber-500/60"
                )}
              >
                <span className="absolute left-2 top-2 rounded-full bg-white/95 px-2.5 py-0.5 text-[clamp(8px,1.2vw,12px)] font-extrabold text-slate-950 shadow-sm">
                  {room.n} {isDone ? "\u2713" : ""}
                </span>
              </button>
            );
          })}

          {/* 6 Draggable / Clickable 3D Objects along bottom garden */}
          {HOBJ.map((obj, idx) => {
            const roomKey = placedRoom[idx];
            const anchor = roomKey ? ROOM_ANCHOR[roomKey] : null;
            const leftPct = anchor ? anchor.x / 10 : obj.pos[0];
            const topPct = anchor ? anchor.y / 7 : obj.pos[1];
            const isDragging = dragState?.idx === idx;
            const dx = isDragging ? dragState.dx : 0;
            const dy = isDragging ? dragState.dy : 0;
            const isPlaced = !!roomKey;
            const isPicked = pickedIdx === idx;
            return (
              <div
                key={obj.key}
                role="button"
                tabIndex={0}
                aria-label={obj.label}
                onPointerDown={(e) => onObjDown(e, idx)}
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${isPlaced || isDragging ? 0 : idx % 2 ? 4 : -4}deg) scale(${isDragging || isPicked ? 1.12 : 1})`,
                  touchAction: "none",
                  transition: isDragging
                    ? "none"
                    : "left 0.42s cubic-bezier(0.22, 1, 0.36, 1), top 0.42s cubic-bezier(0.22, 1, 0.36, 1), transform 0.3s ease",
                  animation: shakeIdx === idx ? "v12-shk .4s" : undefined
                }}
                className={cn(
                  "absolute z-[5] w-[clamp(38px,6.4%,66px)] cursor-grab drop-shadow-[0_10px_8px_rgba(15,23,42,0.25)] active:cursor-grabbing",
                  isDragging && "z-[14] drop-shadow-[0_22px_18px_rgba(91,63,228,0.35)]",
                  isPlaced && "drop-shadow-[0_6px_6px_rgba(15,23,42,0.2)]"
                )}
              >
                <svg viewBox="-58 -64 116 108" className="pointer-events-none block h-auto w-full">
                  <ObjSvg type={obj.key} />
                </svg>
                <em
                  className={cn(
                    "pointer-events-none -mt-1 block rounded-full bg-white px-2 py-0.5 text-center text-[clamp(8px,1.05vw,11px)] font-extrabold not-italic text-slate-900 shadow-sm",
                    isPicked && "bg-[#5B3FE4] text-white"
                  )}
                >
                  {obj.label}
                </em>
              </div>
            );
          })}

          {/* Desktop Floating Speech Bubble (clamped inside stage edges) */}
          {bubble && !won ? (
            <div
              style={{
                left: `${Math.min(78, Math.max(22, (RM[bubble.room].r[0] + RM[bubble.room].r[2] / 2) / 10))}%`,
                top: `${Math.min(76, Math.max(32, (RM[bubble.room].r[1] + RM[bubble.room].r[3] * 0.22) / 7))}%`
              }}
              className="hidden sm:block absolute z-[15] max-w-[270px] -translate-x-1/2 -translate-y-full rounded-[22px] bg-white p-4 text-left text-slate-900 shadow-[0_24px_50px_-16px_rgba(15,23,42,0.5)]"
            >
              <button
                type="button"
                aria-label="Close room info"
                onClick={() => setBubble(null)}
                className="absolute right-2.5 top-2.5 grid h-6 w-6 place-items-center rounded-full text-xs font-bold text-slate-400 hover:bg-slate-100 hover:text-slate-800"
              >
                &#10005;
              </button>
              <b className="block pr-5 text-[15px]">{bubble.title}</b>
              <p className="mt-1 text-[13px] leading-snug text-slate-600">{bubble.body}</p>
              {bubble.href ? (
                <Link href={bubble.href} className="mt-1.5 inline-block text-xs font-extrabold text-[#5B3FE4]">
                  Read the guide &#8594;
                </Link>
              ) : null}
            </div>
          ) : null}

          {/* 6/6 Celebration Confetti Overlay */}
          {won ? (
            <div className="absolute inset-0 z-[9] grid place-items-center bg-white/65 p-6 text-center text-slate-950 backdrop-blur-sm">
              {Array.from({ length: 36 }).map((_, ci) => (
                <i
                  key={ci}
                  style={{
                    left: `${(ci * 2.8) % 100}%`,
                    background: ["#7C5CFF", "#FF5FA2", "#FFB43A", "#5BC8FF", "#10B981"][ci % 5],
                    animation: `v12-cf 2.2s ease-in ${(ci % 8) * 0.1}s forwards`
                  }}
                  className="pointer-events-none absolute -top-2.5 h-3.5 w-2.5 rounded-sm"
                />
              ))}
              <div>
                <h3 className="font-display text-2xl font-extrabold sm:text-4xl">
                  The whole house is organised.
                </h3>
                <p className="mt-2 text-sm text-slate-600 sm:text-base">
                  That is what LifeWise does for your family, room by room.
                </p>
                <button type="button" onClick={resetAll} className="btn-primary mt-5">
                  Play again
                </button>
              </div>
            </div>
          ) : null}
        </div>

        {/* Mobile Docked Room Feedback Card (never clips inside small house viewport) */}
        {bubble && !won ? (
          <div className="mt-3 flex items-start justify-between gap-3 rounded-[22px] border border-[var(--line)] bg-white p-4 text-left text-slate-900 shadow-sm sm:hidden">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#5B3FE4]">
                {RM[bubble.room].n}
              </span>
              <b className="mt-0.5 block text-[15px]">{bubble.title}</b>
              <p className="mt-1 text-[13px] leading-snug text-slate-600">{bubble.body}</p>
              {bubble.href ? (
                <Link href={bubble.href} className="mt-1.5 inline-block text-xs font-extrabold text-[#5B3FE4]">
                  Read the guide &#8594;
                </Link>
              ) : null}
            </div>
            <button
              type="button"
              aria-label="Close room info"
              onClick={() => setBubble(null)}
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-slate-200 text-xs font-bold text-slate-600"
            >
              &#10005;
            </button>
          </div>
        ) : null}

        <p className="mt-3.5 text-center text-[13px] text-[var(--mute)]">
          Drag each object into its room (or tap an object then tap a room), tap any room to light it up, or drag the sun to change time of day.
        </p>
      </div>
    </section>
  );
}
