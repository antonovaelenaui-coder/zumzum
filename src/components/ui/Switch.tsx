import { useId, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";

export type SwitchSize = "sm" | "md" | "lg";
export type SwitchTone = "liquid" | "primary";

export interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  /** Controlled state. */
  checked?: boolean;
  /** Initial state when uncontrolled. */
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  size?: SwitchSize;
  /** Flat `primary` track (default) or the `liquid` gradient as an accent. */
  tone?: SwitchTone;
  label?: ReactNode;
  description?: ReactNode;
}

const track: Record<SwitchSize, string> = { sm: "h-6 w-10", md: "h-8 w-14", lg: "h-10 w-[72px]" };
const thumb: Record<SwitchSize, string> = { sm: "size-4", md: "size-6", lg: "size-8" };
const shift: Record<SwitchSize, string> = { sm: "translate-x-4", md: "translate-x-6", lg: "translate-x-8" };

export function Switch({
  checked, defaultChecked = false, onCheckedChange, size = "md", tone = "primary", label, description, disabled, className, onClick, ...rest
}: SwitchProps) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  const descId = useId();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-describedby={description ? descId : undefined}
      disabled={disabled}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (checked === undefined) setInner(!on);
        onCheckedChange?.(!on);
      }}
      className={cn("group inline-flex min-h-11 items-center gap-3 text-left focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40", className)}
      {...rest}
    >
      <span
        className={cn(
          "relative shrink-0 rounded-full border p-[3px] transition-[background,box-shadow,border-color] duration-[var(--zz-duration-base)] ease-liquid",
          // Focus ring on the track, same as the global :focus-visible outline
          "group-focus-visible:[outline:var(--zz-border-width-focus)_solid_var(--zz-border-focus)] group-focus-visible:[outline-offset:3px]",
          track[size],
          on
            ? tone === "liquid"
              ? "border-transparent bg-[image:var(--zz-gradient-aurora)] bg-origin-border bg-no-repeat shadow-glow-3"
              : "border-transparent bg-surface-primary group-enabled:group-hover:bg-surface-primary-hover"
            : "border-line-strong bg-surface-neutral-pressed group-enabled:group-hover:border-line-hover",
        )}
      >
        <span
          className={cn(
            "block rounded-full transition-[translate,scale] duration-[var(--zz-duration-slow)] ease-squish origin-center group-enabled:group-hover:scale-110 group-enabled:group-active:scale-x-125",
            thumb[size],
            on ? cn(shift[size], tone === "liquid" ? "bg-white" : "bg-fg-on-primary") : "bg-fg",
          )}
        />
      </span>
      {(label || description) && (
        <span className="flex flex-col">
          {label && <span className="text-base font-medium text-fg">{label}</span>}
          {description && <span id={descId} className="text-sm text-fg-subtle">{description}</span>}
        </span>
      )}
    </button>
  );
}
