import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../lib/cn";

/** Date helpers. Dates are compared by calendar day in local time. */
export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const sameDay = (a?: Date | null, b?: Date | null) => !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d: Date, n: number) => {
  const t = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const last = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
  return new Date(t.getFullYear(), t.getMonth(), Math.min(d.getDate(), last));
};
/** yyyy-mm-dd in local time, for forms. */
export const toISODate = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export interface CalendarProps {
  value?: Date | null;
  onValueChange?: (date: Date) => void;
  /** Earliest and latest days that can be picked. */
  min?: Date;
  max?: Date;
  isDateDisabled?: (date: Date) => boolean;
  /** 0 = Sunday, 1 = Monday (default). */
  weekStartsOn?: 0 | 1;
  /** BCP 47 locale for month and weekday names. */
  locale?: string;
  /** Focus the selected day (or today) when mounted, e.g. inside DatePicker. */
  autoFocus?: boolean;
  /** Selected day: flat `primary` (default) or the `liquid` gradient as an accent. */
  tone?: "primary" | "liquid";
  /** Stretch the grid to the width of its container, e.g. the DatePicker panel. */
  fullWidth?: boolean;
  className?: string;
}

/** Month grid for picking one day. Used inside DatePicker, or on its own on a page. */
export function Calendar({ value, onValueChange, min, max, isDateDisabled, weekStartsOn = 1, locale = "en-US", autoFocus, tone = "primary", fullWidth = false, className }: CalendarProps) {
  const today = startOfDay(new Date());
  const [focus, setFocus] = useState<Date>(value ? startOfDay(value) : today);
  const gridRef = useRef<HTMLTableElement>(null);
  const moved = useRef(!!autoFocus);
  const headingId = useId();
  const view = new Date(focus.getFullYear(), focus.getMonth(), 1);

  const disabled = (d: Date) =>
    (!!min && d < startOfDay(min)) || (!!max && d > startOfDay(max)) || !!isDateDisabled?.(d);

  const weekdays = useMemo(() => {
    const base = new Date(2024, 0, 7 + weekStartsOn); // 7 Jan 2024 is a Sunday
    return Array.from({ length: 7 }, (_, i) => addDays(base, i));
  }, [weekStartsOn]);

  const weeks = useMemo(() => {
    const lead = (view.getDay() - weekStartsOn + 7) % 7;
    const start = addDays(view, -lead);
    // Always 6 weeks (the most any month needs), so the calendar keeps its height
    // and the arrows don't move under the pointer. Short months fill up with next month's days.
    const count = 42;
    const days = Array.from({ length: count }, (_, i) => addDays(start, i));
    return Array.from({ length: count / 7 }, (_, w) => days.slice(w * 7, w * 7 + 7));
  }, [view.getTime(), weekStartsOn]); // eslint-disable-line react-hooks/exhaustive-deps

  // After keyboard moves, put DOM focus on the new day.
  useEffect(() => {
    if (!moved.current) return;
    // Next frame: inside a floating panel the grid is hidden until it has been placed.
    const raf = requestAnimationFrame(() => gridRef.current?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus());
    return () => cancelAnimationFrame(raf);
  }, [focus]);

  const onKeyDown = (e: KeyboardEvent) => {
    const step: Record<string, () => Date> = {
      ArrowLeft: () => addDays(focus, -1),
      ArrowRight: () => addDays(focus, 1),
      ArrowUp: () => addDays(focus, -7),
      ArrowDown: () => addDays(focus, 7),
      Home: () => addDays(focus, -((focus.getDay() - weekStartsOn + 7) % 7)),
      End: () => addDays(focus, 6 - ((focus.getDay() - weekStartsOn + 7) % 7)),
      PageUp: () => addMonths(focus, e.shiftKey ? -12 : -1),
      PageDown: () => addMonths(focus, e.shiftKey ? 12 : 1),
    };
    if (!step[e.key]) return;
    e.preventDefault();
    moved.current = true;
    setFocus(step[e.key]());
  };

  const monthLabel = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(view);
  const fullLabel = new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const navBtn =
    "grid size-11 place-items-center rounded-control text-fg transition-colors hover:bg-surface-neutral-hover md:size-9 [&_svg]:size-4";

  return (
    <div className={cn("flex flex-col gap-2", fullWidth ? "w-full" : "w-fit", className)}>
      <div className="flex items-center justify-between gap-2">
        <button type="button" aria-label="Previous month" className={navBtn} onClick={() => { moved.current = false; setFocus(addMonths(focus, -1)); }}>
          <ChevronLeft aria-hidden />
        </button>
        <p id={headingId} aria-live="polite" className="m-0 text-sm font-semibold capitalize text-fg">{monthLabel}</p>
        <button type="button" aria-label="Next month" className={navBtn} onClick={() => { moved.current = false; setFocus(addMonths(focus, 1)); }}>
          <ChevronRight aria-hidden />
        </button>
      </div>
      <table ref={gridRef} role="grid" aria-labelledby={headingId} onKeyDown={onKeyDown} className={cn("border-collapse", fullWidth && "w-full")}>
        <thead>
          <tr>
            {weekdays.map((d) => (
              <th key={d.getDay()} scope="col" abbr={new Intl.DateTimeFormat(locale, { weekday: "long" }).format(d)}
                className="h-8 p-0 text-center font-mono text-xs font-medium uppercase text-fg-subtle">
                {new Intl.DateTimeFormat(locale, { weekday: "narrow" }).format(d)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, w) => (
            <tr key={w}>
              {week.map((d) => {
                const outside = d.getMonth() !== view.getMonth();
                const selected = sameDay(d, value);
                const isToday = sameDay(d, today);
                const off = disabled(d);
                return (
                  <td key={d.getTime()} className="p-0 text-center">
                    <button
                      type="button"
                      tabIndex={sameDay(d, focus) ? 0 : -1}
                      aria-selected={selected}
                      aria-current={isToday ? "date" : undefined}
                      aria-label={fullLabel.format(d)}
                      aria-disabled={off || undefined}
                      onClick={() => { if (off) return; setFocus(d); onValueChange?.(d); }}
                      onKeyDown={(e) => { if ((e.key === "Enter" || e.key === " ") && off) e.preventDefault(); }}
                      className={cn(
                        "relative mx-auto grid size-11 place-items-center rounded-control text-sm tabular-nums transition-colors duration-[var(--zz-duration-fast)] md:size-10",
                        "focus-visible:[outline-offset:-2px]",
                        selected
                          ? tone === "liquid" ? "zz-liquid font-semibold text-fg-on-color shadow-glow-2" : "bg-surface-primary font-semibold text-fg-on-primary"
                          : off
                            ? "cursor-not-allowed text-fg-disabled line-through"
                            : cn(outside ? "text-fg-subtle" : "text-fg", "hover:bg-surface-neutral-hover"),
                        isToday && !selected && "font-semibold after:absolute after:bottom-1.5 after:size-1 after:rounded-full after:bg-surface-primary",
                      )}
                    >
                      {d.getDate()}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
