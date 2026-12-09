import { createContext, useContext, type HTMLAttributes, type TdHTMLAttributes, type ThHTMLAttributes } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { cn } from "../../lib/cn";

export type TableDensity = "compact" | "comfortable";
export type SortDirection = "asc" | "desc" | "none";

const Ctx = createContext<{ density: TableDensity; hover: boolean }>({ density: "comfortable", hover: true });

export interface TableProps extends HTMLAttributes<HTMLTableElement> {
  /** Row height: compact 40px for dense data, comfortable 56px (default). */
  density?: TableDensity;
  /** Highlight the row under the pointer. */
  hover?: boolean;
  /** Classes for the scroll wrapper (border, radius). */
  wrapperClassName?: string;
}

/**
 * Data table. On narrow screens it scrolls sideways inside its own frame, so the page never does.
 * Use the Solid card surface: tables don't sit on glass.
 */
export function Table({ density = "comfortable", hover = true, className, wrapperClassName, ...rest }: TableProps) {
  return (
    <Ctx.Provider value={{ density, hover }}>
      <div className={cn("w-full overflow-x-auto rounded-card border border-line bg-surface-raised", wrapperClassName)}>
        <table className={cn("w-full border-collapse text-left text-sm text-fg", className)} {...rest} />
      </div>
    </Ctx.Provider>
  );
}

export function TableCaption({ className, ...rest }: HTMLAttributes<HTMLTableCaptionElement>) {
  return <caption className={cn("caption-top px-4 pt-4 pb-2 text-left text-sm text-fg-subtle", className)} {...rest} />;
}

export function TableHeader({ className, ...rest }: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead className={cn("bg-surface-neutral", className)} {...rest} />;
}

export function TableBody({ className, ...rest }: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={cn("[&>tr:last-child>*]:border-b-0", className)} {...rest} />;
}

export function TableFooter({ className, ...rest }: HTMLAttributes<HTMLTableSectionElement>) {
  return <tfoot className={cn("bg-surface-neutral font-semibold [&>tr>*]:border-t [&>tr>*]:border-b-0 [&>tr>*]:border-line-strong", className)} {...rest} />;
}

export interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
  /** Selected row (e.g. checked in a bulk-edit table). */
  selected?: boolean;
}

export function TableRow({ selected, className, ...rest }: TableRowProps) {
  const { hover } = useContext(Ctx);
  return (
    <tr
      aria-selected={selected || undefined}
      className={cn("transition-colors", hover && "hover:bg-surface-neutral", selected && "bg-surface-neutral-hover hover:bg-surface-neutral-hover", className)}
      {...rest}
    />
  );
}

const cellPad: Record<TableDensity, string> = { compact: "h-10 px-3", comfortable: "h-14 px-4" };
const alignCls = { left: "text-left", center: "text-center", right: "text-right" } as const;

export interface TableHeadProps extends ThHTMLAttributes<HTMLTableCellElement> {
  /** Numbers go right. */
  align?: keyof typeof alignCls;
  /** Makes the header a sort button. Pass "none" for sortable but unsorted. */
  sort?: SortDirection;
  onSort?: () => void;
}

export function TableHead({ align = "left", sort, onSort, className, children, ...rest }: TableHeadProps) {
  const { density } = useContext(Ctx);
  const sortable = sort !== undefined;
  const Icon = sort === "asc" ? ArrowUp : sort === "desc" ? ArrowDown : ArrowUpDown;
  return (
    <th
      scope="col"
      aria-sort={sort === "asc" ? "ascending" : sort === "desc" ? "descending" : sortable ? "none" : undefined}
      className={cn(
        "whitespace-nowrap border-b border-line-strong font-mono text-xs font-medium uppercase tracking-[0.06em] text-fg-subtle",
        cellPad[density], alignCls[align], className,
      )}
      {...rest}
    >
      {sortable ? (
        <button
          type="button"
          onClick={onSort}
          className={cn(
            "-mx-2 inline-flex h-8 items-center gap-1 rounded-control px-2 uppercase hover:bg-surface-neutral-hover hover:text-fg",
            align === "right" && "flex-row-reverse",
            sort !== "none" && "text-fg",
          )}
        >
          {children}
          <Icon aria-hidden className={cn("size-3.5", sort === "none" && "opacity-50")} />
        </button>
      ) : children}
    </th>
  );
}

export interface TableCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
  align?: keyof typeof alignCls;
  /** Tabular numbers in the mono font: amounts, dates, IDs. */
  numeric?: boolean;
}

export function TableCell({ align, numeric, className, ...rest }: TableCellProps) {
  const { density } = useContext(Ctx);
  return (
    <td
      className={cn(
        "border-b border-line align-middle",
        cellPad[density],
        alignCls[align ?? (numeric ? "right" : "left")],
        numeric && "font-mono tabular-nums",
        className,
      )}
      {...rest}
    />
  );
}
