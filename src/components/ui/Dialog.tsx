import { useId, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "../../lib/cn";
import { useModal } from "./modal";

export type DialogSize = "sm" | "md" | "lg";

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Required: names the dialog for screen readers. */
  title: ReactNode;
  description?: ReactNode;
  /** Buttons at the bottom. Put the main action last. */
  footer?: ReactNode;
  /** Panel width: 400 / 560 / 720px. On mobile it is always a full-width bottom sheet. */
  size?: DialogSize;
  /** When false, Escape and backdrop clicks do not close it. Use for flows that must be finished or cancelled explicitly. */
  dismissible?: boolean;
  /** Hide the close button in the corner. */
  hideClose?: boolean;
  className?: string;
  children?: ReactNode;
}

const widths: Record<DialogSize, string> = { sm: "md:max-w-[400px]", md: "md:max-w-[560px]", lg: "md:max-w-[720px]" };

/** Modal window centered on desktop and a bottom sheet on mobile. Built on the native <dialog>. */
export function Dialog({
  open, onOpenChange, title, description, footer, size = "md", dismissible = true, hideClose, className, children,
}: DialogProps) {
  const modal = useModal(open, onOpenChange, dismissible);
  const id = useId();
  return (
    <dialog
      {...modal}
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-desc` : undefined}
      className={cn(
        "zz-modal fixed inset-0 z-[var(--zz-z-modal)] h-full w-full",
        "flex items-center justify-center p-gutter max-md:items-end max-md:p-0 max-md:[--zz-modal-enter:zz-slide-in-bottom]",
      )}
    >
      <div
        className={cn(
          "flex max-h-[calc(100dvh-2*var(--zz-layout-gutter))] w-full flex-col overflow-hidden",
          "rounded-card border border-line bg-surface-raised text-fg shadow-glow-3",
          "max-md:max-h-[90dvh] max-md:rounded-b-none max-md:border-b-0",
          widths[size],
          className,
        )}
      >
        <header className="flex items-start gap-4 px-6 pt-6 pb-4">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h2 id={`${id}-title`} className="m-0 text-[length:var(--zz-type-h5-size)] font-semibold leading-tight tracking-[-0.01em]">{title}</h2>
            {description && <p id={`${id}-desc`} className="m-0 text-sm text-fg-subtle">{description}</p>}
          </div>
          {!hideClose && (
            <button
              type="button"
              aria-label="Close"
              onClick={() => onOpenChange(false)}
              className="-mr-2 -mt-2 grid size-11 shrink-0 place-items-center rounded-control text-fg-subtle transition-colors hover:bg-surface-neutral-hover hover:text-fg md:size-9 [&_svg]:size-5"
            >
              <X aria-hidden />
            </button>
          )}
        </header>
        {children && <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-6">{children}</div>}
        {footer && (
          <footer className="flex flex-col-reverse gap-2 border-t border-line px-6 py-4 md:flex-row md:justify-end [&>*]:max-md:w-full">
            {footer}
          </footer>
        )}
      </div>
    </dialog>
  );
}
