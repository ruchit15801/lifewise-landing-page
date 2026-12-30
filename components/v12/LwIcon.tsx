import { cn } from "@/components/cn";

export type LwIconName =
  | "pill"
  | "med"
  | "receipt"
  | "shield"
  | "pulse"
  | "home"
  | "wallet"
  | "cal"
  | "trend"
  | "spark"
  | "car"
  | "book"
  | "sos"
  | "heart"
  | "users"
  | "pin"
  | "bell"
  | "lock"
  | "gym"
  | "food"
  | "check"
  | "clock"
  | "globe"
  | "mic"
  | "bolt"
  | "scan"
  | "cam"
  | "face"
  | "flag"
  | "brief"
  | "care"
  | "key";

export type LwIconTone = "v" | "g" | "a" | "b" | "r";

const TONE_CLASSES: Record<LwIconTone, string> = {
  v: "bg-[#EEEBFF] text-[#5B3FE4] dark:bg-[#5B3FE4]/25 dark:text-[#C4B5FD]",
  g: "bg-[#DCF7EC] text-[#065F46] dark:bg-[#10B981]/25 dark:text-[#6EE7B7]",
  a: "bg-[#FFEBD9] text-[#9A3412] dark:bg-[#F59E0B]/25 dark:text-[#FCD34D]",
  b: "bg-[#DFEDFF] text-[#1D4ED8] dark:bg-[#3B82F6]/25 dark:text-[#93C5FD]",
  r: "bg-[#FFE0E5] text-[#B91C1C] dark:bg-[#F43F5E]/25 dark:text-[#FDA4AF]"
};

export function renderLwPaths(name: LwIconName) {
  switch (name) {
    case "pill":
      return (
        <>
          <rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-45 12 12)" />
          <path d="M9.6 9.6l4.8 4.8" />
        </>
      );
    case "bolt":
      return <path d="M13 2L4 14h7l-1 8 9-12h-7z" />;
    case "bell":
      return (
        <>
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0" />
        </>
      );
    case "users":
      return (
        <>
          <circle cx="9" cy="8" r="3" />
          <path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6" />
          <circle cx="17" cy="9" r="2.5" />
          <path d="M17 14c2.5 0 4 2 4 5" />
        </>
      );
    case "check":
      return <path d="M5 12l4.5 4.5L19 7" />;
    case "pin":
      return (
        <>
          <path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      );
    case "wallet":
      return (
        <>
          <rect x="3" y="6" width="18" height="14" rx="3" />
          <path d="M3 10h18M16 15h2" />
        </>
      );
    case "lock":
      return (
        <>
          <rect x="5" y="11" width="14" height="9" rx="3" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </>
      );
    case "trend":
      return <path d="M4 17l5-5 4 4 7-8M15 8h5v5" />;
    case "mic":
      return (
        <>
          <rect x="9" y="3" width="6" height="11" rx="3" />
          <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
        </>
      );
    case "scan":
      return (
        <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16" />
      );
    case "spark":
      return <path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />;
    case "pulse":
      return <path d="M3 12h4l2-5 4 10 2-5h6" />;
    case "receipt":
      return <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />;
    case "shield":
      return <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />;
    case "car":
      return <path d="M4 14l2-6h12l2 6v4H4zM4 14h16M7 18v2M17 18v2" />;
    case "home":
      return <path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6" />;
    case "food":
      return <path d="M7 3v7M5 3v5a2 2 0 0 0 4 0V3M7 10v11M17 3c-2 2-2 6 0 8v10" />;
    case "gym":
      return <path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12" />;
    case "book":
      return <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 5v16" />;
    case "sos":
      return (
        <>
          <path d="M12 8v5M12 16.5v.01" />
          <path d="M10.3 3.9L2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
        </>
      );
    case "cal":
      return (
        <>
          <rect x="4" y="5" width="16" height="15" rx="3" />
          <path d="M4 10h16M9 3v4M15 3v4" />
        </>
      );
    case "cam":
      return (
        <>
          <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
          <circle cx="12" cy="13" r="3.5" />
        </>
      );
    case "face":
      return (
        <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M9 10v1M15 10v1M9 15c1.5 1.5 4.5 1.5 6 0" />
      );
    case "flag":
      return <path d="M5 21V4M5 4h12l-2 4 2 4H5" />;
    case "brief":
      return (
        <>
          <rect x="3" y="7" width="18" height="13" rx="3" />
          <path d="M9 7V5h6v2M3 13h18" />
        </>
      );
    case "med":
      return (
        <>
          <rect x="4" y="4" width="16" height="16" rx="4" />
          <path d="M12 8v8M8 12h8" />
        </>
      );
    case "heart":
      return (
        <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />
      );
    case "clock":
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </>
      );
    case "globe":
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <ellipse cx="12" cy="12" rx="4" ry="9" />
          <path d="M3 12h18" />
        </>
      );
    case "care":
      return (
        <>
          <path d="M5 3v5a5 5 0 0 0 10 0V3M10 13v3a4 4 0 0 0 8 0v-3" />
          <circle cx="18" cy="10" r="2.2" />
        </>
      );
    case "key":
      return (
        <>
          <circle cx="7.5" cy="15.5" r="4.5" />
          <path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3" />
        </>
      );
  }
}

export function LwIcon({
  name,
  tone = "v",
  size = "md",
  className
}: {
  name: LwIconName;
  tone?: LwIconTone;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeClass =
    size === "xs"
      ? "h-8 w-8 rounded-[10px]"
      : size === "sm"
        ? "h-9 w-9 rounded-[12px]"
        : size === "lg"
          ? "h-11 w-11 rounded-[14px]"
          : "h-9 w-9 rounded-[12px]";
  const svgClass = size === "lg" ? "h-[21px] w-[21px]" : "h-[19px] w-[19px]";

  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center",
        sizeClass,
        TONE_CLASSES[tone],
        className
      )}
      aria-hidden
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={svgClass}
      >
        {renderLwPaths(name)}
      </svg>
    </span>
  );
}
