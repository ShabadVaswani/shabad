import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "subtle";
type ButtonSize = "sm" | "md" | "lg";
type IconPosition = "left" | "right";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  icon?: ReactNode;
  iconPosition?: IconPosition;
  loading?: boolean;
  href?: string;
};

const baseClasses =
  "inline-flex items-center justify-center rounded-full font-semibold uppercase transition-all duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink will-change-transform";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "transform bg-[linear-gradient(90deg,#F3F4FF_0%,#DDEBFF_100%)] !text-[#020617] hover:!text-[#020617] active:!text-[#020617] visited:!text-[#020617] border border-white/35 shadow-[0_0_12px_rgba(224,242,255,0.22)] hover:-translate-y-[1px] hover:shadow-[0_0_16px_rgba(224,242,255,0.3)] active:translate-y-0 active:scale-[0.97] dark:bg-white dark:!text-black dark:hover:!text-black dark:active:!text-black dark:visited:!text-black dark:hover:bg-gray-200 dark:border-gray-300",
  secondary:
    "transform border border-[#4B5563] bg-[#050816] !text-white hover:!text-white active:!text-white visited:!text-white shadow-[0_0_8px_rgba(15,23,42,0.7)] hover:-translate-y-[1px] hover:shadow-[0_0_12px_rgba(15,23,42,0.9)] active:translate-y-0 active:scale-[0.97] dark:border-gray-700 dark:!text-white dark:hover:!text-white dark:active:!text-white dark:visited:!text-white dark:hover:bg-white/10",
  subtle:
    "rounded-none bg-transparent px-0 py-0 text-[11px] font-medium uppercase tracking-[0.14em] text-[#9CA3AF] hover:text-[#E5E7EB] hover:underline underline-offset-4 transition-colors duration-150 dark:text-gray-400 dark:hover:text-gray-200",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "text-[10px] tracking-[0.18em] px-[14px] py-[6px] min-h-[26px] min-w-[140px] gap-2",
  md: "text-[12px] tracking-[0.14em] px-[20px] py-[9px] min-h-[32px] min-w-[190px] gap-2.5",
  lg: "text-[14px] tracking-[0.12em] px-[26px] py-[11px] min-h-[38px] min-w-[230px] gap-3",
};

function classNames(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  icon,
  iconPosition = "left",
  className,
  children,
  disabled,
  loading = false,
  href,
  type = "button",
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const iconElement = icon ? (
    <span
      aria-hidden
      className="text-base leading-none transition-colors duration-200"
    >
      {icon}
    </span>
  ) : null;

  const content = (
    <>
      {icon && iconPosition === "left" && iconElement}
      {loading && (
        <span
          aria-hidden
          className="mr-2 inline-flex h-3 w-3 animate-spin rounded-full border-2 border-current border-r-transparent"
        />
      )}
      <span>{children}</span>
      {icon && iconPosition === "right" && iconElement}
    </>
  );

  const sharedClassName = classNames(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && "w-full",
    isDisabled && "opacity-50 cursor-not-allowed",
    className,
  );

  if (href && !isDisabled) {
    return (
      <Link
        href={href}
        className={sharedClassName}
        aria-disabled={isDisabled}
        aria-busy={loading}
        tabIndex={isDisabled ? -1 : undefined}
        {...(props as Record<string, unknown>)}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      className={sharedClassName}
      type={type}
      disabled={isDisabled}
      aria-busy={loading}
      {...props}
    >
      {content}
    </button>
  );
}
