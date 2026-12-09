import { useId, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "../../lib/cn";
import { useModal } from "./modal";

export type DrawerSide = "left" | "right" | "bottom";
export type DrawerSize = "sm" | "md" | "lg";

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Required: names the panel for screen readers. Hide it visually with hideTitle. */
  title: ReactNode;
  hideTitle?: boolean;
  /** left: navigation. right: details and filters. bottom: mobile actions. */
  side?: DrawerSide;
  /** Width for left/right: 320 / 400 / 560px, never wider than 85% of the screen. */
  size?: DrawerSize;
  footer?: ReactNode;
  className?: string;
  children?: ReactNode;
}

const place: Record<DrawerSide, string> = {
  left: "justify-start [--zz-modal-enter:zz-slide-in-left]",
  right: "justify-end [--zz-modal-enter:zz-slide-in-right]",
  bottom: "items-end [--zz-modal-enter:zz-slide-in-bottom]",
};
const panel: Record<DrawerSide, string> = {
  left: "h-full rounded-r-card border-r",
  right: "h-full rounded-l-card border-l",
  bottom: "max-h-[90dvh] w-full rounded-t-card border-t",
};
const widths: Record<DrawerSize, string> = { sm: "w-[min(320px,85vw)]", md: "w-[min(400px,85vw)]", lg: "w-[min(560px,85vw)]" };

/** Panel that slides in from the edge: mobile navigation, filters, details. Built on the native <dialog>. */
export function Drawer({ open, onOpenChange, title, hideTitle, side = "right", size = "md", footer, className, children }: DrawerProps) {
  const modal = useModal(open, onOpenChange);
  const id = useId();
  return (
    <dialog {...modal} aria-labelledby={`${id}-title`} className={cn("zz-modal fixed inset-0 z-[var(--zz-z-modal)] flex h-full w-full", place[side])}>
      <div
        className={cn(
          "flex flex-col overflow-hidden border-line bg-surface-raised text-fg shadow-glow-3",
          panel[side],
          side !== "bottom" && widths[size],
          className,
        )}
      >
        <header className={cn("flex items-center gap-4 px-4 py-3", hideTitle && "justify-end")}>
          <h2 id={`${id}-title`} className={cn("m-0 min-w-0 flex-1 text-lg font-semibold", hideTitle && "sr-only")}>{title}</h2>
          <button
            type="button"
            aria-label="Close"
            onClick={() => onOpenChange(false)}
            className="grid size-11 shrink-0 place-items-center rounded-control text-fg-subtle transition-colors hover:bg-surface-neutral-hover hover:text-fg [&_svg]:size-5"
          >
            <X aria-hidden />
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">{children}</div>
        {footer && <footer className="flex gap-2 border-t border-line p-4 [&>*]:flex-1">{footer}</footer>}
      </div>
    </dialog>
  );
}
