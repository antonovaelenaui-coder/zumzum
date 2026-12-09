// Renders component variants named like the Figma variants and dumps computed metrics as JSON into #out.
// Run: npx vite (port 5180), then headless Chrome --dump-dom http://localhost:5180/scripts/audit/
import { createRoot } from "react-dom/client";
import "../../src/styles.css";
import { Button, Badge, Input, Select, Switch, Checkbox, Radio, Card, CardHeader, CardTitle, CardDescription, CardFooter } from "../../src/components/ui";

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
type S = { key: string; comp: string; node: JSX.Element };
const samples: S[] = [];
const add = (comp: string, key: string, node: JSX.Element) => samples.push({ comp, key, node });

for (const v of ["solid", "soft", "outline", "ghost", "link", "liquid"] as const)
  for (const t of ["default", "danger"] as const)
    for (const s of ["sm", "md", "lg", "xl"] as const)
      add("Button", `Variant=${cap(v)}, Tone=${cap(t)}, Size=${s}, State=Default`, <Button variant={v} tone={t} size={s}>Button</Button>);

for (const v of ["soft", "solid", "outline", "liquid"] as const)
  for (const t of ["neutral", "primary", "success", "warning", "error", "info"] as const)
    for (const s of ["sm", "md"] as const)
      add("Badge", `Variant=${cap(v)}, Tone=${cap(t)}, Size=${s}, Mono=False`, <Badge variant={v} tone={t} size={s}>Badge</Badge>);

for (const v of ["outlined", "filled", "underlined", "glass"] as const)
  for (const s of ["sm", "md", "lg"] as const) {
    add("Input", `Variant=${cap(v)}, Size=${s}, State=Default`, <Input variant={v} size={s} label="Label" placeholder="Anna K." hint="Helper text" wrapperClassName="w-80" />);
    add("Select", `Variant=${cap(v)}, Size=${s}, State=Default`, <Select variant={v} size={s} label="Genre" placeholder="Choose a genre" hint="Used for recommendations" wrapperClassName="w-80"><option>Pop</option></Select>);
  }
add("Input", "Variant=Outlined, Size=md, State=Error", <Input label="Label" defaultValue="Anna K." error="Add a domain, like user@example.com" wrapperClassName="w-80" />);
add("Input", "Variant=Outlined, Size=md, State=Read-only", <Input label="Label" defaultValue="Anna K." readOnly hint="Helper text" wrapperClassName="w-80" />);
add("Input", "Variant=Outlined, Size=md, State=Disabled", <Input label="Label" placeholder="Anna K." disabled hint="Helper text" wrapperClassName="w-80" />);

for (const s of ["sm", "md", "lg"] as const)
  for (const t of ["liquid", "primary"] as const) {
    for (const c of [false, true]) {
      add("Switch", `Size=${s}, Tone=${cap(t)}, Checked=${c ? "True" : "False"}, State=Default`, <Switch size={s} tone={t} checked={c} label="Notifications" />);
      add("Radio", `Size=${s}, Tone=${cap(t)}, Checked=${c ? "True" : "False"}, State=Default`, <Radio size={s} tone={t} value="a" name={`r-${s}-${t}-${c}`} defaultChecked={c} label="Option" />);
      add("Checkbox", `Size=${s}, Tone=${cap(t)}, Checked=${c ? "True" : "False"}, State=Default`, <Checkbox size={s} tone={t} defaultChecked={c} label="Accept terms" />);
    }
    add("Checkbox", `Size=${s}, Tone=${cap(t)}, Checked=Indeterminate, State=Default`, <Checkbox size={s} tone={t} indeterminate label="Accept terms" />);
  }

for (const v of ["glass", "solid", "outline", "glow"] as const)
  for (const p of ["sm", "md", "lg"] as const)
    add("Card", `Variant=${cap(v)}, Padding=${p}, State=Default`,
      <Card variant={v} padding={p} className="w-[360px]">
        <CardHeader><CardTitle>Card title</CardTitle><CardDescription>Short description that wraps onto a second line here.</CardDescription></CardHeader>
        <CardFooter><Button fullWidth>Button</Button></CardFooter>
      </Card>);

function rgba(c: string) { return c.replace(/\s+/g, ""); }
function m(el: Element | null, name: string) {
  if (!el) return { n: name, missing: true };
  const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
  const o: Record<string, unknown> = { n: name, w: +r.width.toFixed(1), h: +r.height.toFixed(1) };
  const pad = [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].map(parseFloat);
  if (pad.some(Boolean)) o.pad = pad;
  if (cs.display.includes("flex") && cs.gap !== "normal") o.gap = parseFloat(cs.columnGap) || parseFloat(cs.rowGap) || 0;
  if (cs.borderTopLeftRadius !== "0px") o.r = parseFloat(cs.borderTopLeftRadius);
  if (cs.backgroundColor !== "rgba(0, 0, 0, 0)") o.bg = rgba(cs.backgroundColor);
  if (cs.backgroundImage !== "none") o.bgImg = cs.backgroundImage.slice(0, 40);
  const bw = [cs.borderTopWidth, cs.borderRightWidth, cs.borderBottomWidth, cs.borderLeftWidth].map(parseFloat);
  if (bw.some(Boolean)) { o.bw = bw.every((x) => x === bw[0]) ? bw[0] : bw; o.bc = rgba(cs.borderBottomColor); }
  if (cs.boxShadow !== "none") o.shadow = cs.boxShadow;
  if (cs.backdropFilter && cs.backdropFilter !== "none") o.blur = cs.backdropFilter;
  if (cs.opacity !== "1") o.op = +cs.opacity;
  o.color = rgba(cs.color); o.fs = parseFloat(cs.fontSize); o.fw = cs.fontWeight; o.lh = cs.lineHeight;
  if (cs.letterSpacing !== "normal") o.ls = cs.letterSpacing;
  return o;
}
const q = (root: Element, sel: string) => root.querySelector(sel);
function measure(comp: string, root: Element) {
  const first = root.firstElementChild!;
  switch (comp) {
    case "Button": case "Badge": return [m(first, "root"), m(first.querySelector("svg"), "icon")].filter((x) => !("missing" in x));
    case "Input": case "Select": {
      const field = first.children[1];
      return [m(first, "wrapper"), m(q(first, "label"), "label"), m(field, "field"), m(q(field, "input,select"), "control"), m(q(field, "svg"), "icon"), m(q(first, "p"), "hint")];
    }
    case "Switch": { const track = first.children[0]; return [m(first, "root"), m(track, "track"), m(track.firstElementChild, "thumb"), m(first.children[1]?.firstElementChild ?? null, "label")]; }
    case "Checkbox": { const label = q(first, "label")!; const box = label.children[1]; return [m(label, "row"), m(box, "box"), m(q(box, "svg"), "icon"), m(label.children[2]?.firstElementChild ?? null, "label")]; }
    case "Radio": { const box = first.children[1]; return [m(first, "row"), m(box, "circle"), m(box.firstElementChild, "dot"), m(first.children[2]?.firstElementChild ?? null, "label")]; }
    case "Card": return [m(first, "card"), m(q(first, "h3"), "title"), m(q(first, "p"), "description"), m(q(first, "button"), "button")];
  }
  return [];
}

function App() {
  return <div style={{ display: "flex", flexDirection: "column", gap: 24, padding: 24, alignItems: "flex-start" }}>
    {samples.map((s, i) => <div key={i} data-i={i}>{s.node}</div>)}
  </div>;
}
createRoot(document.getElementById("root")!).render(<App />);
document.fonts.ready.then(() => setTimeout(() => {
  const out: Record<string, Record<string, unknown[]>> = {};
  document.querySelectorAll("[data-i]").forEach((el) => {
    const s = samples[+(el as HTMLElement).dataset.i!];
    (out[s.comp] ??= {})[s.key] = measure(s.comp, el);
  });
  document.getElementById("out")!.textContent = JSON.stringify(out);
  document.getElementById("root")!.remove();
}, 300));
