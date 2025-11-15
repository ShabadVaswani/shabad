import type { FC } from "react";

type XPBarSize = "sm" | "md";

export type XPBarProps = {
  label: string;
  percent: number;
  showValueText?: boolean;
  size?: XPBarSize;
  className?: string;
};

const sizeMap: Record<XPBarSize, { height: string; label: string }> = {
  sm: { height: "h-2", label: "text-[0.6rem]" },
  md: { height: "h-3", label: "text-[0.7rem]" },
};

export const XPBar: FC<XPBarProps> = ({
  label,
  percent,
  showValueText = true,
  size = "md",
  className = "",
}) => {
  const clamped = Math.min(100, Math.max(0, percent));
  const sizeStyles = sizeMap[size];

  return (
    <div className={`space-y-2 ${className}`}>
      <div
        className={`flex items-center justify-between text-muted ${sizeStyles.label}`}
      >
        <span className="font-semibold uppercase tracking-[0.4em] text-muted/80">
          {label}
        </span>
        {showValueText && (
          <span className="font-semibold text-ink/70">{clamped}%</span>
        )}
      </div>
      <div
        className={`w-full overflow-hidden rounded-full bg-ink/5 ${sizeStyles.height}`}
      >
        <div
          className="h-full rounded-full bg-[linear-gradient(90deg,#a855f7_0%,#ec4899_50%,#0ea5e9_100%)] shadow-[0_0_20px_rgba(14,165,233,0.45)] transition-all duration-300"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
};
