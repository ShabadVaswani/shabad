import type { HTMLAttributes, ReactNode } from "react";

type TagVariant = "solid" | "outline" | "soft";
type TagSize = "sm" | "md";

export type TagProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: TagVariant;
  size?: TagSize;
  icon?: ReactNode;
};

function classNames(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const variantClasses: Record<TagVariant, string> = {
  solid: "bg-ink text-surface",
  outline: "border border-white/30 text-[#E0E0E0]",
  soft: "bg-black/5 text-ink/80",
};

const sizeClasses: Record<TagSize, string> = {
  sm: "text-[0.6rem] px-2.5 py-1",
  md: "text-[0.7rem] px-3 py-1.5",
};

export function Tag({
  variant = "soft",
  size = "sm",
  icon,
  className,
  children,
  ...props
}: TagProps) {
  return (
    <span
      className={classNames(
        "inline-flex items-center gap-1 rounded-full font-medium uppercase tracking-[0.4em]",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {icon && <span aria-hidden>{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
