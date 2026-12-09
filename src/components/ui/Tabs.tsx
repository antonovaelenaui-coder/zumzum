import { createContext, useContext, useId, useRef, useState, type ButtonHTMLAttributes, type HTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../../lib/cn";

export type TabsVariant = "segmented" | "underline";
export type TabsSize = "sm" | "md" | "lg";
export type TabsTone = "primary" | "liquid";

interface TabsCtx { value: string; setValue: (v: string) => void; variant: TabsVariant; size: TabsSize; tone: TabsTone; baseId: string }
const Ctx = createContext<TabsCtx | null>(null);
function useTabs() {
  const c = useContext(Ctx);
  if (!c) throw new Error("Tabs parts must be used inside <Tabs>.");
  return c;
}

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Segmented: pill track with a raised selected tab. Underline: a line under the selected tab. */
  variant?: TabsVariant;
  /** Underline indicator: flat `primary` (default) or the `liquid` gradient. Segmented looks the same in both. */
  tone?: TabsTone;
  size?: TabsSize;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export function Tabs({ variant = "segmented", size = "md", tone = "primary", value, defaultValue = "", onValueChange, className, children, ...rest }: TabsProps) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const baseId = useId();
  const setValue = (v: string) => { if (value === undefined) setInner(v); onValueChange?.(v); };
  return (
    <Ctx.Provider value={{ value: current, setValue, variant, size, tone, baseId }}>
      <div className={cn("flex flex-col gap-4", className)} {...rest}>{children}</div>
    </Ctx.Provider>
  );
}

const listStyles: Record<TabsVariant, string> = {
  segmented: "inline-flex items-center gap-1 self-start rounded-control bg-surface-neutral p-1",
  underline: "flex items-center gap-2 border-b border-line",
};

export function TabsList({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const { variant } = useTabs();
  const ref = useRef<HTMLDivElement>(null);

  // Arrow keys move between tabs and select them (automatic activation).
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const tabs = Array.from(ref.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)') ?? []);
    const i = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const t = tabs[(next + tabs.length) % tabs.length];
    t.focus();
    t.click();
  };

  return (
    <div ref={ref} role="tablist" onKeyDown={onKeyDown} className={cn("max-w-full overflow-x-auto", listStyles[variant], className)} {...rest}>
      {children}
    </div>
  );
}

const itemSizes: Record<TabsSize, string> = {
  sm: "px-3 gap-2 text-sm [&_svg]:size-4",
  md: "px-4 gap-2 text-base [&_svg]:size-5",
  lg: "px-5 gap-3 text-lg [&_svg]:size-5",
};
const segHeights: Record<TabsSize, string> = { sm: "h-7", md: "h-10", lg: "h-12" };
const underHeights: Record<TabsSize, string> = { sm: "h-9", md: "h-12", lg: "h-14" };

export interface TabsTriggerProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value"> {
  value: string;
  icon?: ReactNode;
}

export function TabsTrigger({ value, icon, disabled, className, children, ...rest }: TabsTriggerProps) {
  const t = useTabs();
  const selected = t.value === value;
  return (
    <button
      type="button"
      role="tab"
      id={`${t.baseId}-tab-${value}`}
      aria-selected={selected}
      aria-controls={`${t.baseId}-panel-${value}`}
      tabIndex={selected ? 0 : -1}
      disabled={disabled}
      onClick={() => t.setValue(value)}
      className={cn(
        "group relative inline-flex shrink-0 items-center justify-center whitespace-nowrap font-medium",
        "transition-[background-color,color,box-shadow] duration-[var(--zz-duration-base)] ease-liquid",
        "disabled:cursor-not-allowed disabled:opacity-40",
        itemSizes[t.size],
        selected ? "text-fg" : "text-fg-subtle enabled:hover:text-fg",
        t.variant === "segmented"
          ? cn(
              "rounded-control focus-visible:outline-offset-2",
              segHeights[t.size],
              selected ? "bg-surface-raised shadow-glow-1" : "enabled:hover:bg-surface-neutral-hover",
            )
          : cn("-mb-px rounded-[var(--zz-radius-sm)] focus-visible:outline-offset-2", underHeights[t.size]),
        className,
      )}
      {...rest}
    >
      {icon}
      {children}
      {t.variant === "underline" && (
        <span
          aria-hidden
          className={cn(
            "absolute inset-x-0 bottom-0 h-0.5 rounded-full transition-colors",
            selected
              ? t.tone === "liquid" ? "bg-[image:var(--zz-gradient-aurora)]" : "bg-surface-primary"
              : "group-enabled:group-hover:bg-line-strong",
          )}
        />
      )}
    </button>
  );
}

export interface TabsContentProps extends HTMLAttributes<HTMLDivElement> { value: string }

export function TabsContent({ value, className, ...rest }: TabsContentProps) {
  const t = useTabs();
  if (t.value !== value) return null;
  return (
    <div
      role="tabpanel"
      id={`${t.baseId}-panel-${value}`}
      aria-labelledby={`${t.baseId}-tab-${value}`}
      tabIndex={0}
      className={cn("rounded-[var(--zz-radius-sm)] focus-visible:outline-offset-4", className)}
      {...rest}
    />
  );
}
