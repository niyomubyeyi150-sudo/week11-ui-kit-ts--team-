import type { ComponentProps, ReactNode } from "react";
import clsx from "clsx";

/** The five visual styles a Button can have. */
export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
/** The three sizes a Button can have. */
export type ButtonSize = "sm" | "md" | "lg";

// `satisfies Record<ButtonVariant, string>` forces us to list EVERY variant.
// Remove one key and TypeScript reports an error.
const VARIANTS = {
  primary: "bg-brand-600 text-white hover:bg-brand-700 focus-visible:ring-brand-500",
  secondary: "bg-slate-100 text-slate-800 hover:bg-slate-200 focus-visible:ring-slate-400",
  outline: "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus-visible:ring-slate-400",
  ghost: "text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-400",
  danger: "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500",
} satisfies Record<ButtonVariant, string>;

const SIZES = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-3 text-base",
} satisfies Record<ButtonSize, string>;

export type ButtonProps = ComponentProps<"button"> & {
  /** Visual style. Use `primary` for the main action on a page. */
  variant?: ButtonVariant;
  /** Controls padding and font size. */
  size?: ButtonSize;
  /** Shows a spinner and disables the button while work is in progress. */
  loading?: boolean;
  /** Optional icon displayed before the label. */
  leftIcon?: ReactNode;
  /** Stretches the button to the width of its container. */
  fullWidth?: boolean;
};

/** Small spinning circle shown while `loading` is true. */
function Spinner() {
  return (
    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
      <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  leftIcon,
  fullWidth = false,
  className,
  disabled,
  children,
  type = "button", // prevents accidental form submits
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-60",
        VARIANTS[variant],
        SIZES[size],
        fullWidth && "w-full",
        className,
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <Spinner /> : leftIcon}
      {children}
    </button>
  );
}
