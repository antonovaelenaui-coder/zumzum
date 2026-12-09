import { useMemo, useState, type CSSProperties } from "react";
import { Play, Search } from "lucide-react";
import { Button, EmptyState, Input, SegmentedControl } from "../../components/ui";
import { DocPage } from "../blocks";
import { ContrastBadge, Meta, Swatch, TokenList, TokenName } from "../foundations";
import {
  alias, brand, brandGroup, contrast, counts, grounds, layoutTokens, leaf, mapped, mappedGroup, refLabel, typeStyles, utilityFor,
  type MappedToken,
  parseColor,
} from "../tokens";

const p = (text: string) => <p className="m-0 max-w-[68ch] text-fg-subtle">{text}</p>;
const rules = (items: string[]) => (
  <ul className="m-0 flex list-disc flex-col gap-2 pl-5 text-fg-subtle">{items.map((t) => <li key={t}>{t}</li>)}</ul>
);

/* =====================================================================
   Overview
   ===================================================================== */
const layers = [
  { name: "Brand", count: counts.brand, text: "Raw values: color scales, spacing, radius, type sizes, motion. Never used in components directly for color.", example: "--zz-color-acid-400" },
  { name: "Alias", count: counts.alias, text: "Roles for the scales: primary is acid, error is magma, neutral is gray.", example: "--zz-primary-400" },
  { name: "Mapped", count: counts.mapped, text: "What UI uses: surface, text, icon, border, elevation. One value for light, one for dark.", example: "--zz-surface-primary" },
  { name: "Responsive", count: counts.responsive, text: "Type styles and layout tokens with a mobile and a desktop value.", example: "--zz-type-h1-size" },
];

function Chain({ token }: { token: MappedToken }) {
  return (
    <div className="flex flex-col gap-3">
      {(["light", "dark"] as const).map((mode) => {
        const v = token[mode];
        const steps = [...(v.chain ?? []).slice().reverse(), token.path];
        return (
          <div key={mode} className="flex flex-col gap-2 rounded-card border border-line bg-surface-raised p-4">
            <div className="flex items-center gap-3">
              <Swatch value={String(v.value)} ground={grounds[mode].page} className="size-8 shrink-0" />
              <span className="font-mono text-xs uppercase tracking-[0.06em] text-fg-subtle">{mode}</span>
              <Meta className="ml-auto">{String(v.value)}</Meta>
            </div>
            <ol className="m-0 flex list-none flex-wrap items-center gap-x-2 gap-y-1 p-0 font-mono text-[13px]">
              {steps.map((s, i) => (
                <li key={s} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden className="text-fg-subtle">→</span>}
                  <span className={i === steps.length - 1 ? "font-medium text-fg" : "text-fg-subtle"}>{s}</span>
                </li>
              ))}
            </ol>
          </div>
        );
      })}
    </div>
  );
}

interface FlatToken { name: string; layer: string; value: string; swatches?: string[] }
/** Values that can be drawn as a swatch: plain colors and gradients. */
const paintable = (...vs: Array<string | number | number[]>) =>
  vs.map(String).filter((v) => parseColor(v) || /gradient\(/.test(v));

const allTokens: FlatToken[] = [
  ...brand.map((t) => ({ name: t.name, layer: "Brand", value: Array.isArray(t.value) ? `cubic-bezier(${t.value.join(", ")})` : String(t.value), swatches: t.name.endsWith("-stops") ? [`conic-gradient(${t.value})`] : paintable(t.value) })),
  ...alias.map((t) => ({ name: t.name, layer: "Alias", value: `${refLabel(t.ref)} · ${t.value}`, swatches: paintable(t.value) })),
  ...mapped.map((t) => ({ name: t.name, layer: "Mapped", value: `light ${t.light.value} · dark ${t.dark.value}`, swatches: paintable(t.light.value, t.dark.value) })),
  ...layoutTokens.map((t) => ({ name: t.name, layer: "Responsive", value: `mobile ${t.mobile.value} · desktop ${t.desktop.value}` })),
  ...typeStyles.map((t) => ({ name: `--zz-type-${t.key}-size`, layer: "Responsive", value: `mobile ${t.mobile["text-size"]} · desktop ${t.desktop["text-size"]}` })),
];

const layerOptions = ["All", "Brand", "Alias", "Mapped", "Responsive"].map((l) => ({ value: l.toLowerCase(), label: l }));

function AllTokens() {
  const [q, setQ] = useState("");
  const [layer, setLayer] = useState("all");
  const found = useMemo(() => {
    const s = q.trim().toLowerCase();
    return allTokens.filter((t) => (layer === "all" || t.layer.toLowerCase() === layer) && (!s || t.name.includes(s) || t.value.toLowerCase().includes(s)));
  }, [q, layer]);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <Input aria-label="Search tokens" placeholder="Search by name or value: surface, acid, 16px…" iconLeft={<Search />} value={q} onChange={(e) => setQ(e.target.value)} wrapperClassName="flex-1" />
        {/* Compact and full width on mobile so all five layers fit at 375px. */}
        <SegmentedControl aria-label="Layer" size="sm" fullWidth className="md:hidden" value={layer} onValueChange={setLayer} options={layerOptions} />
        <SegmentedControl aria-label="Layer" className="max-md:hidden" value={layer} onValueChange={setLayer} options={layerOptions} />
      </div>
      <Meta aria-live="polite">{found.length} tokens</Meta>
      {found.length === 0 ? (
        <EmptyState size="sm" bordered icon={<Search />} title={`No tokens match “${q}”`} description="Try a part of the name, like “border” or “space”." />
      ) : (
        <TokenList className="max-h-[560px] overflow-y-auto">
          {found.map((t) => (
            <li key={t.name} className="flex flex-col gap-1 px-4 py-3 md:flex-row md:items-center md:gap-4">
              <span className="w-24 shrink-0 font-mono text-xs uppercase tracking-[0.06em] text-fg-subtle">{t.layer}</span>
              <TokenName name={t.name} className="md:w-80 md:shrink-0" />
              <span className="flex min-w-0 items-center gap-3">
                {t.swatches && t.swatches.length > 0 && (
                  <span aria-hidden className="flex shrink-0 -space-x-1.5">
                    {t.swatches.map((c, i) => (
                      <span key={i} className="size-5 rounded-full border border-line-strong" style={{ background: c }} />
                    ))}
                  </span>
                )}
                <Meta className="min-w-0 break-words">{t.value}</Meta>
              </span>
            </li>
          ))}
        </TokenList>
      )}
    </div>
  );
}

export function FoundationsOverviewPage() {
  const example = mapped.find((t) => t.name === "--zz-surface-primary")!;
  return (
    <DocPage
      group="Foundations"
      title="Tokens"
      description={`Every color, size and motion value in ZumZum is a token: a CSS variable named --zz-*. ${counts.brand + counts.alias + counts.mapped + counts.responsive} of them, in four layers.`}
      sections={[
        {
          id: "layers", title: "Four layers",
          description: "Each layer points to the one before it. Change a brand value and everything that uses it follows.",
          content: (
            <ol className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2 xl:grid-cols-4">
              {layers.map((l, i) => (
                <li key={l.name} className="flex flex-col gap-2 rounded-card border border-line bg-surface-raised p-5">
                  <span className="font-mono text-xs uppercase tracking-[0.06em] text-fg-subtle">{i + 1} · {l.count} tokens</span>
                  <span className="text-xl font-semibold">{l.name}</span>
                  <span className="text-sm text-fg-subtle">{l.text}</span>
                  <Meta className="mt-auto pt-2">{l.example}</Meta>
                </li>
              ))}
            </ol>
          ),
        },
        {
          id: "chain", title: "One token, end to end",
          description: "--zz-surface-primary is the fill of a solid button. In light it's near-black, in dark it's acid green.",
          content: <Chain token={example} />,
        },
        {
          id: "naming", title: "Naming",
          content: (
            <>
              {p("--zz-{group}-{role}-{state}. Group says where it goes, role says what it means, state is optional.")}
              <TokenList>
                {[["--zz-surface-primary-hover", "surface · primary · hover"], ["--zz-text-neutral-subtle", "text · neutral · subtle"], ["--zz-border-error-subtle", "border · error · subtle"], ["--zz-space-16", "brand spacing · 16px"]].map(([n, d]) => (
                  <li key={n} className="flex flex-col gap-1 px-4 py-3 md:flex-row md:items-center md:justify-between"><TokenName name={n} /><Meta>{d}</Meta></li>
                ))}
              </TokenList>
            </>
          ),
        },
        {
          id: "rules", title: "Rules",
          content: rules([
            "Components use mapped tokens for color and brand tokens for spacing, size, radius and type. Never a hex value.",
            "There are no component tokens. Component sizes are fixed variants (Button 36 / 44 / 56 / 64), not tokens.",
            "If a value is missing, add a token instead of hard-coding it.",
            "In Tailwind, use the bridge utilities from src/styles.css: bg-surface-raised, text-fg-subtle, border-line, rounded-card, shadow-glow-2.",
          ]),
        },
        { id: "all", title: "All tokens", description: "Search the whole set. Click a name to copy var(--zz-…).", content: <AllTokens /> },
      ]}
    />
  );
}

/* =====================================================================
   Colors
   ===================================================================== */
function SemanticRow({ t }: { t: MappedToken }) {
  const util = utilityFor(t.name);
  return (
    <li className="flex flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:gap-4">
      <div className="flex shrink-0 gap-2">
        {(["light", "dark"] as const).map((m) => (
          <Swatch key={m} value={String(t[m].value)} ground={grounds[m].page} className="h-10 w-14" />
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <TokenName name={t.name} />
        {t.description && <span className="text-sm text-fg-subtle">{t.description}</span>}
      </div>
      <div className="flex shrink-0 flex-col gap-0.5 md:w-56 md:items-end md:text-right">
        {util && <Meta className="text-fg">{util}</Meta>}
        <Meta>{refLabel(t.light.ref)} / {refLabel(t.dark.ref)}</Meta>
      </div>
    </li>
  );
}

const semanticGroups = [
  { id: "surface", title: "Surface", text: "Backgrounds: page, cards, fills of buttons and status areas." },
  { id: "text", title: "Text", text: "Body text, secondary text, text on colored fills, status text." },
  { id: "icon", title: "Icon", text: "Same roles as text, for icons." },
  { id: "border", title: "Border", text: "Dividers, field outlines, focus ring, status borders." },
];

const scales = ["acid", "ion", "magma", "ember", "volt", "mint", "gray", "ink", "pearl"];

function ContrastTable() {
  const texts = mappedGroup("text");
  return (
    <div className="overflow-x-auto rounded-card border border-line">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead className="bg-surface-glass">
          <tr>
            {["Text token", "Light · page", "Light · card", "Dark · page", "Dark · card"].map((h) => (
              <th key={h} className="border-b border-line-strong px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.06em] text-fg-subtle">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {texts.filter((t) => !/on-color|on-status|inverse/.test(t.name)).map((t) => (
            <tr key={t.name}>
              <td className="border-b border-line px-4 py-3"><TokenName name={t.name} /></td>
              {(["light", "dark"] as const).flatMap((m) => (["page", "raised"] as const).map((g) => (
                <td key={m + g} className="border-b border-line px-4 py-3"><ContrastBadge exempt={t.name.endsWith("disabled")} ratio={contrast(String(t[m].value), grounds[m][g])} /></td>
              )))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ColorsPage() {
  const roles = ["primary", "secondary", "tertiary", "information", "success", "warning", "error", "neutral", "neutral-light", "neutral-dark"];
  return (
    <DocPage
      group="Foundations"
      title="Colors"
      description="Semantic colors for UI, each with a light and a dark value. Behind them sit nine color scales and five liquid accents."
      sections={[
        ...semanticGroups.map((g) => ({
          id: g.id, title: g.title, description: `${g.text} Left chip: light theme, right chip: dark theme.`,
          content: <TokenList>{mappedGroup(g.id).map((t) => <SemanticRow key={t.name} t={t} />)}</TokenList>,
        })),
        {
          id: "contrast", title: "Text contrast",
          description: "Every text token against the page and card backgrounds, in both themes. Body text needs 4.5:1 (WCAG AA). Disabled text is exempt.",
          content: <ContrastTable />,
        },
        {
          id: "roles", title: "Roles",
          description: "Alias tokens give each scale a job. Components never name a scale directly: primary, not acid.",
          content: (
            <TokenList>
              {roles.map((r) => {
                const src = alias.find((a) => a.path === `alias.${r}.500`)!;
                const steps = alias.filter((a) => a.path.startsWith(`alias.${r}.`));
                return (
                  <li key={r} className="flex flex-col gap-2 px-4 py-3 md:flex-row md:items-center md:gap-4">
                    <span className="w-36 shrink-0 font-medium">{r}</span>
                    <Meta className="w-28 shrink-0">→ {refLabel(src.ref).split(".")[0]}</Meta>
                    <div className="flex h-6 min-w-0 flex-1 overflow-hidden rounded-[var(--zz-radius-xs)] border border-line">
                      {steps.map((s) => <span key={s.path} className="flex-1" style={{ background: s.value }} title={`${s.name} ${s.value}`} />)}
                    </div>
                  </li>
                );
              })}
            </TokenList>
          ),
        },
        {
          id: "palette", title: "Palette",
          description: "Brand scales. Six liquids go from 50 to 900; neutrals (gray, ink, pearl) from 25 to 975. Click a step to copy it.",
          content: (
            <div className="flex flex-col gap-6">
              {scales.map((s) => (
                <div key={s} className="flex flex-col gap-2">
                  <span className="font-medium capitalize">{s}</span>
                  <ul className="m-0 grid list-none grid-cols-5 gap-2 p-0 sm:grid-cols-7 md:grid-cols-10 xl:grid-cols-13">
                    {brandGroup(`color.${s}`).map((t) => (
                      <li key={t.name} className="flex min-w-0 flex-col gap-1">
                        <Swatch value={String(t.value)} className="h-12 w-full" />
                        <span className="text-xs font-medium">{leaf(t.path)}</span>
                        <Meta className="truncate text-[11px]">{String(t.value)}</Meta>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ),
        },
        {
          id: "liquid", title: "Liquid accents and gradients",
          description: "The 400 step of each liquid scale. Decorative: use them for gradients, glow and the liquid tone, never for text.",
          content: (
            <div className="flex flex-col gap-4">
              <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-5">
                {alias.filter((a) => a.path.startsWith("alias.liquid.")).map((a) => (
                  <li key={a.name} className="flex flex-col gap-1.5">
                    <Swatch value={a.value} className="h-16 w-full" />
                    <TokenName name={a.name} />
                    <Meta>{a.value}</Meta>
                  </li>
                ))}
              </ul>
              <TokenList>
                {brandGroup("gradient").filter((g) => g.type === "gradient" && !g.path.endsWith("conic")).map((g) => (
                  <li key={g.name} className="flex flex-col gap-2 px-4 py-3">
                    <span className="block h-10 rounded-[var(--zz-radius-sm)]" style={{ background: String(g.value) }} />
                    <div className="flex flex-col gap-0.5 md:flex-row md:items-center md:justify-between"><TokenName name={g.name} /><Meta>{g.description}</Meta></div>
                  </li>
                ))}
              </TokenList>
              <div className="flex flex-col gap-4 rounded-card border border-line p-4 md:flex-row md:items-center">
                <span aria-hidden className="zz-conic size-16 shrink-0 rounded-full" />
                <div className="flex min-w-0 flex-col gap-1">
                  <span className="font-medium">Spinning ring</span>
                  <TokenName name="--zz-gradient-conic-stops" />
                  <span className="text-sm text-fg-subtle">
                    Colors only, so it can turn. On the element: conic-gradient(from var(--zz-angle), var(--zz-gradient-conic-stops)) with animation zz-spin, or just the zz-conic class.
                    --zz-gradient-conic is the same ring, standing still.
                  </span>
                </div>
              </div>
            </div>
          ),
        },
      ]}
    />
  );
}

/* =====================================================================
   Typography
   ===================================================================== */
const sampleText: Record<string, string> = {
  hero: "zumzum", h1: "Liquid by default", h2: "Glow, not shadow", h3: "Fluid on every screen", h4: "Primary first",
  h5: "Settings and billing", h6: "Notifications", "paragraph-lg": "Lead text that opens a page or a section.",
  "paragraph-md": "Body text. Never below 16px, so it stays readable on phones.", "paragraph-sm": "Secondary text in cards, tables and hints.",
  caption: "Captions, timestamps and small print.", label: "Mono label · token name",
};

export function TypographyPage() {
  const families = brandGroup("font.family");
  return (
    <DocPage
      group="Foundations"
      title="Typography"
      description="Two families and one responsive scale. Every style has a mobile size (below 768px) and a desktop size. Resize the window to see them switch."
      sections={[
        {
          id: "families", title: "Families",
          content: (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {families.map((f) => (
                <div key={f.name} className="flex flex-col gap-3 rounded-card border border-line bg-surface-raised p-5">
                  <span className="text-5xl leading-none" style={{ fontFamily: `var(${f.name})` }}>Aa Zz 0123</span>
                  <span className="font-medium">{String(f.value).split(",")[0].replace(/"/g, "")}</span>
                  <TokenName name={f.name} />
                  {f.description && <Meta>{f.description}</Meta>}
                </div>
              ))}
            </div>
          ),
        },
        {
          id: "scale", title: "Type scale",
          description: "Shown at the size for the current screen. Use the --zz-type-{style}-* variables or the h1–h6 elements.",
          content: (
            <TokenList>
              {typeStyles.map((s) => {
                const v = (k: string) => `var(--zz-type-${s.key}-${k})`;
                const style: CSSProperties = {
                  fontFamily: v("family"), fontSize: v("size"), lineHeight: v("line-height"), fontWeight: v("weight") as unknown as number,
                  letterSpacing: v("tracking"), fontVariationSettings: `'wdth' ${v("width")}`,
                };
                return (
                  // Hero gets its own full-width line under the label: at 240px the word needs the whole row.
                  <li key={s.key} className={`flex flex-col gap-3 px-4 py-4 md:gap-6 ${s.key === "hero" ? "" : "md:flex-row md:items-baseline"}`}>
                    <div className="flex shrink-0 flex-col gap-0.5 md:w-48">
                      <span className="font-medium">{s.key}</span>
                      <Meta>{s.mobile["text-size"]} → {s.desktop["text-size"]} · {s.weight}</Meta>
                      <Meta>line {s.desktop["line-height"]}{s.tracking ? ` · ${s.tracking}` : ""}</Meta>
                    </div>
                    <span
                      className={`min-w-0 overflow-hidden whitespace-nowrap ${s.key === "hero" ? "zz-liquid-text" : ""} ${s.key === "label" ? "uppercase" : ""}`}
                      style={style}
                    >
                      {sampleText[s.key] ?? s.key}
                    </span>
                  </li>
                );
              })}
            </TokenList>
          ),
        },
        {
          id: "weights", title: "Weights and tracking",
          content: (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <TokenList>
                {brandGroup("font.weight").map((w) => (
                  <li key={w.name} className="flex items-center justify-between gap-3 px-4 py-3">
                    <span className="text-xl" style={{ fontWeight: Number(w.value) }}>{leaf(w.path)} · {String(w.value)}</span>
                    <TokenName name={w.name} />
                  </li>
                ))}
              </TokenList>
              <TokenList>
                {brandGroup("font.tracking").map((t) => (
                  <li key={t.name} className="flex flex-col gap-1 px-4 py-3">
                    <span className="text-xl" style={{ letterSpacing: String(t.value) }}>Tracking {String(t.value)}</span>
                    <div className="flex flex-wrap items-center justify-between gap-2"><TokenName name={t.name} />{t.description && <Meta>{t.description}</Meta>}</div>
                  </li>
                ))}
              </TokenList>
            </div>
          ),
        },
      ]}
    />
  );
}

/* =====================================================================
   Spacing
   ===================================================================== */
export function SpacingPage() {
  return (
    <DocPage
      group="Foundations"
      title="Spacing"
      description="A 4px scale for padding, gaps and margins. Steps get further apart as they grow, so the choice is always obvious."
      sections={[
        {
          id: "scale", title: "Spacing scale",
          content: (
            <TokenList>
              {brandGroup("spacing").filter((t) => t.value !== "0px").map((t) => (
                <li key={t.name} className="flex flex-col gap-2 px-4 py-3 md:flex-row md:items-center md:gap-4">
                  <div className="flex items-center gap-3 md:w-72 md:shrink-0">
                    <span className="w-12 shrink-0 font-mono text-sm tabular-nums">{String(t.value)}</span>
                    <TokenName name={t.name} />
                  </div>
                  <span className="block h-4 max-w-full rounded-[var(--zz-radius-xs)] bg-surface-primary" style={{ width: String(t.value) }} />
                  {t.description && <Meta className="md:ml-auto">{t.description}</Meta>}
                </li>
              ))}
            </TokenList>
          ),
        },
        {
          id: "icons", title: "Icon sizes",
          description: "Lucide icons at 16, 20 and 24px. Component sizes pick one; you rarely set it by hand.",
          content: (
            <div className="flex flex-wrap gap-3">
              {brandGroup("size").map((t) => (
                <div key={t.name} className="flex flex-1 flex-col items-center gap-2 rounded-card border border-line bg-surface-raised p-5">
                  <Play aria-hidden style={{ width: String(t.value), height: String(t.value) }} />
                  <TokenName name={t.name} />
                  <Meta>{String(t.value)}</Meta>
                </div>
              ))}
            </div>
          ),
        },
        {
          id: "usage", title: "Usage",
          content: rules([
            "Inside components: 4–12 between an icon and its label, 12–24 for padding.",
            "Between blocks in a section use gap-stack (32 → 48px); between sections use gap-section (64 → 128px). See Layout.",
            "28 is an in-between step only for Button lg padding.",
          ]),
        },
      ]}
    />
  );
}

/* =====================================================================
   Shape
   ===================================================================== */
const shapeModes = [
  { mode: "pill", control: "full", chip: "full", card: "xl · 32px" },
  { mode: "soft", control: "12px", chip: "sm · 8px", card: "lg · 24px" },
  { mode: "sharp", control: "xs · 4px", chip: "xs · 4px", card: "sm · 8px" },
];

export function ShapePage() {
  return (
    <DocPage
      group="Foundations"
      title="Shape"
      description="Radius and border widths. Components don't pick a radius: they ask for control, chip or card, and the theme decides how round that is."
      sections={[
        {
          id: "modes", title: "Shape modes",
          description: "Set data-radius on <html>: pill (default), soft or sharp. Each preview below sets it on its own box.",
          content: (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {shapeModes.map((m) => (
                <div key={m.mode} data-radius={m.mode} className="flex flex-col gap-4 rounded-card border border-line bg-surface-raised p-5">
                  <span className="font-mono text-xs uppercase tracking-[0.06em] text-fg-subtle">data-radius="{m.mode}"</span>
                  <div className="flex flex-wrap items-center gap-2">
                    <Button size="sm">Button</Button>
                    <span className="inline-flex h-6 items-center rounded-chip bg-surface-neutral px-2 text-xs font-medium">Chip</span>
                  </div>
                  <div className="h-16 rounded-card border border-line-strong bg-surface-neutral" />
                  <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                    <dt className="font-mono text-fg-subtle">control</dt><dd className="m-0">{m.control}</dd>
                    <dt className="font-mono text-fg-subtle">chip</dt><dd className="m-0">{m.chip}</dd>
                    <dt className="font-mono text-fg-subtle">card</dt><dd className="m-0">{m.card}</dd>
                  </dl>
                </div>
              ))}
            </div>
          ),
        },
        {
          id: "radius", title: "Radius scale",
          content: (
            <ul className="m-0 grid list-none grid-cols-2 gap-x-3 gap-y-5 p-0 sm:grid-cols-4">
              {brandGroup("radius").map((t) => (
                <li key={t.name} className="flex flex-col gap-2">
                  <span className="block h-24 w-full border-2 border-line-primary bg-surface-neutral" style={{ borderRadius: String(t.value) }} />
                  <span className="text-sm font-medium">{leaf(t.path)} · {String(t.value)}</span>
                  <TokenName name={t.name} />
                </li>
              ))}
            </ul>
          ),
        },
        {
          id: "borders", title: "Border widths",
          content: (
            <TokenList>
              {brandGroup("border-width").map((t) => (
                <li key={t.name} className="flex flex-col gap-2 px-4 py-3 md:flex-row md:items-center md:gap-4">
                  <span className="block h-10 w-24 shrink-0 rounded-[var(--zz-radius-sm)] border-solid border-line-primary" style={{ borderWidth: String(t.value) }} />
                  <TokenName name={t.name} />
                  <Meta className="md:ml-auto">{String(t.value)}{t.description ? ` · ${t.description}` : ""}</Meta>
                </li>
              ))}
            </TokenList>
          ),
        },
      ]}
    />
  );
}

/* =====================================================================
   Elevation and effects
   ===================================================================== */
export function ElevationPage() {
  return (
    <DocPage
      group="Foundations"
      title="Elevation and effects"
      description="Depth in ZumZum is light, not shadow. Higher layers glow in liquid colors; in dark mode they glow brighter. Switch the theme in the header to compare."
      sections={[
        {
          id: "elevation", title: "Elevation",
          content: (
            <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-8 p-6 sm:grid-cols-2 md:p-10 xl:grid-cols-3">
              {mappedGroup("elevation").map((t) => (
                <li key={t.name} className="flex flex-col gap-3">
                  <span className="grid h-28 place-items-center rounded-card bg-surface-raised text-2xl font-semibold" style={{ boxShadow: `var(${t.name})` }}>{leaf(t.path)}</span>
                  <TokenName name={t.name} />
                  <Meta>{t.description}{utilityFor(t.name) ? ` · ${utilityFor(t.name)}` : ""}</Meta>
                </li>
              ))}
            </ul>
          ),
        },
        {
          id: "glow", title: "Glow setting",
          description: "data-glow on <html> tunes elevation for the whole product: off keeps only the soft level 1 for calm products, max turns the glow up for launch pages. Try it with Off / Soft / Max in the header.",
          content: rules([
            "off: levels 2 and 3 become level 1, the action glow is removed.",
            "soft (default): the values above.",
            "max: stronger magma and ion glow on levels 2 and 3.",
          ]),
        },
        {
          id: "blur", title: "Blur",
          description: "Backdrop blur for glass. The bigger the surface, the stronger the blur.",
          content: (
            <div className="relative overflow-hidden rounded-card border border-line p-4 md:p-6">
              <div aria-hidden className="absolute inset-0 zz-liquid opacity-80" />
              <ul className="relative m-0 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-4">
                {brandGroup("blur").map((t) => (
                  <li key={t.name} className="flex flex-col gap-1 rounded-card border border-line bg-surface-glass p-4" style={{ backdropFilter: `blur(var(${t.name}))`, WebkitBackdropFilter: `blur(var(${t.name}))` }}>
                    <span className="font-semibold">{leaf(t.path)} · {String(t.value)}</span>
                    <TokenName name={t.name} />
                    <Meta className="text-fg">{t.description}</Meta>
                  </li>
                ))}
              </ul>
            </div>
          ),
        },
        {
          id: "opacity", title: "Opacity and effects",
          content: (
            <TokenList>
              {[...brandGroup("opacity").map((t) => ({ name: t.name, value: String(t.value), d: leaf(t.path) === "disabled" ? "Disabled controls" : "Muted content" })),
                ...mappedGroup("effect").map((t) => ({ name: t.name, value: `${t.light.value} / ${t.dark.value}`, d: t.description ?? "" }))].map((t) => (
                <li key={t.name} className="flex flex-col gap-1 px-4 py-3 md:flex-row md:items-center md:gap-4">
                  <TokenName name={t.name} className="md:w-80 md:shrink-0" />
                  <Meta>{t.value}</Meta>
                  <span className="text-sm text-fg-subtle md:ml-auto">{t.d}</span>
                </li>
              ))}
            </TokenList>
          ),
        },
      ]}
    />
  );
}

/* =====================================================================
   Motion
   ===================================================================== */
function EasingCurve({ v }: { v: number[] }) {
  const [x1, y1, x2, y2] = v;
  return (
    <svg viewBox="-6 -66 112 178" className="h-24 w-16 shrink-0 overflow-visible" aria-hidden>
      <path d="M0 100 L100 0" className="stroke-line" strokeWidth="1" strokeDasharray="3 3" fill="none" />
      <path d={`M0 100 C${x1 * 100} ${100 - y1 * 100} ${x2 * 100} ${100 - y2 * 100} 100 0`} className="stroke-fg" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function MotionPage() {
  const [on, setOn] = useState(false);
  const durations = brandGroup("duration");
  return (
    <DocPage
      group="Foundations"
      title="Motion"
      description="Short and soft for UI, slow and endless for ambient liquid. Everything respects prefers-reduced-motion: transitions become instant and loops stop."
      sections={[
        {
          id: "demo", title: "Try it",
          description: "Each dot moves with its token's duration and easing.",
          content: (
            <div className="flex flex-col gap-4 rounded-card border border-line bg-surface-raised p-5">
              <Button size="sm" variant="outline" iconLeft={<Play />} onClick={() => setOn((x) => !x)} className="self-start">{on ? "Back" : "Play"}</Button>
              {[...durations.slice(0, 3).map((d) => ({ label: `${leaf(d.path)} · ${d.value}`, dur: `var(${d.name})`, ease: "var(--zz-easing-liquid)" })),
                ...brandGroup("easing").filter((e) => leaf(e.path) !== "linear").map((e) => ({ label: `${leaf(e.path)} easing`, dur: "600ms", ease: `var(${e.name})` }))].map((r) => (
                <div key={r.label} className="flex flex-col gap-1">
                  <Meta>{r.label}</Meta>
                  <div className="relative h-6 rounded-full bg-surface-neutral">
                    <span
                      className="absolute top-1 left-1 size-4 rounded-full bg-surface-primary"
                      // Travel 75% of the track, so the squish overshoot stays inside it.
                      style={{ left: on ? "75%" : "4px", transition: `left ${r.dur} ${r.ease}` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ),
        },
        {
          id: "durations", title: "Durations",
          content: (
            <TokenList>
              {durations.map((t) => (
                <li key={t.name} className="flex flex-col gap-1 px-4 py-3 md:flex-row md:items-center md:gap-4">
                  <span className="w-16 shrink-0 font-mono text-sm tabular-nums">{String(t.value)}</span>
                  <TokenName name={t.name} />
                  <span className="text-sm text-fg-subtle md:ml-auto">{t.description}</span>
                </li>
              ))}
            </TokenList>
          ),
        },
        {
          id: "easing", title: "Easing",
          content: (
            <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2">
              {brandGroup("easing").map((t) => (
                <li key={t.name} className="flex items-center gap-4 rounded-card border border-line bg-surface-raised p-4">
                  <EasingCurve v={t.value as number[]} />
                  <div className="flex min-w-0 flex-col gap-1">
                    <span className="font-medium capitalize">{leaf(t.path)}</span>
                    <TokenName name={t.name} />
                    <Meta>{(t.value as number[]).join(", ")}</Meta>
                    <span className="text-sm text-fg-subtle">{t.description}</span>
                  </div>
                </li>
              ))}
            </ul>
          ),
        },
        {
          id: "usage", title: "Usage",
          content: rules([
            "Color and opacity: fast. Hover and press: base. Switches, sliding indicators, panels: slow.",
            "liquid for most transitions, squish for things you press or toggle, standard for plain movement.",
            "Ambient loops (gradient flow, glow ring, blobs) are decoration only and stop with reduced motion.",
          ]),
        },
      ]}
    />
  );
}
