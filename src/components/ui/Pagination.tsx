import type { HTMLAttributes } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../lib/cn";

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, "onChange"> {
  /** Current page, starting at 1. */
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** Pages shown on each side of the current one. */
  siblings?: number;
  /** Builds a link for each page. Without it the pages are buttons. */
  getHref?: (page: number) => string;
  /** Current page: flat `primary` (default) or the `liquid` gradient as an accent. */
  tone?: "primary" | "liquid";
}

/**
 * 1 … 4 5 6 … 20: first, last, current with its siblings, and ellipses for the gaps.
 * Always returns the same number of slots (siblings * 2 + 5) once there are more pages than that,
 * so the control keeps its width and Previous / Next never jump.
 */
export function pageRange(page: number, count: number, siblings = 1): Array<number | "gap"> {
  const slots = siblings * 2 + 5; // first, last, current, siblings, two gaps
  const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  if (count <= slots) return range(1, count);
  const edge = slots - 2; // pages shown next to a single gap: 1 2 3 4 5 … 20
  if (page <= edge - siblings) return [...range(1, edge), "gap", count];
  if (page >= count - edge + siblings + 1) return [1, "gap", ...range(count - edge + 1, count)];
  return [1, "gap", ...range(page - siblings, page + siblings), "gap", count];
}

const item =
  "inline-flex h-11 min-w-11 items-center justify-center gap-1 rounded-control text-sm font-medium tabular-nums " +
  "transition-colors duration-[var(--zz-duration-fast)] md:h-9 [&_svg]:size-4 " +
  "aria-disabled:pointer-events-none aria-disabled:opacity-(--zz-opacity-disabled)";

/**
 * Moves between pages of a list or table. Below 768px it shrinks to Previous · Page 3 of 10 · Next.
 */
export function Pagination({ page, pageCount, onPageChange, siblings = 1, getHref, tone = "primary", className, ...rest }: PaginationProps) {
  if (pageCount < 1) return null;
  const go = (p: number) => (e: { preventDefault: () => void }) => {
    if (p < 1 || p > pageCount || p === page) { e.preventDefault(); return; }
    if (!getHref) e.preventDefault();
    onPageChange(p);
  };
  const Tag = getHref ? "a" : "button";
  const props = (p: number, disabled = false) => ({
    ...(getHref ? { href: disabled ? undefined : getHref(p) } : { type: "button" as const }),
    "aria-disabled": disabled || undefined,
    onClick: go(p),
  });

  return (
    <nav aria-label="Pagination" className={cn("flex w-full items-center justify-between gap-2 md:w-auto md:justify-start", className)} {...rest}>
      <Tag {...props(page - 1, page <= 1)} aria-label="Previous page" className={cn(item, "px-3 text-fg hover:bg-surface-neutral-hover")}>
        <ChevronLeft aria-hidden />
        <span className="max-md:hidden">Previous</span>
        <span className="md:hidden">Prev</span>
      </Tag>

      <p className="m-0 text-sm text-fg-subtle md:hidden" aria-live="polite">
        Page <span className="font-medium text-fg tabular-nums">{page}</span> of <span className="tabular-nums">{pageCount}</span>
      </p>

      <ul className="m-0 hidden list-none items-center gap-1 p-0 md:flex">
        {pageRange(page, pageCount, siblings).map((p, i) =>
          p === "gap" ? (
            <li key={i} aria-hidden className="grid h-11 min-w-11 place-items-center text-fg-subtle md:h-9 md:min-w-9">…</li>
          ) : (
            <li key={i}>
              <Tag
                {...props(p)}
                aria-current={p === page ? "page" : undefined}
                aria-label={`Page ${p}`}
                className={cn(
                  item,
                  "px-1 md:min-w-9",
                  p === page
                    ? tone === "liquid" ? "zz-liquid font-semibold text-fg-on-color shadow-glow-2" : "bg-surface-neutral-selected text-fg-inverse"
                    : "text-fg hover:bg-surface-neutral-hover",
                )}
              >
                {p}
              </Tag>
            </li>
          ),
        )}
      </ul>

      <Tag {...props(page + 1, page >= pageCount)} aria-label="Next page" className={cn(item, "px-3 text-fg hover:bg-surface-neutral-hover")}>
        <span>Next</span>
        <ChevronRight aria-hidden />
      </Tag>
    </nav>
  );
}
