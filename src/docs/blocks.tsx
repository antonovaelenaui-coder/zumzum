import { useEffect, useState, type ReactNode } from "react";
import { Check, Copy, Sparkles } from "lucide-react";
import { Button } from "../components/ui";
import { cn } from "../lib/cn";

async function copyText(text: string) {
  try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
}

/** Small copy button with a confirmed state. */
export function CopyButton({ text, label = "Copy", icon }: { text: string; label?: string; icon?: ReactNode }) {
  const [done, setDone] = useState(false);
  useEffect(() => { if (!done) return; const t = setTimeout(() => setDone(false), 1400); return () => clearTimeout(t); }, [done]);
  return (
    <Button variant="ghost" size="sm" onClick={async () => setDone(await copyText(text))} iconLeft={done ? <Check /> : icon ?? <Copy />} aria-live="polite">
      {done ? "Copied" : label}
    </Button>
  );
}

export function CodeBlock({ code, className }: { code: string; className?: string }) {
  return (
    <pre className={cn("m-0 overflow-x-auto bg-surface-sunken p-5 font-mono text-[13px] leading-relaxed text-fg", className)}>
      <code>{code.trim()}</code>
    </pre>
  );
}

/** Live preview + code tab + copy, like every commercial docs site. */
export function Example({ children, code, center = true, className }: { children: ReactNode; code: string; center?: boolean; className?: string }) {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  return (
    <div className="overflow-hidden rounded-card border border-line">
      <div className="flex items-center justify-between gap-2 border-b border-line bg-surface-glass px-3 py-2" role="tablist" aria-label="Example view">
        <div className="flex gap-1">
          {(["preview", "code"] as const).map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={cn(
                "h-9 rounded-control px-3 text-sm font-medium capitalize transition-colors",
                tab === t ? "bg-surface-neutral-selected text-fg-inverse" : "text-fg-subtle hover:bg-surface-neutral-hover hover:text-fg",
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <CopyButton text={code.trim()} label="Copy code" />
      </div>
      {tab === "preview" ? (
        <div
          className={cn(
            "relative min-h-40 p-6 sm:p-10 [background-image:radial-gradient(var(--zz-border-neutral)_1px,transparent_1px)] [background-size:16px_16px]",
            center && "flex flex-wrap items-center justify-center gap-4",
            className,
          )}
        >
          {children}
        </div>
      ) : (
        <CodeBlock code={code} />
      )}
    </div>
  );
}

export interface PropRow { name: string; type: string; default?: string; description: string }

export function PropsTable({ rows, variant = "props" }: { rows: PropRow[]; variant?: "props" | "tokens" }) {
  const tokens = variant === "tokens";
  const headers = tokens ? ["Token", "Value", "Description"] : ["Prop", "Type", "Default", "Description"];
  return (
    <>
      {/* Mobile: stacked list, so long names and descriptions stay readable */}
      <ul className="divide-y divide-line rounded-card border border-line md:hidden">
        {rows.map((r) => (
          <li key={r.name} className="flex flex-col gap-1 px-4 py-3 text-sm">
            <span className="break-all font-mono text-[13px] font-medium text-fg">{r.name}</span>
            <span className="font-mono text-[13px] text-fg-info">
              {r.type}
              {!tokens && r.default && <span className="text-fg-subtle"> · default {r.default}</span>}
            </span>
            <span className="text-fg-subtle">{r.description}</span>
          </li>
        ))}
      </ul>
      <div className="hidden overflow-x-auto rounded-card border border-line md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-surface-glass">
            <tr>
              {headers.map((h) => (
                <th key={h} className="border-b border-line-strong px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.06em] text-fg-subtle">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className="align-top">
                <td className="border-b border-line px-4 py-3 font-mono text-[13px] font-medium text-fg">{r.name}</td>
                <td className="border-b border-line px-4 py-3 font-mono text-[13px] text-fg-info">{r.type}</td>
                {!tokens && <td className="border-b border-line px-4 py-3 font-mono text-[13px] text-fg-subtle">{r.default ?? "—"}</td>}
                <td className="border-b border-line px-4 py-3 text-fg-subtle">{r.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export interface DocSection { id: string; title: string; description?: ReactNode; content: ReactNode }

/** Standard page: header, sections, API, a11y, plus right-side "On this page". */
export function DocPage({
  group, title, description, sections, prompt, importLine,
}: { group: string; title: string; description: ReactNode; sections: DocSection[]; prompt?: string; importLine?: string }) {
  const [active, setActive] = useState(sections[0]?.id);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => { const v = entries.filter((e) => e.isIntersecting); if (v[0]) setActive(v[0].target.id); },
      { rootMargin: "-80px 0px -70% 0px" },
    );
    sections.forEach((s) => { const el = document.getElementById(s.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [sections]);

  return (
    <div className="flex gap-12">
      <article className="min-w-0 flex-1 pb-24">
        <header className="flex flex-col gap-4 pb-10">
          <span className="font-mono text-xs uppercase tracking-[0.06em] text-fg-subtle">{group}</span>
          <h1 className="m-0 text-[length:var(--zz-type-h1-size)] font-bold leading-none tracking-[-0.03em] [font-variation-settings:'wdth'_75,'opsz'_96]">{title}</h1>
          <p className="m-0 max-w-[62ch] text-[length:var(--zz-type-paragraph-lg-size)] text-fg-subtle">{description}</p>
          {(prompt || importLine) && (
            <div className="flex flex-wrap gap-2">
              {importLine && <CopyButton text={importLine} label="Copy import" />}
              {prompt && <CopyButton text={prompt} label="Copy prompt" icon={<Sparkles />} />}
            </div>
          )}
        </header>
        <div className="flex flex-col gap-14">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="flex scroll-mt-24 flex-col gap-4">
              <h2 className="m-0 text-2xl font-semibold tracking-[-0.02em]">{s.title}</h2>
              {s.description && <p className="m-0 max-w-[68ch] text-fg-subtle">{s.description}</p>}
              {s.content}
            </section>
          ))}
        </div>
      </article>
      <nav aria-label="On this page" className="sticky top-24 hidden h-fit w-52 shrink-0 xl:block">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.06em] text-fg-subtle">On this page</p>
        <ul className="m-0 flex list-none flex-col gap-1 border-l border-line p-0">
          {sections.map((s) => (
            <li key={s.id}>
              <button
                onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" })}
                className={cn(
                  "-ml-px block w-full border-l-2 py-1.5 pl-4 text-left text-sm transition-colors",
                  active === s.id ? "border-line-primary font-medium text-fg" : "border-transparent text-fg-subtle hover:text-fg",
                )}
              >
                {s.title}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

/** Tiny label used above preview groups. */
export function Label({ children }: { children: ReactNode }) {
  return <span className="w-full text-center font-mono text-xs uppercase tracking-[0.06em] text-fg-subtle">{children}</span>;
}
