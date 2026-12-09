import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";
import { CircleAlert } from "lucide-react";
import { cn } from "../../lib/cn";

export type InputVariant = "outlined" | "filled" | "underlined" | "glass";
export type InputSize = "sm" | "md" | "lg";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "prefix"> {
  variant?: InputVariant;
  size?: InputSize;
  /** Visible label. Always provide one, or pass `aria-label`. */
  label?: ReactNode;
  /** Helper text under the field. */
  hint?: ReactNode;
  /** Error message. Turns the field red, adds an icon and sets aria-invalid. */
  error?: ReactNode;
  /** Icon at the start. */
  iconLeft?: ReactNode;
  /** Icon or element at the end (e.g. a clear button). */
  iconRight?: ReactNode;
  /** Text before the value, e.g. "https://" or "$". */
  prefix?: ReactNode;
  /** Text after the value, e.g. "kg" or ".com". */
  suffix?: ReactNode;
  /** Class for the outer wrapper. */
  wrapperClassName?: string;
}

export const fieldSizes: Record<InputSize, string> = {
  sm: "h-9 text-sm gap-2 [&_svg]:size-4",
  md: "h-12 text-base gap-2 [&_svg]:size-5",
  lg: "h-14 text-lg gap-3 [&_svg]:size-5",
};
export const fieldPadX: Record<InputSize, string> = { sm: "px-3", md: "px-4", lg: "px-5" };

export const fieldVariants: Record<InputVariant, string> = {
  outlined:
    "rounded-control bg-surface-glass-strong border border-line-strong hover:border-line-hover " +
    "focus-within:border-line-focus focus-within:shadow-glow-2 focus-within:ring-4 focus-within:ring-line-focus/20",
  filled:
    "rounded-control bg-surface-neutral border border-transparent hover:bg-surface-neutral-hover " +
    "focus-within:bg-surface-raised focus-within:border-line-focus focus-within:shadow-glow-2",
  underlined:
    "rounded-none bg-transparent border-b-2 border-line-strong hover:border-line-hover !px-0 " +
    "relative after:absolute after:inset-x-0 after:-bottom-[2px] after:h-[2px] after:origin-left after:scale-x-0 after:bg-[image:var(--zz-gradient-aurora)] " +
    "after:transition-transform after:duration-[var(--zz-duration-slow)] after:ease-liquid focus-within:after:scale-x-100",
  glass:
    "rounded-control zz-glass border border-line hover:border-line-strong " +
    "focus-within:border-line-focus focus-within:shadow-glow-3",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { variant = "outlined", size = "md", label, hint, error, iconLeft, iconRight, prefix, suffix, disabled, readOnly, id, className, wrapperClassName, ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const invalid = Boolean(error);

  return (
    <div className={cn("flex flex-col gap-2", disabled && "opacity-40", wrapperClassName)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-semibold text-fg">
          {label}
        </label>
      )}
      <div
        className={cn(
          "flex items-center text-fg transition-[border-color,box-shadow,background-color] duration-[var(--zz-duration-base)] ease-liquid",
          fieldSizes[size],
          fieldPadX[size],
          fieldVariants[variant],
          invalid && "!border-line-error focus-within:!shadow-none focus-within:ring-line-error/20",
          readOnly && variant !== "underlined" && "bg-surface-sunken",
          disabled && "cursor-not-allowed",
        )}
      >
        {iconLeft && <span className="flex text-fg-subtle" aria-hidden>{iconLeft}</span>}
        {prefix && <span className="text-fg-subtle whitespace-nowrap">{prefix}</span>}
        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={invalid || undefined}
          aria-describedby={cn(errorId, hintId) || undefined}
          className={cn("h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-fg-placeholder disabled:cursor-not-allowed", className)}
          {...rest}
        />
        {suffix && <span className="text-fg-subtle whitespace-nowrap">{suffix}</span>}
        {invalid && <CircleAlert aria-hidden className="text-fg-error" />}
        {iconRight && <span className="flex text-fg-subtle">{iconRight}</span>}
      </div>
      {error ? (
        <p id={errorId} className="flex items-center gap-1 text-sm text-fg-error">
          <CircleAlert aria-hidden className="size-4 shrink-0" />
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-sm text-fg-subtle">{hint}</p>
      ) : null}
    </div>
  );
});
