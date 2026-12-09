import { useId, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";

export type ProgressSize = "sm" | "md" | "lg";
export type ProgressTone = "primary" | "liquid" | "success" | "warning" | "error";

export interface ProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Current value, from 0 to `max`. */
  value: number;
  max?: number;
  size?: ProgressSize;
  /** Flat `primary` (default), the `liquid` gradient as an accent, or a status color. */
  tone?: ProgressTone;
  /** Visible label above the bar. Without it, pass `aria-label`. */
  label?: ReactNode;
  /** Shows the percentage next to the label. Pass a node to show your own text, e.g. "3 of 5 steps". */
  showValue?: boolean | ReactNode;
  /** Helper text under the bar. */
  hint?: ReactNode;
}

const heights: Record<ProgressSize, string> = { sm: "h-1", md: "h-2", lg: "h-3" };
const fills: Record<ProgressTone, string> = {
  primary: "bg-surface-primary",
  liquid: "zz-liquid shadow-glow-2",
  success: "bg-surface-success-bold",
  warning: "bg-surface-warning-bold",
  error: "bg-surface-error-bold",
};

/**
 * Shows how much of a known amount is done: upload, onboarding steps, storage used.
 * Always determinate: ZumZum has no endless spinners outside Button.
 */
export function Progress({ value, max = 100, size = "md", tone = "primary", label, showValue, hint, className, ...rest }: ProgressProps) {
  const id = useId();
  const pct = Math.round((Math.min(Math.max(value, 0), max) / max) * 100);
  const valueText = showValue === true ? `${pct}%` : showValue || null;
  return (
    <div className={cn("flex w-full flex-col gap-2", className)}>
      {(label || valueText) && (
        <div className="flex items-baseline justify-between gap-3 text-sm">
          {label && <span id={`${id}-label`} className="font-medium text-fg">{label}</span>}
          {valueText && <span className="ml-auto font-mono tabular-nums text-fg-subtle">{valueText}</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={Math.min(Math.max(value, 0), max)}
        aria-valuetext={typeof valueText === "string" ? valueText : `${pct}%`}
        aria-labelledby={label ? `${id}-label` : undefined}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className={cn("w-full overflow-hidden rounded-full bg-surface-neutral-pressed", heights[size])}
        {...rest}
      >
        <div
          className={cn("h-full rounded-full transition-[width] duration-[var(--zz-duration-slow)] ease-liquid", fills[tone])}
          style={{ width: `${pct}%` }}
        />
      </div>
      {hint && <p id={`${id}-hint`} className="m-0 text-sm text-fg-subtle">{hint}</p>}
    </div>
  );
}
