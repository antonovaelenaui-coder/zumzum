import { forwardRef, useId, useState, type ReactNode, type TextareaHTMLAttributes } from "react";
import { CircleAlert } from "lucide-react";
import { cn } from "../../lib/cn";
import type { InputVariant } from "./Input";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Same four styles as Input. */
  variant?: InputVariant;
  label?: ReactNode;
  hint?: ReactNode;
  /** Error message. Red border, icon, aria-invalid. */
  error?: ReactNode;
  /** Show "used/maxLength" under the field. Needs maxLength. */
  counter?: boolean;
  wrapperClassName?: string;
}

/* Like Input, but with a fixed 16px radius: a tall pill would look broken. */
const variants: Record<InputVariant, string> = {
  outlined:
    "rounded-[var(--zz-radius-md)] bg-surface-glass-strong border border-line-strong hover:border-line-hover " +
    "focus-within:border-line-focus focus-within:shadow-glow-2 focus-within:ring-4 focus-within:ring-line-focus/20",
  filled:
    "rounded-[var(--zz-radius-md)] bg-surface-neutral border border-transparent hover:bg-surface-neutral-hover " +
    "focus-within:bg-surface-raised focus-within:border-line-focus focus-within:shadow-glow-2",
  underlined:
    "rounded-none bg-transparent border-b-2 border-line-strong hover:border-line-hover !px-0 " +
    "relative after:absolute after:inset-x-0 after:-bottom-[2px] after:h-[2px] after:origin-left after:scale-x-0 after:bg-[image:var(--zz-gradient-aurora)] " +
    "after:transition-transform after:duration-[var(--zz-duration-slow)] after:ease-liquid focus-within:after:scale-x-100",
  glass:
    "rounded-[var(--zz-radius-md)] zz-glass border border-line hover:border-line-strong " +
    "focus-within:border-line-focus focus-within:shadow-glow-3",
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { variant = "outlined", label, hint, error, counter, maxLength, disabled, readOnly, id, rows = 4, className, wrapperClassName, value, defaultValue, onChange, ...rest },
  ref,
) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const counterId = counter ? `${fieldId}-counter` : undefined;
  const invalid = Boolean(error);
  const [innerLen, setInnerLen] = useState(String(defaultValue ?? "").length);
  const length = value !== undefined ? String(value).length : innerLen;

  return (
    <div className={cn("flex flex-col gap-2", disabled && "opacity-40", wrapperClassName)}>
      {label && <label htmlFor={fieldId} className="text-sm font-semibold text-fg">{label}</label>}
      <div
        className={cn(
          "flex items-start gap-2 px-4 py-3 text-base text-fg transition-[border-color,box-shadow,background-color] duration-[var(--zz-duration-base)] ease-liquid [&_svg]:size-5",
          variants[variant],
          invalid && "!border-line-error focus-within:!shadow-none focus-within:ring-line-error/20",
          readOnly && variant !== "underlined" && "bg-surface-sunken",
          disabled && "cursor-not-allowed",
        )}
      >
        <textarea
          ref={ref}
          id={fieldId}
          rows={rows}
          maxLength={maxLength}
          disabled={disabled}
          readOnly={readOnly}
          value={value}
          defaultValue={defaultValue}
          onChange={(e) => { setInnerLen(e.target.value.length); onChange?.(e); }}
          aria-invalid={invalid || undefined}
          aria-describedby={cn(errorId, hintId, counterId) || undefined}
          className={cn(
            "min-h-24 min-w-0 flex-1 resize-y bg-transparent leading-6 outline-none placeholder:text-fg-placeholder disabled:cursor-not-allowed",
            className,
          )}
          {...rest}
        />
        {invalid && <CircleAlert aria-hidden className="mt-0.5 shrink-0 text-fg-error" />}
      </div>
      {(error || hint || counter) && (
        <div className="flex items-start gap-1 text-sm">
          {error ? (
            <p id={errorId} className="m-0 flex flex-1 items-center gap-1 text-fg-error">
              <CircleAlert aria-hidden className="size-4 shrink-0" />
              {error}
            </p>
          ) : (
            <p id={hintId} className="m-0 flex-1 text-fg-subtle">{hint}</p>
          )}
          {counter && maxLength !== undefined && (
            <span id={counterId} className="shrink-0 tabular-nums text-fg-subtle">{length}/{maxLength}</span>
          )}
        </div>
      )}
    </div>
  );
});
