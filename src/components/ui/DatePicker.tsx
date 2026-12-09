import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { CalendarDays, CircleAlert } from "lucide-react";
import { cn } from "../../lib/cn";
import { Calendar, toISODate } from "./Calendar";
import { portalRoot, useFloating } from "./floating";
import { fieldPadX, fieldSizes, fieldVariants, type InputSize, type InputVariant } from "./Input";

export interface DatePickerProps {
  /** Same variants as Input. */
  variant?: InputVariant;
  size?: InputSize;
  label?: ReactNode;
  placeholder?: string;
  hint?: ReactNode;
  /** Error message. Red border, icon, aria-invalid. */
  error?: ReactNode;
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date) => void;
  min?: Date;
  max?: Date;
  isDateDisabled?: (date: Date) => boolean;
  /** 0 = Sunday, 1 = Monday (default). */
  weekStartsOn?: 0 | 1;
  /** BCP 47 locale for the field text and the calendar. */
  locale?: string;
  /** Selected day in the calendar: flat `primary` (default) or the `liquid` gradient as an accent. */
  tone?: "primary" | "liquid";
  /** Form field name. A hidden input carries the date as yyyy-mm-dd. */
  name?: string;
  disabled?: boolean;
  "aria-label"?: string;
  /** Class for the outer wrapper. */
  className?: string;
}

/** A field that opens a calendar to pick one day: due date, birthday, booking. */
export function DatePicker({
  variant = "outlined", size = "md", label, placeholder = "Pick a date", hint, error, value, defaultValue = null, onValueChange,
  min, max, isDateDisabled, weekStartsOn = 1, locale = "en-US", tone = "primary", name, disabled, className, ...rest
}: DatePickerProps) {
  const [inner, setInner] = useState<Date | null>(defaultValue);
  const current = value === undefined ? inner : value;
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const floating = useFloating(open, fieldRef, panelRef, { side: "bottom", align: "start", offset: 8, matchWidth: true });
  const invalid = !!error;

  const close = (focus = true) => { setOpen(false); if (focus) triggerRef.current?.focus(); };
  const pick = (d: Date) => { if (value === undefined) setInner(d); onValueChange?.(d); close(); };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !fieldRef.current?.contains(t)) close(false);
    };
    // Tabbing out of the calendar closes it too.
    const onFocus = (e: FocusEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !fieldRef.current?.contains(t)) close(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("focusin", onFocus);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("focusin", onFocus); };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const text = current ? new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" }).format(current) : null;

  return (
    <div ref={wrapRef} className={cn("relative flex flex-col gap-2", disabled && "opacity-40", className)}>
      {label && <label id={`${id}-label`} htmlFor={`${id}-trigger`} className="text-sm font-semibold text-fg">{label}</label>}
      <div
        ref={fieldRef}
        className={cn(
          "relative flex items-center text-fg transition-[border-color,box-shadow,background-color] duration-[var(--zz-duration-base)] ease-liquid",
          fieldSizes[size],
          fieldVariants[variant],
          invalid && "!border-line-error focus-within:!shadow-none focus-within:ring-line-error/20",
          disabled && "cursor-not-allowed",
        )}
      >
        <button
          ref={triggerRef}
          id={`${id}-trigger`}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? `${id}-panel` : undefined}
          aria-labelledby={label ? `${id}-label ${id}-trigger` : undefined}
          aria-label={label ? undefined : rest["aria-label"]}
          aria-invalid={invalid || undefined}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          disabled={disabled}
          onClick={() => (open ? close() : setOpen(true))}
          onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); } }}
          className={cn(
            "flex h-full min-w-0 flex-1 cursor-pointer items-center gap-2 bg-transparent text-left outline-none disabled:cursor-not-allowed",
            variant === "underlined" ? "" : fieldPadX[size],
          )}
        >
          <CalendarDays aria-hidden className="shrink-0 text-fg-subtle" />
          <span className={cn("min-w-0 flex-1 truncate", !current && "text-fg-placeholder")}>{text ?? placeholder}</span>
          {invalid && <CircleAlert aria-hidden className="shrink-0 text-fg-error" />}
        </button>
        {name && <input type="hidden" name={name} value={current ? toISODate(current) : ""} />}
      </div>

      {open && createPortal(
        <div
          ref={panelRef}
          id={`${id}-panel`}
          role="dialog"
          aria-label="Choose a date"
          onKeyDown={(e) => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); } }}
          style={floating.style}
          className={cn(
            "z-[var(--zz-z-dropdown)] min-w-fit rounded-[var(--zz-radius-lg)] border border-line bg-surface-raised p-3 shadow-glow-2",
            "[animation:zz-fade-in_var(--zz-duration-fast)_var(--zz-easing-liquid)]",
          )}
        >
          <Calendar
            value={current}
            onValueChange={pick}
            min={min}
            max={max}
            isDateDisabled={isDateDisabled}
            weekStartsOn={weekStartsOn}
            locale={locale}
            tone={tone}
            fullWidth
            autoFocus
          />
        </div>,
        portalRoot(wrapRef.current),
      )}

      {error ? (
        <p id={`${id}-error`} className="m-0 flex items-center gap-1 text-sm text-fg-error">
          <CircleAlert aria-hidden className="size-4 shrink-0" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="m-0 text-sm text-fg-subtle">{hint}</p>
      ) : null}
    </div>
  );
}
