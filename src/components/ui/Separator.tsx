import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  /** Default = border/neutral/default, Strong = border/neutral/strong (busy or tinted surfaces). */
  tone?: "default" | "strong";
  /** Short centered text, e.g. "or". Horizontal only. */
  label?: ReactNode;
  /** Hidden from screen readers (default). Set false when it splits meaningful groups. */
  decorative?: boolean;
}

/** A 1px line between groups. */
export function Separator({ orientation = "horizontal", tone = "default", label, decorative = true, className, ...rest }: SeparatorProps) {
  const color = tone === "strong" ? "bg-line-strong" : "bg-line";
  const a11y = decorative ? { "aria-hidden": true } : { role: "separator", "aria-orientation": orientation };

  if (label && orientation === "horizontal") {
    return (
      <div {...a11y} className={cn("flex w-full items-center gap-(--zz-space-12) text-sm text-fg-subtle", className)} {...rest}>
        <span className={cn("h-px flex-1", color)} />
        <span className="shrink-0">{label}</span>
        <span className={cn("h-px flex-1", color)} />
      </div>
    );
  }
  return (
    <div
      {...a11y}
      className={cn("shrink-0", orientation === "horizontal" ? "h-px w-full" : "w-px self-stretch", color, className)}
      {...rest}
    />
  );
}
