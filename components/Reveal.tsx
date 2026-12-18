"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/components/cn";

/** Lightweight reveal  no Framer Motion (keeps TBT / hydration clean). */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
  /** Start visible immediately (hero / above-the-fold). */
  eager = false
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  blur?: boolean;
  className?: string;
  eager?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(eager);

  useEffect(() => {
    if (eager) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "100px 0px 100px 0px", threshold: 0.01 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [eager]);

  if (eager) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-300 ease-out",
        visible ? "opacity-100" : "opacity-0",
        className
      )}
      style={{
        transitionDelay: visible ? `${Math.round(Math.min(delay, 0.08) * 1000)}ms` : "0ms",
        transform: visible ? "translate3d(0, 0, 0)" : `translate3d(0, ${y}px, 0)`
      }}
    >
      {children}
    </div>
  );
}
