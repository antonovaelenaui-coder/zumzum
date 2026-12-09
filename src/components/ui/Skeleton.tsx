import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  /** Text = 16px line, Circle = 40px avatar, Rect = 160px block. Override sizes with w-* / h-* / size-*. */
  shape?: "text" | "circle" | "rect";
}

// Default sizes apply only when className sets none (cn() does not merge conflicting classes).
const defaults = {
  text: { w: "w-full", h: "h-4", r: "rounded-full" },
  circle: { w: "", h: "size-10", r: "rounded-full" },
  rect: { w: "w-full", h: "h-40", r: "rounded-[var(--zz-radius-md)]" },
};

/** Gray placeholder in the shape of content that is still loading. Hidden from screen readers. */
export function Skeleton({ shape = "text", className = "", ...rest }: SkeletonProps) {
  const d = defaults[shape];
  const hasW = /(^|\s)(w|size)-/.test(className);
  const hasH = /(^|\s)(h|size)-/.test(className);
  return (
    <span
      aria-hidden
      className={cn("block shrink-0 animate-pulse bg-surface-neutral", d.r, !hasW && d.w, !hasH && d.h, className)}
      {...rest}
    />
  );
}
