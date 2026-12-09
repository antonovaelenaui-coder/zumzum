import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

export type EmptyStateSize = "sm" | "md";

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Lucide icon. Decorative: the title carries the meaning. */
  icon?: ReactNode;
  title: ReactNode;
  /** One or two short sentences: why it's empty and what to do. */
  description?: ReactNode;
  /** One primary action, optionally a second one. */
  actions?: ReactNode;
  /** sm: inside a card, table or menu. md: a whole page or section. */
  size?: EmptyStateSize;
  /** Dashed border around the area, e.g. an empty list or drop target. */
  bordered?: boolean;
}

const sizes: Record<EmptyStateSize, { box: string; icon: string; title: string }> = {
  sm: { box: "gap-3 px-4 py-8", icon: "size-10 [&_svg]:size-5", title: "text-base" },
  md: { box: "gap-4 px-6 py-16", icon: "size-14 [&_svg]:size-6", title: "text-xl" },
};

/** Fills a list, table or page that has nothing to show yet: no data, no results, no access. */
export function EmptyState({ icon, title, description, actions, size = "md", bordered = false, className, ...rest }: EmptyStateProps) {
  const s = sizes[size];
  return (
    <div
      className={cn(
        "flex w-full flex-col items-center text-center",
        s.box,
        bordered && "rounded-card border border-dashed border-line-strong",
        className,
      )}
      {...rest}
    >
      {icon && (
        <span aria-hidden className={cn("grid shrink-0 place-items-center rounded-full bg-surface-neutral text-fg-subtle", s.icon)}>
          {icon}
        </span>
      )}
      <div className="flex max-w-[44ch] flex-col gap-1">
        <p className={cn("m-0 font-semibold text-fg", s.title)}>{title}</p>
        {description && <p className="m-0 text-sm text-fg-subtle">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap justify-center gap-2 pt-1">{actions}</div>}
    </div>
  );
}
