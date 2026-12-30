"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/components/cn";
import { LwIcon, renderLwPaths, type LwIconName } from "@/components/v12/LwIcon";

const RINGS: {
  r: number;
  d: number;
  rev?: boolean;
  items: { name: string; icon: LwIconName; bg: string; fg: string }[];
}[] = [
  {
    r: 148,
    d: 75,
    items: [
      { name: "Medicine", icon: "pill", bg: "#EEEBFF", fg: "#5B3FE4" },
      { name: "Med Stock", icon: "med", bg: "#FFEBD9", fg: "#9A3412" },
      { name: "Doctors", icon: "cal", bg: "#FFE0E5", fg: "#B91C1C" },
      { name: "Health", icon: "pulse", bg: "#DCF7EC", fg: "#046C4E" },
      { name: "Nearby Care", icon: "care", bg: "#DFEDFF", fg: "#1D4ED8" },
      { name: "SOS Hub", icon: "sos", bg: "#FFE0E5", fg: "#B91C1C" }
    ]
  },
  {
    r: 246,
    d: 115,
    rev: true,
    items: [
      { name: "Diet", icon: "food", bg: "#FFEBD9", fg: "#9A3412" },
      { name: "Fitness", icon: "gym", bg: "#DFEDFF", fg: "#1D4ED8" },
      { name: "Wellness", icon: "heart", bg: "#FFE0E5", fg: "#B91C1C" },
      { name: "Bills", icon: "receipt", bg: "#FFEBD9", fg: "#9A3412" },
      { name: "Plans", icon: "trend", bg: "#EEEBFF", fg: "#5B3FE4" },
      { name: "Money", icon: "wallet", bg: "#DCF7EC", fg: "#046C4E" },
      { name: "Insurance", icon: "shield", bg: "#DFEDFF", fg: "#1D4ED8" },
      { name: "Keys", icon: "key", bg: "#FFEBD9", fg: "#9A3412" }
    ]
  },
  {
    r: 344,
    d: 155,
    items: [
      { name: "Routine", icon: "clock", bg: "#DFEDFF", fg: "#1D4ED8" },
      { name: "Tasks", icon: "check", bg: "#DCF7EC", fg: "#046C4E" },
      { name: "Check-in", icon: "bell", bg: "#FFEBD9", fg: "#9A3412" },
      { name: "Work", icon: "brief", bg: "#EEEBFF", fg: "#5B3FE4" },
      { name: "Trips", icon: "globe", bg: "#DCF7EC", fg: "#046C4E" },
      { name: "Study", icon: "book", bg: "#EEEBFF", fg: "#5B3FE4" },
      { name: "Custom", icon: "spark", bg: "#FFE0E5", fg: "#B91C1C" },
      { name: "Vehicles", icon: "car", bg: "#FFEBD9", fg: "#9A3412" },
      { name: "Home", icon: "home", bg: "#DFEDFF", fg: "#1D4ED8" },
      { name: "Location", icon: "pin", bg: "#EEEBFF", fg: "#5B3FE4" }
    ]
  }
];

function OrbitMiniSvg({ icon }: { icon: LwIconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      {renderLwPaths(icon)}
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

      {/* 8. ROTATING 3-RING 24-MODULE ORBIT */}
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
              <span className="v12-orb-rgl h-[296px] w-[296px]" />
              <span className="v12-orb-rgl h-[492px] w-[492px]" />
              <span className="v12-orb-rgl h-[688px] w-[688px]" />
              <div className="v12-orb-core">
                <b className="font-display text-[54px] leading-none tracking-[-0.05em]">24</b>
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
                            className="grid h-7 w-7 place-items-center rounded-[10px]"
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
