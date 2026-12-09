import { forwardRef, type ButtonHTMLAttributes, type PointerEvent, type ReactNode } from "react";
import { LoaderCircle } from "lucide-react";
import { cn } from "../../lib/cn";

export type ButtonVariant = "solid" | "soft" | "outline" | "ghost" | "link" | "liquid";
export type ButtonTone = "default" | "danger";
export type ButtonSize = "sm" | "md" | "lg" | "xl";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. `liquid` is the signature flowing gradient. */
  variant?: ButtonVariant;
  /** `danger` for destructive actions. Ignored by `liquid`. */
  tone?: ButtonTone;
  size?: ButtonSize;
  /** Icon before the label. */
  iconLeft?: ReactNode;
  /** Icon after the label. */
  iconRight?: ReactNode;
  /** Square button with only an icon. Requires `aria-label`. */
  iconOnly?: boolean;
  /** Shows a spinner and blocks clicks. */
  loading?: boolean;
  /** Stretches to the container width. */
  fullWidth?: boolean;
}

// Sizes are variants, not tokens: fixed heights 36 / 44 / 56 / 64, with padding, font and icon
// sizes taken from Brand tokens. Colors come straight from Mapped tokens (Tailwind bridge).
const base =
  "zz-shine inline-flex items-center justify-center gap-(--zz-space-8) font-semibold whitespace-nowrap select-none rounded-control border " +
  "transition-[scale,translate,box-shadow,background-color,border-color,color] duration-[var(--zz-duration-base)] ease-liquid " +
  "active:scale-[0.96] disabled:pointer-events-none disabled:not-aria-busy:opacity-(--zz-opacity-disabled)";

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 text-(length:--zz-font-size-14) [&_svg]:size-(--zz-size-icon-sm)",
  md: "h-11 text-(length:--zz-font-size-16) [&_svg]:size-(--zz-size-icon-md)",
  lg: "h-14 text-(length:--zz-font-size-18) [&_svg]:size-(--zz-size-icon-md)",
  xl: "h-16 text-(length:--zz-font-size-20) [&_svg]:size-(--zz-size-icon-lg)",
};
const padX: Record<ButtonSize, string> = { sm: "px-(--zz-space-12)", md: "px-(--zz-space-20)", lg: "px-(--zz-space-28)", xl: "px-(--zz-space-32)" };
const iconOnlyW: Record<ButtonSize, string> = { sm: "w-9", md: "w-11", lg: "w-14", xl: "w-16" };

const variants: Record<ButtonVariant, Record<ButtonTone, string>> = {
  solid: {
    default: "border-transparent bg-surface-primary text-fg-on-primary hover:bg-surface-primary-hover hover:shadow-glow-action active:bg-surface-primary-pressed",
    danger: "border-transparent bg-surface-error-bold text-fg-on-status hover:bg-surface-error-bold-hover hover:shadow-glow-2 active:bg-surface-error-bold-pressed [--zz-shine-color:rgba(255,255,255,0.35)]",
  },
  soft: {
    default: "border-transparent bg-surface-neutral text-fg hover:bg-surface-neutral-hover active:bg-surface-neutral-pressed [--zz-shine-color:color-mix(in_srgb,var(--zz-liquid-ion)_30%,transparent)]",
    danger: "border-transparent bg-surface-error text-fg-error hover:bg-surface-error-hover active:bg-surface-error-pressed [--zz-shine-color:color-mix(in_srgb,var(--zz-liquid-magma)_25%,transparent)]",
  },
  outline: {
    default: "bg-surface-glass-strong border-line-strong text-fg backdrop-blur-md hover:border-line-hover hover:bg-surface-secondary-hover active:bg-surface-secondary-pressed [--zz-shine-color:color-mix(in_srgb,var(--zz-liquid-ion)_30%,transparent)]",
    danger: "border-line-error text-fg-error hover:bg-surface-error active:bg-surface-error-hover [--zz-shine-color:color-mix(in_srgb,var(--zz-liquid-magma)_25%,transparent)]",
  },
  ghost: {
    default: "border-transparent text-fg hover:bg-surface-neutral-hover active:bg-surface-neutral-pressed [--zz-shine-color:transparent]",
    danger: "border-transparent text-fg-error hover:bg-surface-error active:bg-surface-error-hover [--zz-shine-color:transparent]",
  },
  link: {
    default: "border-transparent text-fg-info underline-offset-4 hover:underline active:scale-100 [--zz-shine-color:transparent]",
    danger: "border-transparent text-fg-error underline-offset-4 hover:underline active:scale-100 [--zz-shine-color:transparent]",
  },
  liquid: {
    default: "border-transparent zz-liquid text-fg-on-color hover:shadow-glow-3 [--zz-shine-color:rgba(255,255,255,0.75)]",
    danger: "border-transparent zz-liquid text-fg-on-color hover:shadow-glow-3 [--zz-shine-color:rgba(255,255,255,0.75)]",
  },
};

function trackShine(e: PointerEvent<HTMLButtonElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "solid", tone = "default", size = "md", iconLeft, iconRight, iconOnly, loading, fullWidth, disabled, className, children, onPointerMove, type = "button", ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      onPointerMove={(e) => { trackShine(e); onPointerMove?.(e); }}
      className={cn(base, sizes[size], iconOnly ? iconOnlyW[size] : variant === "link" ? "px-(--zz-space-12)" : padX[size], variants[variant][tone], fullWidth && "w-full", className)}
      {...rest}
    >
      {loading ? <LoaderCircle aria-hidden className="animate-spin" /> : iconLeft}
      {!iconOnly && children}
      {iconOnly && !loading && !iconLeft && children}
      {!loading && iconRight}
    </button>
  );
});
