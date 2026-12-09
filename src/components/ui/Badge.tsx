import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

export type BadgeVariant = "soft" | "solid" | "outline" | "liquid";
export type BadgeTone = "neutral" | "primary" | "success" | "warning" | "error" | "info";
export type BadgeSize = "sm" | "md";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  /** Meaning. Status tones should come with an icon or clear text, never color alone. */
  tone?: BadgeTone;
  size?: BadgeSize;
  /** Glowing dot before the label (live, online, offline). */
  dot?: boolean;
  icon?: ReactNode;
  /** Uppercase mono label style. */
  mono?: boolean;
}

const tones: Record<Exclude<BadgeVariant, "liquid">, Record<BadgeTone, string>> = {
  soft: {
    neutral: "bg-surface-neutral text-fg-subtle",
    primary: "bg-[color-mix(in_srgb,var(--zz-liquid-acid)_28%,transparent)] text-fg",
    success: "bg-surface-success text-fg-success",
    warning: "bg-surface-warning text-fg-warning",
    error: "bg-surface-error text-fg-error",
    info: "bg-surface-info text-fg-info",
  },
  solid: {
    neutral: "bg-surface-neutral-selected text-fg-inverse",
    primary: "bg-surface-primary text-fg-on-primary",
    success: "bg-surface-success-bold text-fg-on-status",
    warning: "bg-surface-warning-bold text-fg-on-status",
    error: "bg-surface-error-bold text-fg-on-status",
    info: "bg-surface-info-bold text-fg-on-status",
  },
  outline: {
    neutral: "border border-line-strong text-fg",
    primary: "border border-line-primary text-fg-primary",
    success: "border border-line-success text-fg-success",
    warning: "border border-line-warning text-fg-warning",
    error: "border border-line-error text-fg-error",
    info: "border border-line-info text-fg-info",
  },
};
const sizes: Record<BadgeSize, string> = {
  sm: "h-6 px-2 text-xs gap-1 [&_svg]:size-4",
  md: "h-8 px-3 text-sm gap-2 [&_svg]:size-4",
};

export function Badge({ variant = "soft", tone = "neutral", size = "sm", dot, icon, mono, className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-chip font-medium leading-none",
        sizes[size],
        variant === "liquid" ? "zz-liquid text-fg-on-color shadow-glow-2" : tones[variant][tone],
        mono && "font-mono uppercase tracking-[0.06em]",
        className,
      )}
      {...rest}
    >
      {dot && <span aria-hidden className="size-2 shrink-0 rounded-full bg-current shadow-[0_0_8px_currentColor]" />}
      {icon}
      {children}
    </span>
  );
}
