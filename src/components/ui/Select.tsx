import {
  Children, forwardRef, isValidElement, useEffect, useId, useMemo, useRef, useState,
  type ButtonHTMLAttributes, type KeyboardEvent, type ReactElement, type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown, CircleAlert } from "lucide-react";
import { cn } from "../../lib/cn";
import { portalRoot, useFloating } from "./floating";
import { fieldPadX, fieldSizes, fieldVariants, type InputSize, type InputVariant } from "./Input";

export interface SelectOption {
  value: string;
  label: ReactNode;
  /** Second line under the label. */
  description?: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
}
export interface SelectGroup { label: ReactNode; options: SelectOption[] }

export interface SelectProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value" | "defaultValue" | "onChange"> {
  /** Same variants as Input. */
  variant?: InputVariant;
  size?: InputSize;
  label?: ReactNode;
  /** Shown in placeholder color while nothing is chosen. */
  placeholder?: string;
  hint?: ReactNode;
  /** Error message. Red border, icon, aria-invalid. */
  error?: ReactNode;
  /** Options as data. Or pass <option> / <optgroup> children. */
  options?: Array<SelectOption | SelectGroup>;
  /** Shown when the list is empty. */
  emptyMessage?: ReactNode;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Form field name. A hidden input carries the value. */
  name?: string;
  /** Class for the outer wrapper. */
  wrapperClassName?: string;
}

type Row =
  | { kind: "option"; option: SelectOption; index: number }
  | { kind: "group"; label: ReactNode }
  | { kind: "divider" };

/** Reads <option> and <optgroup> children into the same shape as `options`. */
function fromChildren(children: ReactNode): Array<SelectOption | SelectGroup> {
  const toOption = (el: ReactElement<{ value?: string; children?: ReactNode; disabled?: boolean }>): SelectOption => ({
    value: String(el.props.value ?? ""), label: el.props.children, disabled: el.props.disabled,
  });
  return Children.toArray(children).flatMap((c): Array<SelectOption | SelectGroup> => {
    if (!isValidElement<{ label?: ReactNode; value?: string; children?: ReactNode; disabled?: boolean }>(c)) return [];
    if (c.type === "optgroup") {
      return [{ label: c.props.label, options: Children.toArray(c.props.children).filter(isValidElement).map((o) => toOption(o as ReactElement<{ value?: string; children?: ReactNode; disabled?: boolean }>)) }];
    }
    return c.type === "option" ? [toOption(c)] : [];
  });
}

const optionSizes: Record<InputSize, string> = {
  sm: "min-h-8 px-2 py-1 gap-2 text-sm [&_svg]:size-4",
  md: "min-h-10 p-2 gap-2 text-base [&_svg]:size-5",
  lg: "min-h-12 px-3 py-2 gap-3 text-lg [&_svg]:size-5",
};

/** Field-styled select with a ZumZum menu. Keyboard: arrows, Home/End, Enter/Space, Esc, type-ahead. */
export const Select = forwardRef<HTMLButtonElement, SelectProps>(function Select(
  {
    variant = "outlined", size = "md", label, placeholder, hint, error, options, emptyMessage = "Nothing to choose from",
    value, defaultValue, onValueChange, name, disabled, id, className, wrapperClassName, children, onKeyDown, ...rest
  },
  ref,
) {
  const autoId = useId();
  const triggerId = id ?? autoId;
  const labelId = `${triggerId}-label`;
  const listId = `${triggerId}-list`;
  const hintId = hint ? `${triggerId}-hint` : undefined;
  const errorId = error ? `${triggerId}-error` : undefined;
  const invalid = Boolean(error);

  const [inner, setInner] = useState(defaultValue ?? "");
  const current = value ?? inner;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const wrapRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const floating = useFloating(open, fieldRef, listRef, { matchWidth: true });
  const typed = useRef({ text: "", at: 0 });

  const { rows, flat } = useMemo(() => {
    const items = options ?? fromChildren(children);
    const rows: Row[] = [];
    const flat: SelectOption[] = [];
    items.forEach((item, i) => {
      if ("options" in item) {
        if (i > 0) rows.push({ kind: "divider" });
        rows.push({ kind: "group", label: item.label });
        item.options.forEach((o) => { rows.push({ kind: "option", option: o, index: flat.length }); flat.push(o); });
      } else {
        rows.push({ kind: "option", option: item, index: flat.length });
        flat.push(item);
      }
    });
    return { rows, flat };
  }, [options, children]);

  const selected = flat.find((o) => o.value === current);
  const optionId = (i: number) => `${triggerId}-opt-${i}`;

  const choose = (i: number) => {
    const o = flat[i];
    if (!o || o.disabled) return;
    if (value === undefined) setInner(o.value);
    onValueChange?.(o.value);
    setOpen(false);
  };
  const step = (from: number, dir: 1 | -1) => {
    for (let k = 1; k <= flat.length; k++) {
      const i = (from + dir * k + flat.length) % flat.length;
      if (!flat[i].disabled) return i;
    }
    return from;
  };
  const openMenu = (at?: number) => {
    const sel = flat.findIndex((o) => o.value === current);
    setActive(at ?? (sel >= 0 ? sel : step(-1, 1)));
    setOpen(true);
  };

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { const t = e.target as Node; if (!wrapRef.current?.contains(t) && !listRef.current?.contains(t)) setOpen(false); };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Keep the active option in view.
  useEffect(() => {
    if (open && active >= 0) document.getElementById(optionId(active))?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const typeahead = (key: string) => {
    const now = Date.now();
    typed.current = { text: (now - typed.current.at > 600 ? "" : typed.current.text) + key.toLowerCase(), at: now };
    const start = open ? active : flat.findIndex((o) => o.value === current);
    const order = flat.map((_, k) => (start + 1 + k) % flat.length);
    const hit = order.find((i) => !flat[i].disabled && (typeof flat[i].label === "string" ? flat[i].label as string : flat[i].value).toLowerCase().startsWith(typed.current.text));
    if (hit === undefined) return;
    if (open) setActive(hit); else choose(hit);
  };

  const handleKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || !flat.length) return;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) { e.preventDefault(); openMenu(); }
      else if (e.key.length === 1 && !e.metaKey && !e.ctrlKey) typeahead(e.key);
      return;
    }
    const moves: Record<string, () => number> = {
      ArrowDown: () => step(active, 1),
      ArrowUp: () => step(active, -1),
      Home: () => step(-1, 1),
      End: () => step(flat.length, -1),
    };
    if (moves[e.key]) { e.preventDefault(); setActive(moves[e.key]()); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(active); }
    else if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
    else if (e.key === "Tab") setOpen(false);
    else if (e.key.length === 1 && !e.metaKey && !e.ctrlKey) typeahead(e.key);
  };

  return (
    <div ref={wrapRef} className={cn("relative flex flex-col gap-2", disabled && "opacity-40", wrapperClassName)}>
      {label && <label id={labelId} htmlFor={triggerId} className="text-sm font-semibold text-fg">{label}</label>}
      <div
        ref={fieldRef}
        className={cn(
          "relative flex items-center text-fg transition-[border-color,box-shadow,background-color] duration-[var(--zz-duration-base)] ease-liquid",
          fieldSizes[size],
          fieldVariants[variant],
          invalid && "!border-line-error focus-within:!shadow-none focus-within:ring-line-error/20",
          disabled && "cursor-not-allowed",
        )}
      >
        <button
          ref={ref}
          id={triggerId}
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open && active >= 0 ? optionId(active) : undefined}
          aria-labelledby={label ? `${labelId} ${triggerId}` : undefined}
          aria-invalid={invalid || undefined}
          aria-describedby={cn(errorId, hintId) || undefined}
          disabled={disabled}
          onClick={() => (open ? setOpen(false) : openMenu())}
          onKeyDown={handleKey}
          className={cn(
            "flex h-full min-w-0 flex-1 cursor-pointer items-center gap-2 bg-transparent text-left outline-none disabled:cursor-not-allowed",
            variant === "underlined" ? "" : fieldPadX[size],
            className,
          )}
          {...rest}
        >
          {selected?.icon && <span aria-hidden className="flex text-fg-subtle">{selected.icon}</span>}
          <span className={cn("min-w-0 flex-1 truncate", !selected && "text-fg-placeholder")}>
            {selected ? selected.label : placeholder ?? " "}
          </span>
          {invalid && <CircleAlert aria-hidden className="shrink-0 text-fg-error" />}
          <ChevronDown aria-hidden className={cn("shrink-0 text-fg-subtle transition-transform duration-[var(--zz-duration-base)] ease-liquid", open && "rotate-180")} />
        </button>
        {name && <input type="hidden" name={name} value={current} />}
        {createPortal(<div
          ref={listRef}
          id={listId}
          role="listbox"
          aria-labelledby={label ? labelId : undefined}
          aria-label={label ? undefined : rest["aria-label"]}
          hidden={!open}
          style={floating.style}
          className={cn(
            "z-[300] flex max-h-80 flex-col gap-0.5 overflow-y-auto",
            "rounded-[var(--zz-radius-lg)] border border-line bg-surface-raised p-1 shadow-glow-2",
          )}
        >
          {flat.length === 0 && <p className="m-0 px-2 py-3 text-sm text-fg-subtle">{emptyMessage}</p>}
          {rows.map((r, k) => {
            if (r.kind === "divider") return <div key={`d${k}`} role="separator" className="py-1"><div className="h-px bg-line" /></div>;
            if (r.kind === "group") {
              return (
                <div key={`g${k}`} role="presentation" className="px-2 pb-1 pt-2 font-mono text-xs font-medium uppercase leading-[var(--zz-type-label-line-height)] tracking-[0.06em] text-fg-subtle">
                  {r.label}
                </div>
              );
            }
            const { option: o, index: i } = r;
            const isSel = o.value === current;
            return (
              <div
                key={o.value}
                id={optionId(i)}
                role="option"
                aria-selected={isSel}
                aria-disabled={o.disabled || undefined}
                onPointerMove={() => !o.disabled && setActive(i)}
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => choose(i)}
                className={cn(
                  "flex shrink-0 cursor-pointer items-center rounded-[var(--zz-radius-md)] text-fg",
                  optionSizes[size],
                  active === i && !o.disabled && "bg-surface-neutral",
                  o.disabled && "cursor-not-allowed opacity-40",
                )}
              >
                {o.icon && <span aria-hidden className="flex text-fg-subtle">{o.icon}</span>}
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className={cn(isSel && "font-medium")}>{o.label}</span>
                  {o.description && <span className="text-sm leading-[21px] text-fg-subtle">{o.description}</span>}
                </span>
                {isSel && <Check aria-hidden className="shrink-0 text-fg" />}
              </div>
            );
          })}
        </div>, portalRoot(wrapRef.current))}
      </div>

      {error ? (
        <p id={errorId} className="m-0 flex items-center gap-1 text-sm text-fg-error">
          <CircleAlert aria-hidden className="size-4 shrink-0" />
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="m-0 text-sm text-fg-subtle">{hint}</p>
      ) : null}
    </div>
  );
});
