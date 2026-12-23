import { cn } from "@/components/cn";

export function SectionShell({
  id,
  eyebrow,
  badge,
  title,
  subtitle,
  children,
  className,
  highlight,
  titleAs: TitleTag = "h2",
  center = false
}: {
  id?: string;
  eyebrow?: string;
  badge?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  highlight?: boolean;
  titleAs?: "h1" | "h2";
  center?: boolean;
}) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-7 sm:py-9", className)}>
      <div className="section-max">
        <div
          className={cn(
            center ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
            highlight &&
              "rounded-[2rem] border border-emerald-500/20 bg-emerald-500/5 p-6 sm:p-8 dark:border-emerald-400/25 dark:bg-emerald-500/10"
          )}
        >
          {eyebrow || badge ? (
            <div
              className={cn(
                "flex flex-wrap items-center gap-2",
                center && "justify-center"
              )}
            >
              {eyebrow ? (
                <span className="v12-pill-eyebrow">{eyebrow}</span>
              ) : null}
              {badge ? (
                <span className="rounded-full bg-[#DCF7EC] px-3 py-1 text-[11px] font-bold text-[#059669] dark:bg-emerald-500/20 dark:text-emerald-300">
                  {badge}
                </span>
              ) : null}
            </div>
          ) : null}
          <TitleTag className="mt-3 font-display text-[1.85rem] font-extrabold tracking-[-0.03em] leading-[1.12] text-slate-950 sm:text-4xl dark:text-white">
            {title}
          </TitleTag>
          {subtitle ? (
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {subtitle}
            </p>
          ) : null}
        </div>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}
