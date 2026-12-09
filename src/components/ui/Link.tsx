import type { AnchorHTMLAttributes } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "../../lib/cn";

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Default = text/information. Subtle = muted text, for footers and small print. */
  variant?: "default" | "subtle";
  /** Opens in a new tab and adds an arrow icon. */
  external?: boolean;
}

const variants = {
  default: "text-fg-info",
  subtle: "text-fg-subtle hover:text-fg",
};

/**
 * Inline text link. No height or padding: it takes its size from the surrounding text.
 * Always underlined, so color is not the only signal. Hover makes the underline 2px.
 */
export function Link({ variant = "default", external, className, children, target, rel, ...rest }: LinkProps) {
  return (
    <a
      target={external ? "_blank" : target}
      rel={external ? "noopener noreferrer" : rel}
      className={cn(
        "rounded-[var(--zz-radius-xs)] font-medium underline decoration-1 underline-offset-[3px] hover:decoration-2",
        "transition-colors duration-[var(--zz-duration-fast)]",
        variants[variant],
        className,
      )}
      {...rest}
    >
      {children}
      {external && (
        <>
          <ArrowUpRight aria-hidden className="ml-(--zz-space-2) inline size-[1em] align-[-0.125em]" />
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      )}
    </a>
  );
}
