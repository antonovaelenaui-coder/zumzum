import { useState, type HTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../lib/cn";

export interface BreadcrumbItem {
  label: ReactNode;
  /** Link target. The last item is the current page and is never a link. */
  href?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}

export interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
  /** Above this many items, the middle ones collapse into "…" (click to expand). */
  maxItems?: number;
  /** Below 768px show only a back link to the parent page. Default true. */
  collapseOnMobile?: boolean;
}

const linkCls =
  "rounded-[var(--zz-radius-xs)] text-fg-subtle underline-offset-4 transition-colors hover:text-fg hover:underline";

/** Shows where the page sits in the hierarchy: Home / Projects / Q4 launch. */
export function Breadcrumbs({ items, maxItems = 4, collapseOnMobile = true, className, ...rest }: BreadcrumbsProps) {
  const [expanded, setExpanded] = useState(false);
  const last = items.length - 1;
  const parent = items[last - 1];

  // Keep the first item and the last (maxItems - 1) items; the rest becomes "…".
  const collapse = !expanded && items.length > maxItems;
  const tail = Math.max(maxItems - 1, 1);
  const shown: Array<BreadcrumbItem & { i: number } | "ellipsis"> = collapse
    ? [{ ...items[0], i: 0 }, "ellipsis", ...items.slice(items.length - tail).map((it, k) => ({ ...it, i: items.length - tail + k }))]
    : items.map((it, i) => ({ ...it, i }));

  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm", className)} {...rest}>
      {collapseOnMobile && parent && (
        <a
          href={parent.href}
          onClick={parent.onClick}
          className={cn(linkCls, "inline-flex min-h-11 items-center gap-1 font-medium md:hidden [&_svg]:size-4")}
        >
          <ChevronLeft aria-hidden />
          {parent.label}
        </a>
      )}
      <ol className={cn("m-0 flex list-none flex-wrap items-center gap-1 p-0", collapseOnMobile && parent && "max-md:hidden")}>
        {shown.map((it, k) => (
          <li key={it === "ellipsis" ? "ellipsis" : it.i} className="inline-flex items-center gap-1">
            {k > 0 && <ChevronRight aria-hidden className="size-4 shrink-0 text-fg-subtle" />}
            {it === "ellipsis" ? (
              <button
                type="button"
                aria-label="Show all breadcrumbs"
                onClick={() => setExpanded(true)}
                className="grid h-7 min-w-7 place-items-center rounded-[var(--zz-radius-xs)] px-1 text-fg-subtle transition-colors hover:bg-surface-neutral-hover hover:text-fg"
              >
                …
              </button>
            ) : it.i === last ? (
              <span aria-current="page" className="font-medium text-fg">{it.label}</span>
            ) : (
              <a href={it.href} onClick={it.onClick} className={linkCls}>{it.label}</a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
