import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { Badge, Button } from "../components/ui";
import { cn } from "../lib/cn";
import { nav } from "./nav";
import type { Glow, Radius, Settings } from "./settings";

function Segmented<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: T[]; onChange: (v: T) => void }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex items-center gap-1 rounded-control bg-surface-neutral p-1">
      {options.map((o) => (
        <button
          key={o}
          role="radio"
          aria-checked={value === o}
          onClick={() => onChange(o)}
          className={cn(
            "h-8 rounded-control px-2.5 text-xs font-medium capitalize transition-colors",
            value === o ? "bg-surface-raised text-fg shadow-glow-1" : "text-fg-subtle hover:text-fg",
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export function SettingsBar({ s, set, className }: { s: Settings; set: (p: Partial<Settings>) => void; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <span className="sr-only">Preview settings</span>
      <Segmented<Radius> label="Radius" value={s.radius} options={["pill", "soft", "sharp"]} onChange={(radius) => set({ radius })} />
      <Segmented<Glow> label="Glow" value={s.glow} options={["off", "soft", "max"]} onChange={(glow) => set({ glow })} />
      <Button
        variant="outline"
        size="sm"
        iconOnly
        aria-label={s.theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        onClick={() => set({ theme: s.theme === "dark" ? "light" : "dark" })}
      >
        {s.theme === "dark" ? <Sun /> : <Moon />}
      </Button>
    </div>
  );
}

/**
 * Liquid marker next to the current page. When the page changes it flows to the new item:
 * the leading edge moves first and the trailing edge catches up, so it stretches like a drop.
 */
function useNavIndicator(route: string) {
  const navRef = useRef<HTMLElement>(null);
  const prev = useRef<{ top: number; bottom: number } | null>(null);
  const [style, setStyle] = useState<CSSProperties>({ opacity: 0 });

  useLayoutEffect(() => {
    const place = (animate: boolean) => {
      const nav = navRef.current;
      const link = nav?.querySelector<HTMLElement>('[aria-current="page"]');
      if (!nav || !link) { setStyle({ opacity: 0 }); prev.current = null; return; }
      const inset = 8; // the marker is shorter than the item
      const top = link.offsetTop + inset;
      const bottom = nav.offsetHeight - (link.offsetTop + link.offsetHeight) + inset;
      const p = prev.current;
      const down = !!p && top > p.top;
      const lead = "var(--zz-duration-base) var(--zz-easing-liquid)";
      const trail = "var(--zz-duration-slow) var(--zz-easing-liquid) 80ms";
      setStyle({
        top, bottom, opacity: 1,
        transition: animate && p ? (down ? `bottom ${lead}, top ${trail}` : `top ${lead}, bottom ${trail}`) : "none",
      });
      prev.current = { top, bottom };
    };
    place(true);
    const onResize = () => place(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [route]);

  return { navRef, style };
}

function Sidebar({ route, onNavigate }: { route: string; onNavigate?: () => void }) {
  const { navRef, style } = useNavIndicator(route);
  return (
    <nav ref={navRef} aria-label="Documentation" className="relative flex flex-col gap-6">
      <span aria-hidden className="zz-conic pointer-events-none absolute left-0 w-[3px] rounded-full shadow-glow-2" style={style} />
      {nav.map((g) => (
        <div key={g.title} className="flex flex-col gap-1">
          <p className="m-0 mb-1 px-3 font-mono text-xs uppercase tracking-[0.06em] text-fg-subtle">{g.title}</p>
          {g.items.map((i) =>
            i.soon ? (
              <span key={i.id} className="flex h-9 items-center justify-between rounded-control px-3 text-sm text-fg-disabled" aria-disabled="true">
                {i.title}
                <Badge size="sm" mono>Soon</Badge>
              </span>
            ) : (
              <a
                key={i.id}
                href={`#/${i.id}`}
                onClick={onNavigate}
                aria-current={route === i.id ? "page" : undefined}
                className={cn(
                  "flex h-9 items-center justify-between rounded-control px-3 text-sm no-underline transition-colors",
                  route === i.id ? "font-semibold text-fg" : "font-medium text-fg-subtle hover:bg-surface-neutral-hover hover:text-fg",
                )}
              >
                {i.title}
              </a>
            ),
          )}
        </div>
      ))}
    </nav>
  );
}

export function Layout({ route, s, set, children }: { route: string; s: Settings; set: (p: Partial<Settings>) => void; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <div className="min-h-screen">
      {/* Liquid background */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <i className="absolute -right-[10vmax] -top-[18vmax] size-[44vmax] rounded-full bg-volt opacity-[calc(var(--zz-effect-blob-opacity)*0.7)] blur-[80px]" />
        <i className="absolute -bottom-[20vmax] left-[10vw] size-[36vmax] rounded-full bg-magma opacity-[calc(var(--zz-effect-blob-opacity)*0.5)] blur-[80px]" />
      </div>

      <header className="sticky top-0 z-[200] border-b border-line zz-glass !shadow-none">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-4 px-4 md:px-8">
          <Button variant="ghost" size="md" iconOnly className="lg:hidden" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <Menu />
          </Button>
          <a href="#/introduction" className="group flex items-center gap-2 rounded-control text-xl font-bold tracking-[-0.04em] text-fg no-underline">
            <span aria-hidden className="zz-conic size-6 rounded-full" />
            {/* On hover or keyboard focus the wordmark fills with the flowing liquid gradient. */}
            <span className="relative">
              zumzum
              <span
                aria-hidden
                className="zz-liquid-text absolute inset-0 opacity-0 transition-opacity duration-[var(--zz-duration-slow)] ease-liquid group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                zumzum
              </span>
            </span>
            <Badge size="sm" mono className="ml-1 hidden sm:inline-flex">v0.1</Badge>
          </a>
          <nav aria-label="Main" className="ml-6 hidden items-center gap-1 md:flex">
            {[["Docs", "#/introduction"], ["Components", "#/button"]].map(([t, h]) => (
              <a key={t} href={h} className="rounded-control px-3 py-2 text-sm font-medium text-fg-subtle no-underline hover:bg-surface-neutral-hover hover:text-fg">{t}</a>
            ))}
            <a
              href="https://www.figma.com/community/file/1711601563874679434/zumzum-ui-liquid-glowing-design-system"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-control px-3 py-2 text-sm font-medium text-fg-subtle no-underline hover:bg-surface-neutral-hover hover:text-fg"
            >
              Figma<ArrowUpRight aria-hidden className="size-4" /><span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href="https://github.com/antonovaelenaui-coder/zumzum"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-control px-3 py-2 text-sm font-medium text-fg-subtle no-underline hover:bg-surface-neutral-hover hover:text-fg"
            >
              GitHub<ArrowUpRight aria-hidden className="size-4" /><span className="sr-only"> (opens in a new tab)</span>
            </a>
          </nav>
          <SettingsBar s={s} set={set} className="ml-auto hidden xl:flex" />
        </div>
      </header>

      <div className="mx-auto flex max-w-[1440px] gap-10 px-4 md:px-8">
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-60 shrink-0 overflow-y-auto py-8 pr-2 lg:block">
          <Sidebar route={route} />
        </aside>
        <main className="min-w-0 flex-1 pt-10">
          <SettingsBar s={s} set={set} className="mb-8 xl:hidden" />
          {children}
        </main>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-[400] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button aria-label="Close menu" className="absolute inset-0 bg-surface-overlay" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-[min(320px,85vw)] flex-col gap-6 overflow-y-auto bg-surface-raised p-4 shadow-glow-3">
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold tracking-[-0.04em]">zumzum</span>
              <Button variant="ghost" iconOnly aria-label="Close menu" onClick={() => setOpen(false)}><X /></Button>
            </div>
            <Sidebar route={route} onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
