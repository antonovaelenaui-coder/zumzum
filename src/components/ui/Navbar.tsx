import { useState, type ReactNode } from "react";
import { Menu } from "lucide-react";
import { cn } from "../../lib/cn";
import { Button } from "./Button";
import { Drawer } from "./Drawer";

export interface NavbarLink { label: ReactNode; href: string; current?: boolean }

export interface NavbarProps {
  /** Logo or product name, usually a link home. */
  brand: ReactNode;
  links?: NavbarLink[];
  /** Buttons on the right: sign in, sign up, avatar. On mobile they move to the bottom of the menu. */
  actions?: ReactNode;
  /** glass: translucent with blur, for pages with a liquid background. solid: opaque. */
  variant?: "glass" | "solid";
  /** Stays at the top while the page scrolls. */
  sticky?: boolean;
  /** Content width, same as the page container. */
  width?: "default" | "wide";
  /** Accessible name of the nav. */
  label?: string;
  className?: string;
}

/** Top bar of a site or app. Below 768px the links fold into a menu button that opens a Drawer. */
export function Navbar({ brand, links = [], actions, variant = "solid", sticky = true, width = "default", label = "Main", className }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const hasMenu = links.length > 0 || Boolean(actions);
  return (
    <header
      className={cn(
        "z-[var(--zz-z-sticky)] w-full border-b border-line",
        sticky && "sticky top-0",
        variant === "glass" ? "zz-glass !shadow-none" : "bg-surface-raised",
        className,
      )}
    >
      <div className={cn("zz-container flex h-16 items-center gap-6", width === "wide" && "zz-container-wide")}>
        <div className="flex shrink-0 items-center text-lg font-bold tracking-[-0.03em] [&_a]:text-fg [&_a]:no-underline">{brand}</div>
        {links.length > 0 && (
          <nav aria-label={label} className="hidden md:block">
            <ul className="m-0 flex list-none items-center gap-1 p-0">
              {links.map((l, i) => (
                <li key={i}>
                  <a
                    href={l.href}
                    aria-current={l.current ? "page" : undefined}
                    className={cn(
                      "inline-flex h-10 items-center rounded-control px-3 text-sm font-medium no-underline transition-colors",
                      l.current ? "bg-surface-neutral text-fg" : "text-fg-subtle hover:bg-surface-neutral-hover hover:text-fg",
                    )}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {actions && <div className="ml-auto hidden items-center gap-2 md:flex">{actions}</div>}
        {hasMenu && (
          <Button variant="ghost" iconOnly aria-label="Open menu" aria-expanded={open} className="ml-auto md:hidden" onClick={() => setOpen(true)}>
            <Menu />
          </Button>
        )}
      </div>

      {hasMenu && (
        <Drawer open={open} onOpenChange={setOpen} title="Menu" side="right" size="sm" footer={actions}>
          <nav aria-label={label}>
            <ul className="m-0 flex list-none flex-col gap-1 p-0">
              {links.map((l, i) => (
                <li key={i}>
                  <a
                    href={l.href}
                    aria-current={l.current ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex h-12 items-center rounded-control px-3 text-base font-medium no-underline",
                      l.current ? "bg-surface-neutral text-fg" : "text-fg-subtle hover:bg-surface-neutral-hover hover:text-fg",
                    )}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Drawer>
      )}
    </header>
  );
}
