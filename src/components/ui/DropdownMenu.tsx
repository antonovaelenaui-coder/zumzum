import {
  cloneElement, createContext, isValidElement, useContext, useEffect, useId, useRef, useState,
  type HTMLAttributes, type KeyboardEvent, type ReactElement, type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import { portalRoot, useFloating, type Align } from "./floating";

interface MenuCtx { close: (focusTrigger?: boolean) => void }
const Ctx = createContext<MenuCtx | null>(null);

export interface DropdownMenuProps {
  /** One button. It gets aria-haspopup, aria-expanded and the click handler. */
  trigger: ReactElement<Record<string, unknown>>;
  /** Menu edge aligned with the trigger: start (left), center or end (right). */
  align?: Align;
  /** Opens above when there is no room below either way. */
  side?: "bottom" | "top";
  /** Accessible name for the menu. Defaults to the trigger's text. */
  "aria-label"?: string;
  className?: string;
  children: ReactNode;
}

const itemSelector = '[role="menuitem"]:not([aria-disabled="true"])';

/** Menu of actions behind a button: Edit, Duplicate, Delete. For choosing a value use Select. */
export function DropdownMenu({ trigger, align = "start", side = "bottom", className, children, ...rest }: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const [focusFirst, setFocusFirst] = useState<"first" | "last">("first");
  const anchorRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const floating = useFloating(open, anchorRef, menuRef, { side, align, offset: 8 });

  const items = () => Array.from(menuRef.current?.querySelectorAll<HTMLElement>(itemSelector) ?? []);
  const triggerEl = () => anchorRef.current?.querySelector<HTMLElement>("button, [tabindex]");
  const close = (focusTrigger = true) => { setOpen(false); if (focusTrigger) triggerEl()?.focus(); };

  // Focus the first (or last) item once the menu is placed.
  useEffect(() => {
    if (!open) return;
    // Next frame: the menu is hidden until useFloating has placed it, and hidden elements can't take focus.
    const raf = requestAnimationFrame(() => {
      const l = items();
      (focusFirst === "first" ? l[0] : l[l.length - 1])?.focus();
    });
    return () => cancelAnimationFrame(raf);
  }, [open, focusFirst]);

  // Click outside closes without stealing focus back.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!menuRef.current?.contains(t) && !anchorRef.current?.contains(t)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const onTriggerKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setFocusFirst(e.key === "ArrowDown" ? "first" : "last");
      setOpen(true);
    }
  };

  const onMenuKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const l = items();
    const i = l.indexOf(document.activeElement as HTMLElement);
    const move = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: l.length - 1 }[e.key];
    if (move !== undefined) { e.preventDefault(); l[(move + l.length) % l.length]?.focus(); return; }
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key === "Tab") { setOpen(false); return; }
    // Type-ahead: jump to the next item starting with the typed letter.
    if (e.key.length === 1 && /\S/.test(e.key)) {
      const k = e.key.toLowerCase();
      const order = [...l.slice(i + 1), ...l.slice(0, i + 1)];
      order.find((el) => el.textContent?.trim().toLowerCase().startsWith(k))?.focus();
    }
  };

  const t = isValidElement(trigger)
    ? cloneElement(trigger, {
        "aria-haspopup": "menu",
        "aria-expanded": open,
        "aria-controls": open ? id : undefined,
        onClick: (e: unknown) => { (trigger.props.onClick as ((e: unknown) => void) | undefined)?.(e); setFocusFirst("first"); setOpen((o) => !o); },
        onKeyDown: onTriggerKey,
      })
    : trigger;

  return (
    <Ctx.Provider value={{ close }}>
      <span ref={anchorRef} className="inline-flex">{t}</span>
      {open && createPortal(
        <div
          ref={menuRef}
          id={id}
          role="menu"
          aria-label={rest["aria-label"]}
          onKeyDown={onMenuKey}
          style={floating.style}
          className={cn(
            "z-[var(--zz-z-dropdown)] flex min-w-48 max-w-[min(320px,calc(100vw-16px))] flex-col gap-0.5",
            "rounded-[var(--zz-radius-lg)] border border-line bg-surface-raised p-1 text-fg shadow-glow-2",
            "[animation:zz-fade-in_var(--zz-duration-fast)_var(--zz-easing-liquid)]",
            className,
          )}
        >
          {children}
        </div>,
        portalRoot(anchorRef.current),
      )}
    </Ctx.Provider>
  );
}

export interface DropdownMenuItemProps extends Omit<HTMLAttributes<HTMLDivElement>, "onSelect"> {
  icon?: ReactNode;
  /** Keyboard shortcut hint on the right, e.g. "⌘D". Display only. */
  shortcut?: string;
  /** danger: destructive actions like Delete. */
  tone?: "default" | "danger";
  disabled?: boolean;
  /** Runs on click, Enter or Space, then the menu closes. */
  onSelect?: () => void;
}

export function DropdownMenuItem({ icon, shortcut, tone = "default", disabled, onSelect, className, children, ...rest }: DropdownMenuItemProps) {
  const ctx = useContext(Ctx);
  const run = () => { if (disabled) return; onSelect?.(); ctx?.close(); };
  return (
    <div
      role="menuitem"
      tabIndex={-1}
      aria-disabled={disabled || undefined}
      onClick={run}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); run(); } }}
      onPointerMove={(e) => !disabled && e.currentTarget.focus()}
      className={cn(
        "flex h-11 cursor-pointer select-none items-center gap-3 rounded-[var(--zz-radius-md)] px-3 text-sm font-medium outline-none md:h-9",
        "[&_svg]:size-4 [&_svg]:shrink-0",
        tone === "danger" ? "text-fg-error focus:bg-surface-error" : "focus:bg-surface-neutral",
        "focus-visible:[outline:var(--zz-border-width-focus)_solid_var(--zz-border-focus)] focus-visible:[outline-offset:-2px]",
        disabled && "cursor-not-allowed opacity-40",
        className,
      )}
      {...rest}
    >
      {icon && <span aria-hidden className={cn("flex", tone === "danger" ? "text-fg-error" : "text-fg-subtle")}>{icon}</span>}
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {shortcut && <kbd className="font-mono text-xs text-fg-subtle">{shortcut}</kbd>}
    </div>
  );
}

export function DropdownMenuLabel({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div role="presentation" className={cn("px-3 pt-2 pb-1 font-mono text-xs uppercase tracking-[0.06em] text-fg-subtle", className)} {...rest} />;
}

export function DropdownMenuSeparator({ className }: { className?: string }) {
  return <div role="separator" className={cn("my-1 h-px bg-line", className)} />;
}
