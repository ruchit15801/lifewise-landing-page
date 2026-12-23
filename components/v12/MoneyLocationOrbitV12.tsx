"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/components/cn";
import { LwIcon, type LwIconName } from "@/components/v12/LwIcon";

const RINGS: {
  r: number;
  d: number;
  rev?: boolean;
  items: { name: string; icon: LwIconName; bg: string; fg: string }[];
}[] = [
  {
    r: 150,
    d: 70,
    items: [
      { name: "Medicine", icon: "pill", bg: "#EEEBFF", fg: "#5B3FE4" },
      { name: "Doctors", icon: "pulse", bg: "#FFE0E5", fg: "#B91C1C" },
      { name: "Bills", icon: "receipt", bg: "#FFEBD9", fg: "#9A3412" },
      { name: "SOS", icon: "sos", bg: "#FFE0E5", fg: "#B91C1C" }
    ]
  },
  {
    r: 230,
    d: 110,
    rev: true,
    items: [
      { name: "Insurance", icon: "shield", bg: "#DFEDFF", fg: "#1D4ED8" },
      { name: "Vehicles", icon: "car", bg: "#DCF7EC", fg: "#046C4E" },
      { name: "Home", icon: "home", bg: "#FFEBD9", fg: "#9A3412" },
      { name: "Diet", icon: "food", bg: "#DCF7EC", fg: "#046C4E" },
      { name: "Location", icon: "pin", bg: "#EEEBFF", fg: "#5B3FE4" },
      { name: "Calendar", icon: "cal", bg: "#DFEDFF", fg: "#1D4ED8" }
    ]
  },
  {
    r: 310,
    d: 150,
    items: [
      { name: "Fitness", icon: "gym", bg: "#FFE0E5", fg: "#B91C1C" },
      { name: "Study", icon: "book", bg: "#EEEBFF", fg: "#5B3FE4" },
      { name: "Money", icon: "wallet", bg: "#DCF7EC", fg: "#046C4E" },
      { name: "Stock", icon: "med", bg: "#FFEBD9", fg: "#9A3412" },
      { name: "Alerts", icon: "bell", bg: "#DFEDFF", fg: "#1D4ED8" },
      { name: "Family", icon: "users", bg: "#EEEBFF", fg: "#5B3FE4" },
      { name: "Routine", icon: "spark", bg: "#FFEBD9", fg: "#9A3412" },
      { name: "Privacy", icon: "lock", bg: "#DCF7EC", fg: "#046C4E" }
    ]
  }
];

function OrbitMiniSvg({ icon }: { icon: LwIconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      {icon === "pill" && (<><rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-45 12 12)" /><path d="M9.6 9.6l4.8 4.8" /></>)}
      {icon === "pulse" && <path d="M3 12h4l2-5 4 10 2-5h6" />}
      {icon === "receipt" && <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />}
      {icon === "sos" && (<><path d="M12 8v5M12 16.5v.01" /><path d="M10.3 3.9L2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" /></>)}
      {icon === "shield" && <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />}
      {icon === "car" && <path d="M4 14l2-6h12l2 6v4H4zM4 14h16M7 18v2M17 18v2" />}
      {icon === "home" && <path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6" />}
      {icon === "food" && <path d="M7 3v7M5 3v5a2 2 0 0 0 4 0V3M7 10v11M17 3c-2 2-2 6 0 8v10" />}
      {icon === "pin" && (<><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>)}
      {icon === "cal" && (<><rect x="4" y="5" width="16" height="15" rx="3" /><path d="M4 10h16M9 3v4M15 3v4" /></>)}
      {icon === "gym" && <path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12" />}
      {icon === "book" && <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 5v16" />}
      {icon === "wallet" && (<><rect x="3" y="6" width="18" height="14" rx="3" /><path d="M3 10h18M16 15h2" /></>)}
      {icon === "med" && (<><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M12 8v8M8 12h8" /></>)}
      {icon === "bell" && <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0" />}
      {icon === "users" && (<><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6" /></>)}
      {icon === "spark" && <path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />}
      {icon === "lock" && (<><rect x="5" y="11" width="14" height="9" rx="3" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>)}
    </svg>
  );
}

export function MoneyLocationOrbitV12() {
  const [safeTab, setSafeTab] = useState("Home");
  const [placeAlerts, setPlaceAlerts] = useState({ bp: true, milk: true });

  return (
    <>
      {/* 6. FAMILY MONEY (Angled Phone + Floating Chips) */}
      <section className="v12-s v12-auto v12-panel" style={{ background: "linear-gradient(160deg,var(--peach),#fff 75%)" }} id="money">
        <div className="v12-wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="pillb mb-4">Family money</span>
            <h2 className="text-[32px] font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-[54px]">
              <span className="g">See where</span>
              <br />
              the money goes.
            </h2>
            <p className="v12-sub">
              &ldquo;We spend, but nobody knows on what, and the small charges add up.&rdquo; LifeWise tracks the whole family&apos;s spending and Autopilot EMIs in one place.
            </p>
            <div className="mt-7 grid max-w-[460px] gap-3">
              <div className="flex items-center gap-3.5 rounded-[20px] border border-[var(--line)] bg-[var(--card)] px-4 py-3.5 text-[15px] font-semibold">
                <LwIcon name="wallet" tone="v" />
                <span>Settled and pending, per member</span>
              </div>
              <div className="flex items-center gap-3.5 rounded-[20px] border border-[var(--line)] bg-[var(--card)] px-4 py-3.5 text-[15px] font-semibold">
                <LwIcon name="trend" tone="a" />
                <span>Leak alerts on forgotten recurring spend</span>
              </div>
              <div className="flex items-center gap-3.5 rounded-[20px] border border-[var(--line)] bg-[var(--card)] px-4 py-3.5 text-[15px] font-semibold">
                <LwIcon name="lock" tone="g" />
                <span>Safety Net Funds for shared emergencies</span>
              </div>
            </div>
            <div className="mt-5">
              <Link href="/autopilot" className="btn-primary">
                Try Safe to Spend &amp; Loan Killer &#8594;
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center py-4">
            <Image
              src="/v12/angled-money.webp"
              alt="LifeWise Family Money on iPhone"
              width={420}
              height={620}
              className="h-auto w-[min(290px,72vw)] drop-shadow-[0_40px_40px_rgba(15,23,42,0.28)]"
            />
            <div className="v12-chip right-0 top-[42%] hidden sm:flex">
              <LwIcon name="trend" tone="a" size="sm" />
              <div>
                Leak found
                <small>Save up to ₹3,600 a year</small>
              </div>
            </div>
            <div className="v12-chip bottom-[24%] left-0 hidden sm:flex">
              <LwIcon name="lock" tone="g" size="sm" />
              <div>
                Safety Net Fund
                <small>Shared, with approved withdrawals</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7a. LOCATION: LIVE MAP (Angled Phone) */}
      <section className="v12-s v12-auto" id="location">
        <div className="v12-wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 flex justify-center py-4 lg:order-1">
            <Image
              src="/v12/angled-map.webp"
              alt="LifeWise live map on iPhone"
              width={420}
              height={620}
              className="h-auto w-[min(290px,72vw)] drop-shadow-[0_40px_40px_rgba(15,23,42,0.28)]"
            />
            <div className="v12-chip left-0 top-[20%] hidden sm:flex">
              <LwIcon name="check" tone="g" size="sm" />
              <div>
                Anjali reached Dr. Shah&apos;s clinic
                <small>Safe place alert</small>
              </div>
            </div>
            <div className="v12-chip bottom-[18%] right-0 hidden sm:flex">
              <LwIcon name="users" tone="v" size="sm" />
              <div>
                Sharing with Rajesh
                <small>For 1 hour</small>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="pillb mb-4">Family location</span>
            <h2 className="text-[32px] font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-[54px]">
              <span className="g">Know where</span>
              <br />
              everyone is.
            </h2>
            <p className="v12-sub">
              &ldquo;She went alone and isn&apos;t picking up.&rdquo; Share live location with the people you choose, for as long as you choose.
            </p>
            <div className="mt-7 grid max-w-[460px] gap-3">
              <div className="flex items-center gap-3.5 rounded-[20px] border border-[var(--line)] bg-[var(--card)] px-4 py-3.5 text-[15px] font-semibold">
                <LwIcon name="users" tone="v" />
                <span>Pick who can see, or nobody</span>
              </div>
              <div className="flex items-center gap-3.5 rounded-[20px] border border-[var(--line)] bg-[var(--card)] px-4 py-3.5 text-[15px] font-semibold">
                <LwIcon name="bell" tone="g" />
                <span>Always, until tonight, 1 hour or 4 hours</span>
              </div>
              <div className="flex items-center gap-3.5 rounded-[20px] border border-[var(--line)] bg-[var(--card)] px-4 py-3.5 text-[15px] font-semibold">
                <LwIcon name="pin" tone="a" />
                <span>See each person&apos;s route as it happens</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7b. SAFE PLACES (Built Interactive Screen Inside Real iPhone Frame) */}
      <section className="v12-s v12-auto v12-panel" style={{ background: "linear-gradient(160deg,var(--mint),#fff 75%)" }}>
        <div className="v12-wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="pillb mb-4">Safe places</span>
            <h2 className="text-[32px] font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-[54px]">
              <span className="g">Reminders that fire</span>
              <br />
              where it matters.
            </h2>
            <p className="v12-sub">
              Pin the places your family goes. Then attach a reminder to the place, and it appears when someone arrives or leaves.
            </p>
            <div className="mt-7 grid max-w-[460px] gap-3">
              <div className="flex items-center gap-3.5 rounded-[20px] border border-[var(--line)] bg-[var(--card)] px-4 py-3.5 text-[15px] font-semibold">
                <LwIcon name="flag" tone="g" />
                <span>Pin Home, Work or any place that matters</span>
              </div>
              <div className="flex items-center gap-3.5 rounded-[20px] border border-[var(--line)] bg-[var(--card)] px-4 py-3.5 text-[15px] font-semibold">
                <LwIcon name="bell" tone="v" />
                <span>Alerts on arrival and on departure</span>
              </div>
              <div className="flex items-center gap-3.5 rounded-[20px] border border-[var(--line)] bg-[var(--card)] px-4 py-3.5 text-[15px] font-semibold">
                <LwIcon name="check" tone="a" />
                <span>Reminders tied to a place, not just a time</span>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center py-4">
            <div className="v12-ph" style={{ "--w": "300px" } as React.CSSProperties}>
              <div className="scr flex flex-col bg-[#F6F7FB] p-4 pt-9 text-[12px] text-slate-900">
                <div className="text-lg font-extrabold tracking-tight">Safe places</div>
                <div className="text-[11px] text-slate-600">Pick a type, then tap the map.</div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {["Home", "Work", "Clinic", "Gym"].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setSafeTab(p)}
                      className={cn(
                        "rounded-full border px-2.5 py-1 text-[11px] font-bold transition",
                        safeTab === p
                          ? "border-[#5B3FE4] bg-[#5B3FE4] text-white"
                          : "border-slate-200 bg-white text-slate-600"
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <div className="my-2.5 overflow-hidden rounded-2xl shadow-sm">
                  <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" className="h-[118px] w-full">
                    <rect width="400" height="160" fill="#E9F1EC" />
                    <ellipse cx="60" cy="130" rx="70" ry="38" fill="#D2EBDD" />
                    <path d="M0 18C80 38 160 0 260 28S380 18 400 38V0H0z" fill="#CFE6F7" />
                    <g stroke="#fff" strokeLinecap="round" fill="none">
                      <path d="M-10 104L410 56" strokeWidth="13" />
                      <path d="M150 -10L200 175" strokeWidth="11" />
                    </g>
                    <circle cx="200" cy="84" r="40" fill="rgba(16,185,129,0.2)" stroke="#10B981" strokeWidth="2" strokeDasharray="5 5" />
                    <circle cx="200" cy="84" r="10" fill="#5B3FE4" stroke="#fff" strokeWidth="3" />
                  </svg>
                </div>
                <div className="mb-1.5 flex items-center justify-between text-xs font-extrabold">
                  <span>Reminders ({safeTab})</span>
                  <span className="rounded-full bg-[#EEEBFF] px-2 py-0.5 text-[10px] text-[#5B3FE4]">
                    2 active
                  </span>
                </div>
                <div className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() => setPlaceAlerts((s) => ({ ...s, bp: !s.bp }))}
                    className="flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-left text-[11px] font-bold"
                  >
                    <LwIcon name="pill" tone="v" size="xs" />
                    <div className="min-w-0 flex-1">
                      Take BP tablet
                      <small className="block truncate text-[10px] font-normal text-slate-600">
                        When Anjali reaches {safeTab}
                      </small>
                    </div>
                    <span className={cn("h-5 w-9 rounded-full p-0.5 transition", placeAlerts.bp ? "bg-[#5B3FE4]" : "bg-slate-300")}>
                      <span className={cn("block h-4 w-4 rounded-full bg-white transition", placeAlerts.bp && "translate-x-4")} />
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlaceAlerts((s) => ({ ...s, milk: !s.milk }))}
                    className="flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-left text-[11px] font-bold"
                  >
                    <LwIcon name="bell" tone="a" size="xs" />
                    <div className="min-w-0 flex-1">
                      Buy milk
                      <small className="block truncate text-[10px] font-normal text-slate-600">
                        When Rajesh leaves Work
                      </small>
                    </div>
                    <span className={cn("h-5 w-9 rounded-full p-0.5 transition", placeAlerts.milk ? "bg-[#5B3FE4]" : "bg-slate-300")}>
                      <span className={cn("block h-4 w-4 rounded-full bg-white transition", placeAlerts.milk && "translate-x-4")} />
                    </span>
                  </button>
                </div>
              </div>
              <Image
                src="/v12/iphone-frame.webp"
                alt="Safe places reminder screen on iPhone"
                width={420}
                height={850}
                className="frm h-full w-full object-contain"
              />
            </div>

            <div className="v12-chip left-0 top-[20%] hidden sm:flex">
              <LwIcon name="pill" tone="v" size="sm" />
              <div>
                Take BP tablet
                <small>Anjali is home</small>
              </div>
            </div>
            <div className="v12-chip bottom-[18%] right-0 hidden sm:flex">
              <LwIcon name="bell" tone="a" size="sm" />
              <div>
                Buy milk
                <small>Rajesh left Work</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7c. DAY STORY + EMERGENCY SOS DUAL BUILT IPHONES */}
      <section className="v12-s v12-auto" id="security">
        <div className="v12-wrap">
          <div className="v12-head">
            <span className="pillb mb-4">Day story and SOS</span>
            <h2>
              <span className="g">See their day.</span>
              <br />
              Help when it counts.
            </h2>
          </div>

          <div className="grid grid-cols-1 justify-items-center gap-12 md:grid-cols-2">
            {/* Phone 1: Day Story */}
            <div className="flex max-w-[380px] flex-col items-center text-center">
              <div className="v12-ph" style={{ "--w": "285px" } as React.CSSProperties}>
                <div className="scr flex flex-col bg-[#F6F7FB] p-4 pt-9 text-left text-[12px] text-slate-900">
                  <div className="text-lg font-extrabold tracking-tight">Day story</div>
                  <div className="text-[11px] text-slate-600">Rajesh Mehta · Today</div>
                  <div className="my-2.5 grid grid-cols-3 gap-1.5 text-center">
                    {[
                      ["38 km", "Distance"],
                      ["4", "Stops"],
                      ["9 h", "Away"]
                    ].map(([val, lbl]) => (
                      <div key={lbl} className="rounded-xl border border-slate-200 bg-white p-2">
                        <b className="block text-sm font-extrabold">{val}</b>
                        <small className="text-[10px] text-slate-600">{lbl}</small>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-white p-3">
                    {[
                      ["Left Home", "8:40 AM", "Started", "v", false],
                      ["Reached Work", "9:20 AM · 14 km", "Safe place", "g", true],
                      ["Lunch stop", "1:15 PM · 40 min", "", "", false],
                      ["Reached Home", "6:55 PM", "Safe place", "g", true]
                    ].map(([title, sub, tag, tone, greenDot]) => (
                      <div key={title as string} className="flex items-center gap-2.5">
                        <i
                          className={cn(
                            "h-4 w-4 shrink-0 rounded-full border-[3px] bg-white",
                            greenDot ? "border-[#10B981]" : "border-[#5B3FE4]"
                          )}
                        />
                        <div className="min-w-0 flex-1">
                          <b className="block text-[11px] font-bold">{title}</b>
                          <small className="block text-[10px] text-slate-600">{sub}</small>
                        </div>
                        {tag ? (
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-[9.5px] font-bold",
                              tone === "g" ? "bg-[#DCF7EC] text-[#065F46]" : "bg-[#EEEBFF] text-[#5B3FE4]"
                            )}
                          >
                            {tag}
                          </span>
                        ) : null}
                      </div>
                    ))}
                  </div>
                  <div className="mt-auto grid h-10 place-items-center rounded-full bg-slate-900 text-xs font-bold text-white">
                    Share today&apos;s route
                  </div>
                </div>
                <Image
                  src="/v12/iphone-frame.webp"
                  alt="Rajesh Day Story route screen"
                  width={420}
                  height={850}
                  className="frm h-full w-full object-contain"
                />
              </div>
              <h3 className="mt-7 text-2xl font-extrabold tracking-tight">
                Rajesh&apos;s day, as a story
              </h3>
              <p className="mt-1.5 text-[15px] text-[var(--mute)]">
                Every stop in order, so you never need to ask.
              </p>
            </div>

            {/* Phone 2: Emergency SOS Ripple */}
            <div className="flex max-w-[380px] flex-col items-center text-center md:mt-16">
              <div className="v12-ph" style={{ "--w": "285px" } as React.CSSProperties}>
                <div className="scr flex flex-col bg-[#F6F7FB] p-4 pt-9 text-left text-[12px] text-slate-900">
                  <div className="text-lg font-extrabold tracking-tight">Emergency</div>
                  <div className="text-[11px] text-slate-600">Help is one tap away.</div>
                  <div className="relative my-2 grid h-[130px] place-items-center">
                    <span className="v12-sos-rr" />
                    <span className="v12-sos-rr" style={{ animationDelay: "0.9s" }} />
                    <span className="v12-sos-rr" style={{ animationDelay: "1.8s" }} />
                    <div className="relative z-10 grid h-[76px] w-[76px] place-items-center rounded-full bg-[#DC2626] text-lg font-extrabold text-white shadow-[0_18px_36px_-10px_rgba(220,38,38,0.65)]">
                      SOS
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-bold">
                      <LwIcon name="pin" tone="r" size="xs" />
                      <div>Live location shared<small className="block text-[10px] font-normal text-slate-600">Sent to every caregiver</small></div>
                    </div>
                    <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-bold">
                      <LwIcon name="bell" tone="v" size="xs" />
                      <div>Caregivers alerted<small className="block text-[10px] font-normal text-slate-600">All at once, not one by one</small></div>
                    </div>
                    <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-bold">
                      <LwIcon name="pulse" tone="g" size="xs" />
                      <div>Medical card ready<small className="block text-[10px] font-normal text-slate-600">Allergies and medicines at hand</small></div>
                    </div>
                  </div>
                  <div className="mt-auto grid h-10 place-items-center rounded-full bg-[#047857] text-xs font-bold text-white">
                    I&apos;m safe
                  </div>
                </div>
                <Image
                  src="/v12/iphone-frame.webp"
                  alt="LifeWise Emergency SOS screen"
                  width={420}
                  height={850}
                  className="frm h-full w-full object-contain"
                />
              </div>
              <h3 className="mt-7 text-2xl font-extrabold tracking-tight">
                Help, the moment it&apos;s needed
              </h3>
              <p className="mt-1.5 text-[15px] text-[var(--mute)]">
                If someone presses SOS or a crash is detected, your family knows at once.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. ROTATING 3-RING 20-MODULE ORBIT */}
      <section className="v12-s v12-auto v12-panel bg-[var(--vsoft)]" id="modules">
        <div className="v12-wrap">
          <div className="v12-head mb-6">
            <span className="pillb mb-4">Built around each person</span>
            <h2>
              <span className="g">Papa needs medicines.</span>
              <br />
              A student needs study.
            </h2>
            <p className="v12-sub">Every person gets only the modules that fit their life.</p>
          </div>

          <div className="v12-orb-w">
            <div className="v12-orb">
              <span className="v12-orb-rgl h-[300px] w-[300px]" />
              <span className="v12-orb-rgl h-[460px] w-[460px]" />
              <span className="v12-orb-rgl h-[620px] w-[620px]" />
              <div className="v12-orb-core">
                <b className="font-display text-[54px] leading-none tracking-[-0.05em]">20</b>
                <span className="text-[13px] font-semibold opacity-90">modules per person</span>
              </div>

              {RINGS.map((ring, gi) => (
                <div
                  key={ring.r}
                  className="v12-rg"
                  style={{
                    animationDuration: `${ring.d}s`,
                    animationDirection: ring.rev ? "reverse" : "normal"
                  }}
                >
                  {ring.items.map((item, idx) => {
                    const deg = (360 / ring.items.length) * idx + gi * 20;
                    return (
                      <div
                        key={item.name}
                        className="v12-orb-node"
                        style={{
                          transform: `rotate(${deg}deg) translateX(${ring.r}px) rotate(${-deg}deg)`
                        }}
                      >
                        <div
                          style={{
                            color: item.fg,
                            animationDuration: `${ring.d}s`,
                            animationDirection: ring.rev ? "normal" : "reverse"
                          }}
                        >
                          <span
                            style={{ background: item.bg }}
                            className="grid h-8 w-8 place-items-center rounded-xl"
                          >
                            <OrbitMiniSvg icon={item.icon} />
                          </span>
                          <span>{item.name}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
