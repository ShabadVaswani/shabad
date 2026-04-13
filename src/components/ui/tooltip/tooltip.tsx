import type { PropsWithChildren } from "react";

export type TooltipProps = PropsWithChildren<{
  text: string;
  className?: string;
}>;

export function Tooltip({ text, className = "", children }: TooltipProps) {
  return (
    <span className={`group/tip relative inline-flex ${className}`}>
      {children}
      <span
        className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/10 bg-[#1a1c24] px-3 py-1.5 text-xs font-medium text-white/90 opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-opacity duration-150 group-hover/tip:opacity-100"
        role="tooltip"
      >
        {text}
        {/* Arrow */}
        <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-[#1a1c24]" />
      </span>
    </span>
  );
}
