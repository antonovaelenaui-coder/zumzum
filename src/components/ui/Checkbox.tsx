import { forwardRef, useEffect, useId, useImperativeHandle, useRef, type InputHTMLAttributes, type ReactNode } from "react";
import { Check, CircleAlert, Minus } from "lucide-react";
import { cn } from "../../lib/cn";

export type ChoiceSize = "sm" | "md" | "lg";
export type ChoiceTone = "liquid" | "primary";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  size?: ChoiceSize;
  /** Flat `primary` fill when checked (default) or the `liquid` gradient as an accent. */
  tone?: ChoiceTone;
  label?: ReactNode;
  description?: ReactNode;
  /** Mixed state, e.g. "select all" when only some rows are selected. */
  indeterminate?: boolean;
  /** `true` paints the box red; a string or node also shows the message with an icon. */
  error?: ReactNode;
  onCheckedChange?: (checked: boolean) => void;
}

/** Box sizes 16 / 20 / 24, shared with Radio. */
export const choiceBox: Record<ChoiceSize, string> = { sm: "size-4", md: "size-5", lg: "size-6" };
export const choiceIcon: Record<ChoiceSize, string> = { sm: "size-3", md: "size-3.5", lg: "size-4" };
const boxRadius: Record<ChoiceSize, string> = { sm: "rounded-[var(--zz-radius-xs)]", md: "rounded-[var(--zz-radius-xs)]", lg: "rounded-[var(--zz-radius-sm)]" };
export const choiceLabel: Record<ChoiceSize, string> = { sm: "text-sm", md: "text-base", lg: "text-lg" };

/** Unchecked box, hover, focus ring and error, driven by the native input inside the label (group). */
export const choiceControl =
  // Border uses border/neutral/hover: border/neutral/strong is under the 3:1 non-text contrast minimum.
  "relative grid shrink-0 place-items-center border bg-surface-glass-strong border-line-hover " +
  "transition-[background,border-color,box-shadow] duration-[var(--zz-duration-base)] ease-liquid " +
  "group-hover:bg-surface-neutral-hover " +
  "group-has-focus-visible:[outline:var(--zz-border-width-focus)_solid_var(--zz-border-focus)] group-has-focus-visible:[outline-offset:3px] " +
  "group-has-[[aria-invalid=true]]:border-line-error";

export const choiceOn: Record<ChoiceTone, string> = {
  liquid: "border-transparent bg-[image:var(--zz-gradient-aurora)] bg-origin-border shadow-glow-2 text-fg-on-color",
  primary: "border-transparent bg-surface-primary text-fg-on-primary",
};

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { size = "md", tone = "primary", label, description, indeterminate = false, error, onCheckedChange, onChange, disabled, id, className, ...rest },
  ref,
) {
  const inner = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inner.current as HTMLInputElement);
  useEffect(() => { if (inner.current) inner.current.indeterminate = indeterminate; }, [indeterminate]);

  const autoId = useId();
  const inputId = id ?? autoId;
  const descId = description ? `${inputId}-desc` : undefined;
  const errId = error && error !== true ? `${inputId}-error` : undefined;

  return (
    <div className={cn("inline-flex flex-col gap-1", disabled && "opacity-40", className)}>
      <label htmlFor={inputId} className={cn("group inline-flex min-h-11 items-center gap-3", disabled ? "cursor-not-allowed" : "cursor-pointer")}>
        <input
          ref={inner}
          id={inputId}
          type="checkbox"
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={cn(errId, descId) || undefined}
          onChange={(e) => { onChange?.(e); onCheckedChange?.(e.target.checked); }}
          className="peer sr-only"
          {...rest}
        />
        <span
          aria-hidden
          className={cn(
            choiceControl, choiceBox[size], boxRadius[size],
            indeterminate ? choiceOn[tone] : tone === "liquid"
              ? "group-has-checked:border-transparent group-has-checked:bg-[image:var(--zz-gradient-aurora)] group-has-checked:bg-origin-border group-has-checked:shadow-glow-2 group-has-checked:text-fg-on-color"
              : "group-has-checked:border-transparent group-has-checked:bg-surface-primary group-has-checked:text-fg-on-primary",
          )}
        >
          {indeterminate ? (
            <Minus strokeWidth={3} className={choiceIcon[size]} />
          ) : (
            <Check
              strokeWidth={3}
              className={cn(choiceIcon[size], "scale-50 opacity-0 transition-[scale,opacity] duration-[var(--zz-duration-base)] ease-squish group-has-checked:scale-100 group-has-checked:opacity-100")}
            />
          )}
        </span>
        {(label || description) && (
          <span className="flex flex-col">
            {label && <span className={cn("font-medium text-fg", choiceLabel[size])}>{label}</span>}
            {description && <span id={descId} className="text-sm text-fg-subtle">{description}</span>}
          </span>
        )}
      </label>
      {errId && (
        <p id={errId} className="m-0 flex items-center gap-1 text-sm text-fg-error">
          <CircleAlert aria-hidden className="size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
});
