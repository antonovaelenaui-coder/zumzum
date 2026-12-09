import { createContext, forwardRef, useContext, useId, useState, type HTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";
import { CircleAlert } from "lucide-react";
import { cn } from "../../lib/cn";
import { choiceBox, choiceControl, choiceLabel, type ChoiceSize, type ChoiceTone } from "./Checkbox";

interface GroupCtx {
  name: string;
  value?: string;
  setValue: (v: string) => void;
  size: ChoiceSize;
  tone: ChoiceTone;
  disabled?: boolean;
  invalid: boolean;
}
const RadioGroupContext = createContext<GroupCtx | null>(null);

export interface RadioGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Controlled value. */
  value?: string;
  /** Initial value when uncontrolled. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Shared `name` for the native radios. Generated if omitted. */
  name?: string;
  /** Visible group label. Or pass `aria-label`. */
  label?: ReactNode;
  hint?: ReactNode;
  /** Error message: red rings plus the message with an icon. */
  error?: ReactNode;
  orientation?: "vertical" | "horizontal";
  size?: ChoiceSize;
  tone?: ChoiceTone;
  disabled?: boolean;
}

export function RadioGroup({
  value, defaultValue, onValueChange, name, label, hint, error, orientation = "vertical", size = "md", tone = "primary", disabled, className, children, ...rest
}: RadioGroupProps) {
  const [inner, setInner] = useState(defaultValue);
  const autoId = useId();
  const labelId = label ? `${autoId}-label` : undefined;
  const msgId = error || hint ? `${autoId}-msg` : undefined;
  const ctx: GroupCtx = {
    name: name ?? autoId,
    value: value ?? inner,
    setValue: (v) => { if (value === undefined) setInner(v); onValueChange?.(v); },
    size, tone, disabled, invalid: Boolean(error),
  };

  return (
    <div
      role="radiogroup"
      aria-labelledby={labelId}
      aria-describedby={msgId}
      aria-invalid={error ? true : undefined}
      aria-disabled={disabled || undefined}
      className={cn("flex flex-col gap-2", disabled && "opacity-40", className)}
      {...rest}
    >
      {label && <span id={labelId} className="text-sm font-semibold text-fg">{label}</span>}
      <div className={cn("flex", orientation === "vertical" ? "flex-col" : "flex-row flex-wrap gap-x-6")}>
        <RadioGroupContext.Provider value={ctx}>{children}</RadioGroupContext.Provider>
      </div>
      {error ? (
        <p id={msgId} className="m-0 flex items-center gap-1 text-sm text-fg-error">
          <CircleAlert aria-hidden className="size-4 shrink-0" />
          {error}
        </p>
      ) : hint ? (
        <p id={msgId} className="m-0 text-sm text-fg-subtle">{hint}</p>
      ) : null}
    </div>
  );
}

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type" | "value"> {
  value: string;
  label?: ReactNode;
  description?: ReactNode;
  /** Used only outside a RadioGroup. */
  size?: ChoiceSize;
  tone?: ChoiceTone;
}

const dot: Record<ChoiceSize, string> = { sm: "size-1.5", md: "size-2", lg: "size-2.5" };
const ringOn: Record<ChoiceTone, string> = {
  liquid: "group-has-checked:border-transparent group-has-checked:bg-[image:var(--zz-gradient-aurora)] group-has-checked:bg-origin-border group-has-checked:shadow-glow-2",
  primary: "group-has-checked:border-transparent group-has-checked:bg-surface-primary",
};
const dotOn: Record<ChoiceTone, string> = { liquid: "bg-fg-on-color", primary: "bg-fg-on-primary" };

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { value, label, description, size: sizeProp, tone: toneProp, disabled: disabledProp, name, checked, id, className, onChange, ...rest },
  ref,
) {
  const g = useContext(RadioGroupContext);
  const size = g?.size ?? sizeProp ?? "md";
  const tone = g?.tone ?? toneProp ?? "primary";
  const disabled = g?.disabled || disabledProp;
  const autoId = useId();
  const inputId = id ?? autoId;
  const descId = description ? `${inputId}-desc` : undefined;

  return (
    <label
      htmlFor={inputId}
      className={cn("group inline-flex min-h-11 items-center gap-3", disabled ? "cursor-not-allowed" : "cursor-pointer", !g && disabled && "opacity-40", className)}
    >
      <input
        ref={ref}
        id={inputId}
        type="radio"
        value={value}
        name={g?.name ?? name}
        checked={g ? g.value === value : checked}
        disabled={disabled}
        aria-invalid={g?.invalid || undefined}
        aria-describedby={descId}
        onChange={(e) => { onChange?.(e); if (e.target.checked) g?.setValue(value); }}
        className="peer sr-only"
        {...rest}
      />
      <span aria-hidden className={cn(choiceControl, choiceBox[size], "rounded-full", ringOn[tone])}>
        <span className={cn("rounded-full scale-0 transition-[scale] duration-[var(--zz-duration-base)] ease-squish group-has-checked:scale-100", dot[size], dotOn[tone])} />
      </span>
      {(label || description) && (
        <span className="flex flex-col">
          {label && <span className={cn("font-medium text-fg", choiceLabel[size])}>{label}</span>}
          {description && <span id={descId} className="text-sm text-fg-subtle">{description}</span>}
        </span>
      )}
    </label>
  );
});
