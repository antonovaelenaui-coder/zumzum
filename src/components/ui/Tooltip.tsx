import { cloneElement, isValidElement, useEffect, useId, useRef, useState, type ReactElement, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import { portalRoot, useFloating } from "./floating";

export type TooltipPlacement = "top" | "bottom" | "left" | "right";

export interface TooltipProps {
  /** Simple tooltip text. */
  content?: ReactNode;
  /** Rich tooltip: bold title above the content. */
  title?: ReactNode;
  placement?: TooltipPlacement;
  /** Arrow pointing at the trigger. */
  arrow?: boolean;
  /** Delay before showing, ms. */
  delay?: number;
  /** One focusable element: a button, link or input. */
  children: ReactElement<Record<string, unknown>>;
  className?: string;
}

/* Bubble first, arrow on the side that faces the trigger. */
const direction: Record<TooltipPlacement, string> = {
  top: "flex-col", bottom: "flex-col-reverse", left: "flex-row", right: "flex-row-reverse",
};
const enter: Record<TooltipPlacement, string> = {
  top: "translate-y-1", bottom: "-translate-y-1", left: "translate-x-1", right: "-translate-x-1",
};
/* Arrow: 12×6 triangle in the bubble color, pointing at the trigger. */
const arrowShape: Record<TooltipPlacement, string> = {
  top: "h-1.5 w-3 [clip-path:polygon(0_0,100%_0,50%_100%)]",
  bottom: "h-1.5 w-3 [clip-path:polygon(50%_0,100%_100%,0_100%)]",
  left: "h-3 w-1.5 [clip-path:polygon(0_0,100%_50%,0_100%)]",
  right: "h-3 w-1.5 [clip-path:polygon(100%_0,100%_100%,0_50%)]",
};

/** Short hint on hover and keyboard focus. Not for essential information: it is invisible on touch. */
export function Tooltip({ content, title, placement = "top", arrow = true, delay = 300, children, className }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const id = useId();
  const anchorRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const floating = useFloating(open, anchorRef, tipRef, { side: placement, offset: 4 });
  const side = floating.side;
  const rich = Boolean(title);

  const show = (now = false) => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(true), now ? 0 : delay); };
  const hide = () => { clearTimeout(timer.current); setOpen(false); };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") hide(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const trigger = isValidElement(children)
    ? cloneElement(children, { "aria-describedby": cn(children.props["aria-describedby"] as string | undefined, id) })
    : children;

  return (
    <span
      ref={anchorRef}
      className="inline-flex"
      onPointerEnter={() => show()}
      onPointerLeave={hide}
      onFocus={() => show(true)}
      onBlur={hide}
    >
      {trigger}
      {createPortal(<span
        ref={tipRef}
        role="tooltip"
        id={id}
        style={floating.style}
        className={cn(
          "pointer-events-none z-[300] flex items-center transition-[opacity,translate] duration-[var(--zz-duration-fast)] ease-liquid",
          direction[side],
          open ? "visible opacity-100" : cn("invisible opacity-0", enter[side]),
        )}
      >
        <span
          className={cn(
            "flex flex-col bg-surface-neutral-selected text-sm text-fg-inverse shadow-glow-1",
            rich
              ? "w-max max-w-[272px] gap-1 rounded-[var(--zz-radius-md)] px-4 py-3"
              : "w-max max-w-[240px] rounded-[var(--zz-radius-sm)] px-3 py-2 font-medium",
            className,
          )}
        >
          {rich && <span className="font-semibold">{title}</span>}
          <span>{content}</span>
        </span>
        {arrow && <span aria-hidden className={cn("shrink-0 bg-surface-neutral-selected", arrowShape[side])} />}
      </span>, portalRoot(anchorRef.current))}
    </span>
  );
}
