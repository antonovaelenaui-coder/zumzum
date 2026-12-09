import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react";
import { cn } from "../../lib/cn";

export type ToastTone = "neutral" | "info" | "success" | "warning" | "error";

export interface ToastOptions {
  title: ReactNode;
  description?: ReactNode;
  tone?: ToastTone;
  /** One short action, e.g. Undo. Closes the toast after it runs. */
  action?: { label: string; onClick: () => void };
  /** ms before it hides by itself. Default 5000. Pass Infinity to keep it until closed. */
  duration?: number;
}

interface ToastItem extends ToastOptions { id: number }
interface ToastApi { toast: (o: ToastOptions) => number; dismiss: (id: number) => void }

const Ctx = createContext<ToastApi | null>(null);

/** Returns `toast({ title, description, tone, action, duration })` and `dismiss(id)`. Needs <ToastProvider> above. */
export function useToast() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useToast must be used inside <ToastProvider>.");
  return c;
}

const icons: Record<ToastTone, { Icon: typeof Info; color: string } | null> = {
  neutral: null,
  info: { Icon: Info, color: "text-fg-info" },
  success: { Icon: CircleCheck, color: "text-fg-success" },
  warning: { Icon: TriangleAlert, color: "text-fg-warning" },
  error: { Icon: CircleAlert, color: "text-fg-error" },
};

/** Put once near the root of the app. Toasts stack at the bottom right (bottom, full width, on mobile). */
export function ToastProvider({ children, max = 3 }: { children: ReactNode; max?: number }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const next = useRef(1);
  const dismiss = useCallback((id: number) => setItems((l) => l.filter((t) => t.id !== id)), []);
  const toast = useCallback((o: ToastOptions) => {
    const id = next.current++;
    setItems((l) => [...l, { ...o, id }].slice(-max));
    return id;
  }, [max]);

  return (
    <Ctx.Provider value={{ toast, dismiss }}>
      {children}
      {createPortal(
        <section
          aria-label="Notifications"
          className={cn(
            "pointer-events-none fixed z-[var(--zz-z-toast)] flex flex-col gap-2",
            "inset-x-gutter bottom-gutter md:inset-x-auto md:right-gutter md:w-[380px]",
          )}
        >
          {/* Polite live region: announced when a toast is added. */}
          <ol role="status" aria-live="polite" className="m-0 flex list-none flex-col gap-2 p-0">
            {items.map((t) => <ToastCard key={t.id} item={t} dismiss={dismiss} />)}
          </ol>
        </section>,
        document.body,
      )}
    </Ctx.Provider>
  );
}

function ToastCard({ item, dismiss }: { item: ToastItem; dismiss: (id: number) => void }) {
  const [paused, setPaused] = useState(false);
  const onClose = useCallback(() => dismiss(item.id), [dismiss, item.id]);
  const duration = item.duration ?? 5000;
  useEffect(() => {
    if (paused || !Number.isFinite(duration)) return;
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [paused, duration, onClose]);
  const tone = icons[item.tone ?? "neutral"];

  return (
    <li
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={cn(
        "pointer-events-auto flex items-start gap-3 rounded-card border border-line bg-surface-raised py-4 pl-6 pr-2.5 text-fg shadow-glow-2 md:pr-4",
        "[animation:zz-toast-in_var(--zz-duration-slow)_var(--zz-easing-liquid)]",
      )}
    >
      {tone && <tone.Icon aria-hidden className={cn("mt-0.5 size-5 shrink-0", tone.color)} />}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="m-0 font-semibold">{item.title}</p>
        {item.description && <p className="m-0 text-sm text-fg-subtle">{item.description}</p>}
      </div>
      {/* Same height as the title line, so the buttons sit on its center line; they overflow it evenly. */}
      <div className="flex h-6 shrink-0 items-center gap-1">
        {item.action && (
          <button
            type="button"
            onClick={() => { item.action!.onClick(); onClose(); }}
            className="h-11 shrink-0 rounded-control px-3 text-sm font-semibold text-fg transition-colors hover:bg-surface-neutral-hover md:h-9"
          >
            {item.action.label}
          </button>
        )}
        <button
          type="button"
          aria-label="Dismiss notification"
          onClick={onClose}
          className="grid size-11 shrink-0 place-items-center rounded-control text-fg-subtle transition-colors hover:bg-surface-neutral-hover hover:text-fg md:size-8 [&_svg]:size-4"
        >
          <X aria-hidden />
        </button>
      </div>
    </li>
  );
}
