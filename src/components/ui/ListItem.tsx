import type { HTMLAttributes, ReactNode } from "react";
import { Check, ChevronRight } from "lucide-react";
import { cn } from "../../lib/cn";
import { Badge, type BadgeTone } from "./Badge";

export interface ListItemProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  description?: ReactNode;
  /** Right-aligned value, e.g. an amount. */
  value?: ReactNode;
  /** Leading slot: an Avatar or icon. Use `check` for a compact feature row instead. */
  leading?: ReactNode;
  /** Compact feature row with a green check (pricing lists). */
  check?: boolean;
  /** Chevron at the end, for rows that open something. */
  chevron?: boolean;
  /** Line under the row. */
  divider?: boolean;
}

/** One row of a list: leading slot, title + description, value. */
export function ListItem({ title, description, value, leading, check, chevron, divider = !check, className, ...rest }: ListItemProps) {
  return (
    <div className={cn("flex flex-col", divider && "border-b border-line", className)} {...rest}>
      <div className={cn("flex items-center", check ? "gap-2 py-1 text-sm" : "gap-3 py-3")}>
        {check ? <Check aria-hidden className="size-4 shrink-0 text-fg-success" /> : leading}
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className={cn("text-fg", check ? "text-sm" : "text-base font-medium")}>{title}</span>
          {description && <span className="text-sm text-fg-subtle">{description}</span>}
        </div>
        {value !== undefined && <span className={cn("shrink-0 font-medium tabular-nums text-fg", check ? "text-sm" : "text-base")}>{value}</span>}
        {chevron && <ChevronRight aria-hidden className="size-5 shrink-0 text-fg-subtle" />}
      </div>
    </div>
  );
}

export interface StatProps extends HTMLAttributes<HTMLDivElement> {
  label: ReactNode;
  value: ReactNode;
  /** Change, e.g. "+12%". Shown as a soft badge. */
  delta?: ReactNode;
  deltaTone?: BadgeTone;
}

/** A single number with a label and an optional change badge. */
export function Stat({ label, value, delta, deltaTone = "success", className, ...rest }: StatProps) {
  return (
    <div className={cn("flex min-w-0 flex-col items-start gap-1", className)} {...rest}>
      <span className="text-sm text-fg-subtle">{label}</span>
      <span className="text-[length:var(--zz-font-size-28)] font-semibold leading-9 text-fg">{value}</span>
      {delta && <Badge tone={deltaTone}>{delta}</Badge>}
    </div>
  );
}
