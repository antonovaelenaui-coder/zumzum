import { useRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../../lib/cn";

export type SegmentedSize = "sm" | "md" | "lg";
export type SegmentedTone = "neutral" | "primary" | "liquid";

export interface SegmentedOption {
  value: string;
  label: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
  /** Needed when the option shows only an icon. */
  "aria-label"?: string;
}

export interface SegmentedControlProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options: SegmentedOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  size?: SegmentedSize;
  /** neutral (default): raised white segment. primary: filled with the primary color. liquid: the liquid gradient, as an accent. */
  tone?: SegmentedTone;
  /** Segments share the full width. Good on mobile. */
  fullWidth?: boolean;
  /** Accessible name of the group. Required. */
  "aria-label": string;
}

const heights: Record<SegmentedSize, string> = { sm: "h-7 text-sm", md: "h-10 text-base", lg: "h-12 text-base" };
const padX: Record<SegmentedSize, string> = { sm: "px-3", md: "px-4", lg: "px-5" };

/**
 * Picks one of 2–5 options in place: view mode, period, units. Works like a radio group.
 * To switch panels of content, use Tabs.
 */
export function SegmentedControl({
  options, value, defaultValue, onValueChange, size = "md", tone = "neutral", fullWidth = false, className, ...rest
}: SegmentedControlProps) {
  const [inner, setInner] = useState(defaultValue ?? options[0]?.value);
  const current = value ?? inner;
  const ref = useRef<HTMLDivElement>(null);
  const select = (v: string) => { if (value === undefined) setInner(v); onValueChange?.(v); };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const enabled = options.filter((o) => !o.disabled);
    const i = enabled.findIndex((o) => o.value === current);
    const next = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: enabled.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const o = enabled[(next + enabled.length) % enabled.length];
    select(o.value);
    ref.current?.querySelector<HTMLButtonElement>(`[data-value="${CSS.escape(o.value)}"]`)?.focus();
  };

  return (
    <div
      ref={ref}
      role="radiogroup"
      onKeyDown={onKeyDown}
      className={cn(
        "max-w-full gap-1 overflow-x-auto rounded-control bg-surface-neutral p-1",
        fullWidth ? "flex w-full" : "inline-flex",
        className,
      )}
      {...rest}
    >
      {options.map((o) => {
        const on = o.value === current;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={o["aria-label"]}
            data-value={o.value}
            tabIndex={on ? 0 : -1}
            disabled={o.disabled}
            onClick={() => select(o.value)}
            className={cn(
              !fullWidth && "shrink-0",
              "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-control font-medium [&_svg]:size-4",
              "transition-[background-color,color,box-shadow] duration-[var(--zz-duration-base)] ease-liquid",
              "focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40",
              heights[size],
              // Full width: each segment is as wide as its label plus an equal share of the rest; tighter padding.
              fullWidth ? "min-w-0 flex-auto px-2" : padX[size],
              on
                ? tone === "primary" ? "bg-surface-primary text-fg-on-primary"
                  : tone === "liquid" ? "zz-liquid text-fg-on-color shadow-glow-2"
                  : "bg-surface-raised text-fg shadow-glow-1"
                : "text-fg-subtle enabled:hover:bg-surface-neutral-hover enabled:hover:text-fg",
            )}
          >
            {o.icon && <span aria-hidden className="flex">{o.icon}</span>}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
