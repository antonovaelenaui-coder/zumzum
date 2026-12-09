import { forwardRef, useId, useState, type CSSProperties, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";

export type SliderTone = "primary" | "liquid";

export interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue" | "size"> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Visible label. Without it, pass `aria-label`. */
  label?: ReactNode;
  hint?: ReactNode;
  /** Shows the current value next to the label. A function formats it, e.g. (v) => `${v}%`. */
  showValue?: boolean | ((value: number) => ReactNode);
  /** Filled part of the track: flat `primary` (default) or the `liquid` gradient. */
  tone?: SliderTone;
  /** Class for the outer wrapper. */
  wrapperClassName?: string;
}

/** Picks a number in a range by dragging: volume, price limit, radius. Built on the native range input. */
export const Slider = forwardRef<HTMLInputElement, SliderProps>(function Slider(
  { value, defaultValue, onValueChange, onChange, min = 0, max = 100, step = 1, label, hint, showValue, tone = "primary", disabled, id, wrapperClassName, className, ...rest },
  ref,
) {
  const lo = Number(min), hi = Number(max);
  const [inner, setInner] = useState(defaultValue ?? lo);
  const current = value ?? inner;
  const pct = hi > lo ? ((current - lo) / (hi - lo)) * 100 : 0;
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const shown = showValue ? (typeof showValue === "function" ? showValue(current) : current) : null;

  return (
    <div className={cn("flex w-full flex-col gap-2", disabled && "opacity-40", wrapperClassName)}>
      {(label || shown !== null) && (
        <div className="flex items-baseline justify-between gap-3 text-sm">
          {label && <label htmlFor={inputId} className="font-medium text-fg">{label}</label>}
          {shown !== null && <output htmlFor={inputId} className="ml-auto font-mono tabular-nums text-fg-subtle">{shown}</output>}
        </div>
      )}
      <input
        ref={ref}
        id={inputId}
        type="range"
        min={min}
        max={max}
        step={step}
        value={current}
        disabled={disabled}
        aria-describedby={hintId}
        onChange={(e) => {
          onChange?.(e);
          const v = Number(e.target.value);
          if (value === undefined) setInner(v);
          onValueChange?.(v);
        }}
        style={{ "--zz-slider-pct": `${pct}%` } as CSSProperties}
        className={cn("zz-slider", tone === "liquid" && "zz-slider-liquid", disabled && "cursor-not-allowed", className)}
        {...rest}
      />
      {hint && <p id={hintId} className="m-0 text-sm text-fg-subtle">{hint}</p>}
    </div>
  );
});
