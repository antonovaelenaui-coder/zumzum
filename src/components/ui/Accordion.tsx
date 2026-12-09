import { createContext, useContext, useId, useRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../../lib/cn";

export type AccordionVariant = "flush" | "separated";

interface AccordionCtx { open: string[]; toggle: (v: string) => void; variant: AccordionVariant }
const Ctx = createContext<AccordionCtx | null>(null);
const ItemCtx = createContext<{ value: string; id: string; disabled?: boolean } | null>(null);
function useAccordion() {
  const c = useContext(Ctx);
  if (!c) throw new Error("Accordion parts must be used inside <Accordion>.");
  return c;
}

export interface AccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** single: opening one closes the others. multiple: any number open. */
  type?: "single" | "multiple";
  /** flush: lines between items, for FAQ and settings. separated: each item is a card. */
  variant?: AccordionVariant;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
}

/** Sections that open and close in place: FAQ, settings groups, filters. */
export function Accordion({ type = "single", variant = "flush", value, defaultValue = [], onValueChange, className, children, ...rest }: AccordionProps) {
  const [inner, setInner] = useState(defaultValue);
  const open = value ?? inner;
  const ref = useRef<HTMLDivElement>(null);
  const toggle = (v: string) => {
    const isOpen = open.includes(v);
    const next = type === "single" ? (isOpen ? [] : [v]) : isOpen ? open.filter((x) => x !== v) : [...open, v];
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };

  // Arrow keys, Home and End move between headers.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const triggers = Array.from(ref.current?.querySelectorAll<HTMLButtonElement>("[data-accordion-trigger]:not(:disabled)") ?? []);
    const i = triggers.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    const next = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: triggers.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    triggers[(next + triggers.length) % triggers.length].focus();
  };

  return (
    <Ctx.Provider value={{ open, toggle, variant }}>
      <div
        ref={ref}
        onKeyDown={onKeyDown}
        className={cn("flex w-full flex-col", variant === "separated" ? "gap-2" : "border-y border-line", className)}
        {...rest}
      >
        {children}
      </div>
    </Ctx.Provider>
  );
}

export interface AccordionItemProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  disabled?: boolean;
}

export function AccordionItem({ value, disabled, className, ...rest }: AccordionItemProps) {
  const { variant, open } = useAccordion();
  const id = useId();
  return (
    <ItemCtx.Provider value={{ value, id, disabled }}>
      <div
        data-state={open.includes(value) ? "open" : "closed"}
        className={cn(
          variant === "separated"
            ? "rounded-card border border-line bg-surface-raised transition-shadow data-[state=open]:shadow-glow-1"
            : "border-b border-line last:border-b-0",
          className,
        )}
        {...rest}
      />
    </ItemCtx.Provider>
  );
}

export interface AccordionTriggerProps extends HTMLAttributes<HTMLButtonElement> {
  /** Heading level of the wrapper, to keep the page outline in order. */
  level?: 2 | 3 | 4 | 5 | 6;
  icon?: ReactNode;
}

export function AccordionTrigger({ level = 3, icon, className, children, ...rest }: AccordionTriggerProps) {
  const { open, toggle, variant } = useAccordion();
  const item = useContext(ItemCtx)!;
  const isOpen = open.includes(item.value);
  const H = `h${level}` as const;
  return (
    <H className="m-0 text-base font-medium">
      <button
        type="button"
        data-accordion-trigger
        id={`${item.id}-trigger`}
        aria-expanded={isOpen}
        aria-controls={`${item.id}-panel`}
        disabled={item.disabled}
        onClick={() => toggle(item.value)}
        className={cn(
          "group flex min-h-14 w-full items-center gap-3 py-3 text-left text-fg transition-colors",
          "focus-visible:[outline-offset:-2px] disabled:cursor-not-allowed disabled:opacity-40 [&_svg]:size-5 [&_svg]:shrink-0",
          variant === "separated" ? "rounded-card px-4 enabled:hover:bg-surface-neutral-hover" : "rounded-[var(--zz-radius-xs)] enabled:hover:text-fg-subtle",
          className,
        )}
        {...rest}
      >
        {icon && <span aria-hidden className="flex text-fg-subtle">{icon}</span>}
        <span className="min-w-0 flex-1">{children}</span>
        <ChevronDown
          aria-hidden
          className={cn("text-fg-subtle transition-transform duration-[var(--zz-duration-base)] ease-liquid", isOpen && "rotate-180")}
        />
      </button>
    </H>
  );
}

export function AccordionContent({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const { open, variant } = useAccordion();
  const item = useContext(ItemCtx)!;
  const isOpen = open.includes(item.value);
  return (
    <div
      id={`${item.id}-panel`}
      role="region"
      aria-labelledby={`${item.id}-trigger`}
      inert={!isOpen}
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-[var(--zz-duration-base)] ease-liquid",
        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
      )}
    >
      <div className="overflow-hidden">
        <div className={cn("pb-4 text-fg-subtle", variant === "separated" && "px-4", className)} {...rest}>
          {children}
        </div>
      </div>
    </div>
  );
}
