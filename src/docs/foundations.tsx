import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "../lib/cn";

/** Token name that copies `var(--zz-…)` on click. */
export function TokenName({ name, className }: { name: string; className?: string }) {
  const [done, setDone] = useState(false);
  useEffect(() => { if (!done) return; const t = setTimeout(() => setDone(false), 1200); return () => clearTimeout(t); }, [done]);
  return (
    <button
      type="button"
      title={`Copy var(${name})`}
      onClick={async () => { try { await navigator.clipboard.writeText(`var(${name})`); setDone(true); } catch { /* clipboard blocked */ } }}
      className={cn(
        "inline-flex max-w-full items-center gap-1 rounded-[var(--zz-radius-xs)] text-left font-mono text-[13px] font-medium text-fg",
        "break-all underline-offset-4 hover:underline",
        className,
      )}
    >
      {name}
      {done && <Check aria-hidden className="size-3.5 shrink-0 text-fg-success" />}
      <span className="sr-only" aria-live="polite">{done ? "Copied" : ""}</span>
    </button>
  );
}

/** Small mono caption: values, refs, utilities. */
export function Meta({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("font-mono text-xs text-fg-subtle", className)}>{children}</span>;
}

const checker =
  "[background-image:conic-gradient(#0000001a_25%,transparent_0_50%,#0000001a_0_75%,transparent_0)] [background-size:12px_12px]";

/** Color chip. Translucent colors show over a checkerboard on the given ground. */
export function Swatch({ value, ground, className, style }: { value: string; ground?: string; className?: string; style?: CSSProperties }) {
  return (
    <span className={cn("relative block overflow-hidden rounded-[var(--zz-radius-sm)] border border-line", className)} style={{ background: ground, ...style }}>
      <span className={cn("absolute inset-0", checker, ground && "opacity-0")} aria-hidden />
      <span className="absolute inset-0" style={{ background: value }} aria-hidden />
    </span>
  );
}

/** Contrast chip: the ratio and a text level (AA, Fail), so the meaning never depends on color alone. */
export function ContrastBadge({ ratio, large = false, exempt = false }: { ratio: number | null; large?: boolean; exempt?: boolean }) {
  if (ratio === null) return <Meta>—</Meta>;
  // WCAG exempts text of disabled controls from the contrast minimum.
  if (exempt) return <span className="inline-flex h-6 items-center rounded-chip bg-surface-neutral px-2 font-mono text-xs font-medium tabular-nums text-fg-subtle">{ratio.toFixed(1)} · exempt</span>;
  const min = large ? 3 : 4.5;
  const level = ratio >= 7 ? "AAA" : ratio >= min ? "AA" : ratio >= 3 ? "AA large" : "Fail";
  const ok = ratio >= min;
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1 rounded-chip px-2 font-mono text-xs font-medium tabular-nums",
        ok ? "bg-surface-success text-fg-success" : level === "AA large" ? "bg-surface-warning text-fg-warning" : "bg-surface-error text-fg-error",
      )}
    >
      {ratio.toFixed(1)} · {level}
    </span>
  );
}

/** Bordered list with dividers, used for token rows. */
export function TokenList({ children, className }: { children: ReactNode; className?: string }) {
  return <ul className={cn("m-0 list-none divide-y divide-line rounded-card border border-line p-0", className)}>{children}</ul>;
}
