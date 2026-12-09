import { createContext, useContext, type AnchorHTMLAttributes, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";

const Ctx = createContext({ collapsed: false });

export interface SidebarProps extends HTMLAttributes<HTMLElement> {
  /** Icons only (72px wide). Labels stay for screen readers. */
  collapsed?: boolean;
  /** Top slot: logo, workspace switcher. */
  header?: ReactNode;
  /** Bottom slot: SidebarItems for account, settings, help. */
  footer?: ReactNode;
  /** Accessible name of the nav. */
  "aria-label"?: string;
}

/**
 * Vertical app navigation. It fills the height of its parent, so place it in a sticky column on desktop.
 * On mobile put the same Sidebar inside a <Drawer side="left">.
 */
export function Sidebar({ collapsed = false, header, footer, className, children, "aria-label": label = "Main", ...rest }: SidebarProps) {
  return (
    <Ctx.Provider value={{ collapsed }}>
      <aside
        className={cn(
          "flex h-full flex-col gap-4 bg-surface-raised py-4 text-fg transition-[width] duration-[var(--zz-duration-slow)] ease-liquid",
          collapsed ? "w-[72px] px-3" : "w-64 px-3",
          className,
        )}
        {...rest}
      >
        {header && <div className={cn("flex min-h-10 items-center px-2", collapsed && "justify-center px-0")}>{header}</div>}
        <nav aria-label={label} className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto">{children}</nav>
        {footer && <ul className="m-0 flex list-none flex-col gap-1 border-t border-line p-0 pt-4">{footer}</ul>}
      </aside>
    </Ctx.Provider>
  );
}

export interface SidebarSectionProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title?: ReactNode;
}

export function SidebarSection({ title, className, children, ...rest }: SidebarSectionProps) {
  const { collapsed } = useContext(Ctx);
  return (
    <div className={cn("flex flex-col gap-1", className)} {...rest}>
      {title && (
        <p className={cn("m-0 mb-1 px-3 font-mono text-xs uppercase tracking-[0.06em] text-fg-subtle", collapsed && "sr-only")}>{title}</p>
      )}
      <ul className="m-0 flex list-none flex-col gap-1 p-0">{children}</ul>
    </div>
  );
}

export interface SidebarItemProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "onClick"> {
  icon?: ReactNode;
  /** Current page: highlighted and aria-current="page". */
  current?: boolean;
  /** Count or Badge on the right. Hidden when collapsed. */
  badge?: ReactNode;
  /** Without href the item is a button. */
  onClick?: () => void;
}

export function SidebarItem({ icon, current, badge, href, onClick, className, children, ...rest }: SidebarItemProps) {
  const { collapsed } = useContext(Ctx);
  const cls = cn(
    "flex h-11 w-full items-center gap-3 rounded-control px-3 text-sm font-medium no-underline transition-colors md:h-10",
    "[&_svg]:size-5 [&_svg]:shrink-0",
    current ? "bg-surface-neutral-selected text-fg-inverse" : "text-fg-subtle hover:bg-surface-neutral-hover hover:text-fg",
    collapsed && "justify-center px-0",
    className,
  );
  const inner = (
    <>
      {icon && <span aria-hidden className="flex">{icon}</span>}
      <span className={cn("min-w-0 flex-1 truncate text-left", collapsed && "sr-only")}>{children}</span>
      {badge && !collapsed && <span className="shrink-0">{badge}</span>}
    </>
  );
  return (
    <li>
      {href ? (
        <a href={href} aria-current={current ? "page" : undefined} onClick={onClick} title={collapsed ? String(children) : undefined} className={cls} {...rest}>
          {inner}
        </a>
      ) : (
        <button type="button" aria-current={current ? "page" : undefined} onClick={onClick} title={collapsed ? String(children) : undefined} className={cls}>
          {inner}
        </button>
      )}
    </li>
  );
}
