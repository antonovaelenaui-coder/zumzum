import type { HTMLAttributes, ReactNode } from "react";
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react";
import { cn } from "../../lib/cn";

export type AlertTone = "neutral" | "info" | "success" | "warning" | "error";

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  tone?: AlertTone;
  /** Short bold first line. */
  title?: ReactNode;
  /** Replaces the tone icon. Pass `null` to hide it. */
  icon?: ReactNode | null;
  /** Buttons or links under the text. */
  actions?: ReactNode;
  /** Shows a close button. */
  onClose?: () => void;
}

const tones: Record<AlertTone, { box: string; icon: string; Icon: typeof Info }> = {
  neutral: { box: "bg-surface-neutral border-line", icon: "text-fg-subtle", Icon: Info },
  info: { box: "bg-surface-info border-line-info-subtle", icon: "text-fg-info", Icon: Info },
  success: { box: "bg-surface-success border-line-success-subtle", icon: "text-fg-success", Icon: CircleCheck },
  warning: { box: "bg-surface-warning border-line-warning-subtle", icon: "text-fg-warning", Icon: TriangleAlert },
  error: { box: "bg-surface-error border-line-error-subtle", icon: "text-fg-error", Icon: CircleAlert },
};

/**
 * Inline message inside the page: status of a form, a section or the whole account.
 * Static by default. When it appears after a user action, pass role="alert" (urgent) or role="status".
 */
export function Alert({ tone = "neutral", title, icon, actions, onClose, className, children, ...rest }: AlertProps) {
  const t = tones[tone];
  const shownIcon = icon === undefined ? <t.Icon aria-hidden /> : icon;
  return (
    <div
      className={cn(
        "flex w-full items-start gap-3 rounded-card border p-4 text-fg",
        t.box,
        className,
      )}
      {...rest}
    >
      {shownIcon && <span className={cn("mt-0.5 flex shrink-0 [&_svg]:size-5", t.icon)}>{shownIcon}</span>}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {title && <p className="m-0 font-semibold">{title}</p>}
        {children && <div className="text-sm text-fg-subtle">{children}</div>}
        {actions && <div className="mt-2 flex flex-wrap gap-2">{actions}</div>}
      </div>
      {onClose && (
        <button
          type="button"
          aria-label="Dismiss"
          onClick={onClose}
          className="-m-2 grid size-11 shrink-0 md:-m-1 md:size-8 place-items-center rounded-control text-fg-subtle transition-colors hover:bg-surface-neutral-hover hover:text-fg [&_svg]:size-4"
        >
          <X aria-hidden />
        </button>
      )}
    </div>
  );
}
