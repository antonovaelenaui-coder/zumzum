import {
  cloneElement, isValidElement, useEffect, useId, useRef, useState, type ReactElement, type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "../../lib/cn";
import { portalRoot, useFloating, type Align, type Side } from "./floating";

export interface PopoverProps {
  /** One button. It gets aria-expanded, aria-controls and the click handler. */
  trigger: ReactElement<Record<string, unknown>>;
  /** Heading inside the panel; also its accessible name. */
  title?: ReactNode;
  side?: Side;
  align?: Align;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Shows a close button in the corner. */
  showClose?: boolean;
  /** Accessible name when there is no title. */
  "aria-label"?: string;
  className?: string;
  children: ReactNode | ((close: () => void) => ReactNode);
}

const focusable = 'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

/**
 * A small panel next to a button with interactive content: filters, a share form, quick settings.
 * Not modal: the page stays usable. For plain hints use Tooltip, for a list of actions DropdownMenu.
 */
export function Popover({
  trigger, title, side = "bottom", align = "start", open, defaultOpen = false, onOpenChange, showClose = false, className, children, ...rest
}: PopoverProps) {
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = open ?? inner;
  const anchorRef = useRef<HTMLSpanElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const floating = useFloating(isOpen, anchorRef, panelRef, { side, align, offset: 8 });

  const setOpen = (v: boolean) => { if (open === undefined) setInner(v); onOpenChange?.(v); };
  const triggerEl = () => anchorRef.current?.querySelector<HTMLElement>("button, [tabindex], a");
  const close = (focusTrigger = true) => { setOpen(false); if (focusTrigger) triggerEl()?.focus(); };

  // Move focus into the panel once it is placed.
  useEffect(() => {
    if (!isOpen) return;
    const raf = requestAnimationFrame(() => {
      // First control in the content, not the close button.
      const p = panelRef.current;
      (p?.querySelector<HTMLElement>(`[data-popover-body] :is(${focusable})`) ?? p?.querySelector<HTMLElement>(focusable) ?? p)?.focus();
    });
    return () => cancelAnimationFrame(raf);
  }, [isOpen]);

  // Click outside or focus leaving closes it.
  useEffect(() => {
    if (!isOpen) return;
    const inside = (t: EventTarget | null) => !!t && (panelRef.current?.contains(t as Node) || anchorRef.current?.contains(t as Node));
    const onDown = (e: PointerEvent) => { if (!inside(e.target)) close(false); };
    const onFocus = (e: FocusEvent) => { if (!inside(e.target)) close(false); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("focusin", onFocus);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("focusin", onFocus); };
  });

  const t = isValidElement(trigger)
    ? cloneElement(trigger, {
        "aria-expanded": isOpen,
        "aria-controls": isOpen ? id : undefined,
        "aria-haspopup": "dialog",
        onClick: (e: unknown) => { (trigger.props.onClick as ((e: unknown) => void) | undefined)?.(e); setOpen(!isOpen); },
      })
    : trigger;

  return (
    <>
      <span ref={anchorRef} className="inline-flex">{t}</span>
      {isOpen && createPortal(
        <div
          ref={panelRef}
          id={id}
          role="dialog"
          aria-labelledby={title ? `${id}-title` : undefined}
          aria-label={title ? undefined : rest["aria-label"]}
          tabIndex={-1}
          onKeyDown={(e) => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); } }}
          style={floating.style}
          className={cn(
            "z-[var(--zz-z-dropdown)] flex w-max max-w-[min(360px,calc(100vw-16px))] flex-col gap-3 outline-none",
            "rounded-[var(--zz-radius-lg)] border border-line bg-surface-raised p-4 text-fg shadow-glow-2",
            "[animation:zz-fade-in_var(--zz-duration-fast)_var(--zz-easing-liquid)]",
            className,
          )}
        >
          {(title || showClose) && (
            <div className="flex items-start justify-between gap-3">
              {title && <p id={`${id}-title`} className="m-0 font-semibold">{title}</p>}
              {showClose && (
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => close()}
                  className="-m-2 ml-auto grid size-11 shrink-0 place-items-center rounded-control text-fg-subtle transition-colors hover:bg-surface-neutral-hover hover:text-fg md:-m-1 md:size-8 [&_svg]:size-4"
                >
                  <X aria-hidden />
                </button>
              )}
            </div>
          )}
          <div data-popover-body className="contents">
            {typeof children === "function" ? children(() => close()) : children}
          </div>
        </div>,
        portalRoot(anchorRef.current),
      )}
    </>
  );
}
