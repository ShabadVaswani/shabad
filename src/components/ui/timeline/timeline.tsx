import type { FC } from "react";

export type TimelineItem = {
  year: string;
  month?: string;
  title: string;
  description: string;
  location?: string;
  type?: string;
};

export type TimelineProps = {
  items: TimelineItem[];
  className?: string;
};

export const Timeline: FC<TimelineProps> = ({ items, className = "" }) => {
  return (
    <div className={`relative ${className}`}>
      <span className="absolute left-3 top-0 h-full w-px bg-gradient-to-b from-white/40 via-white/20 to-transparent" />
      <ul className="space-y-8 pl-8">
        {items.map((item) => (
          <li key={`${item.year}-${item.month ?? "mm"}-${item.title}`} className="relative">
            <span className="absolute left-[-25px] top-2 h-3 w-3 rounded-full bg-gradient-to-br from-[#c084fc] via-[#ec4899] to-[#38bdf8] shadow-[0_0_15px_rgba(56,189,248,0.5)]" />
            <div className="space-y-2 rounded-2xl border border-white/10 bg-[#0c0e14]/80 p-4">
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.35em] text-muted/80">
                <span>
                  {item.month ? `${item.month} ${item.year}` : item.year}
                </span>
                {item.type && <span className="text-white/60">{item.type}</span>}
                {item.location && (
                  <span className="text-muted/60">@ {item.location}</span>
                )}
              </div>
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="text-sm text-white/70">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
