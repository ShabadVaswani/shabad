import type { PropsWithChildren } from "react";

type SectionAlign = "left" | "center";

export type SectionProps = PropsWithChildren<{
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: SectionAlign;
  id?: string;
  className?: string;
}>;

const alignMap: Record<SectionAlign, string> = {
  left: "items-start text-left",
  center: "items-center text-center",
};

export function Section({
  eyebrow,
  title,
  subtitle,
  align = "left",
  id,
  className = "",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`space-y-6 rounded-[var(--radius-card)] border border-border/70 bg-surface/95 p-8 shadow-sm ${className}`}
    >
      <div className={`space-y-3 ${alignMap[align]}`}>
        {eyebrow && (
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.5em] text-muted/80">
            {eyebrow}
          </p>
        )}
        <h2 className="text-2xl font-semibold text-ink">{title}</h2>
        {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
      </div>
      <div>{children}</div>
    </section>
  );
}
