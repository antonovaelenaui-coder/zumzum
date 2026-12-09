// Builds tokens/tokens.css, tokens/tokens.data.js (token browser) and tokens/tokens.data.json (docs site) from tokens/tokens.json.
// No dependencies. Run: node scripts/build-tokens.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = JSON.parse(readFileSync(join(root, "tokens/tokens.json"), "utf8"));
const PREFIX = "zz";

const isToken = (n) => n && typeof n === "object" && "$value" in n;
const get = (path) => path.split(".").reduce((n, k) => n?.[k], src);

// CSS variable name for a token path
function varName(path) {
  const p = path.split(".");
  const layer = p.shift();
  if (layer === "brand") {
    const group = p.shift();
    if (group === "color") {
      if (p[0] === "white-and-black") p.shift();
      return `--${PREFIX}-color-${p.join("-")}`;
    }
    if (group === "font") {
      const kind = p.shift();
      if (kind === "family") return `--${PREFIX}-font-${p.join("-")}`;
      if (kind === "tracking") return `--${PREFIX}-tracking-${p.join("-")}`;
      return `--${PREFIX}-font-${kind}-${p.join("-")}`;
    }
    const rename = { spacing: "space", "z-index": "z" };
    return `--${PREFIX}-${rename[group] || group}-${p.join("-")}`;
  }
  return `--${PREFIX}-${p.join("-").replaceAll("/", "-")}`;
}

const REF = /^\{([^}]+)\}$/;
function cssValue(v, type) {
  if (typeof v === "string" && REF.test(v)) return `var(${varName(v.match(REF)[1])})`;
  if (type === "cubicBezier") return `cubic-bezier(${v.join(", ")})`;
  return String(v);
}
function resolve(v) {
  const chain = [];
  while (typeof v === "string" && REF.test(v)) {
    const path = v.match(REF)[1];
    chain.push(path);
    v = get(path).$value;
  }
  return { value: v, chain };
}

// Walk a layer and collect tokens with their paths
function walk(node, path, out) {
  if (isToken(node)) return out.push({ path, token: node });
  for (const [k, child] of Object.entries(node)) if (!k.startsWith("$")) walk(child, path ? `${path}.${k}` : k, out);
  return out;
}

const base = [], light = [], dark = [], mobile = [], desktop = [];
const data = { brand: [], alias: [], mapped: [], responsive: [], component: [] };

for (const { path, token } of walk(src.brand, "brand", [])) {
  base.push(`  ${varName(path)}: ${cssValue(token.$value, token.$type)};`);
  data.brand.push({ path, name: varName(path), type: token.$type, value: token.$value, description: token.$description });
}
for (const { path, token } of walk(src.alias, "alias", [])) {
  base.push(`  ${varName(path)}: ${cssValue(token.$value)};`);
  const r = resolve(token.$value);
  data.alias.push({ path, name: varName(path), ref: token.$value, value: r.value });
}
for (const { path, token } of walk(src.mapped, "mapped", [])) {
  const name = varName(path);
  light.push(`  ${name}: ${cssValue(token.$value.light)};`);
  dark.push(`  ${name}: ${cssValue(token.$value.dark)};`);
  const l = resolve(token.$value.light), d = resolve(token.$value.dark);
  data.mapped.push({ path, name, type: token.$type, description: token.$description,
    light: { ref: token.$value.light, value: l.value, chain: l.chain },
    dark: { ref: token.$value.dark, value: d.value, chain: d.chain } });
}
for (const { path, token } of walk(src.responsive, "responsive", [])) {
  const key = path.split(".").pop();
  if (token.$type !== "typography") {
    // Layout tokens: one value per mode, e.g. --zz-layout-gutter.
    const name = `--${PREFIX}-${path.split(".").slice(1).join("-")}`;
    mobile.push(`  ${name}: ${cssValue(token.$value.mobile)};`);
    desktop.push(`  ${name}: ${cssValue(token.$value.desktop)};`);
    data.responsive.push({ path, key, name, type: token.$type, description: token.$description,
      desktop: { ref: token.$value.desktop, value: resolve(token.$value.desktop).value },
      mobile: { ref: token.$value.mobile, value: resolve(token.$value.mobile).value } });
    continue;
  }
  const v = token.$value;
  const n = (s) => `--${PREFIX}-type-${key}-${s}`;
  for (const [prop, val] of [["family", v["font-family"]], ["weight", v["font-weight"]], ["width", v["font-width"]], ["tracking", v["letter-spacing"]]])
    base.push(`  ${n(prop)}: ${cssValue(val)};`);
  for (const [list, bp] of [[mobile, "mobile"], [desktop, "desktop"]]) {
    list.push(`  ${n("size")}: ${v[bp]["text-size"]};`);
    list.push(`  ${n("line-height")}: ${v[bp]["line-height"]};`);
    list.push(`  ${n("paragraph-spacing")}: ${v[bp]["paragraph-spacing"]};`);
  }
  data.responsive.push({ path, key, description: token.$description, desktop: v.desktop, mobile: v.mobile,
    family: resolve(v["font-family"]).value, weight: resolve(v["font-weight"]).value,
    width: resolve(v["font-width"]).value, tracking: resolve(v["letter-spacing"]).value });
}

// Component tokens. Size tokens have one value per mode (sm/md/lg/xl): md is the
// default on :root, the others apply under [data-<component>-size="<mode>"].
const SIZE_MODES = ["sm", "md", "lg", "xl"];
const compBase = [], compModes = {};
for (const [cname, cnode] of Object.entries(src.component || {})) {
  for (const { path, token } of walk(cnode, `component.${cname}`, [])) {
    const name = varName(path);
    const v = token.$value;
    const sized = v && typeof v === "object" && !Array.isArray(v) && "md" in v;
    if (sized) {
      compBase.push(`  ${name}: ${cssValue(v.md)};`);
      for (const mode of SIZE_MODES) if (mode !== "md") {
        const sel = `[data-${cname}-size="${mode}"]`;
        (compModes[sel] ||= []).push(`  ${name}: ${cssValue(v[mode])};`);
      }
      data.component.push({ path, name, type: token.$type, description: token.$description,
        modes: Object.fromEntries(SIZE_MODES.map((m) => [m, { ref: v[m], value: resolve(v[m]).value }])) });
    } else {
      compBase.push(`  ${name}: ${cssValue(v)};`);
      const r = resolve(v);
      data.component.push({ path, name, type: token.$type, description: token.$description, ref: v, chain: r.chain });
    }
  }
}

const css = `/* ZumZum UI tokens. Generated from tokens/tokens.json by scripts/build-tokens.mjs. Do not edit by hand. */
@property --${PREFIX}-angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; }

/* Brand + alias + responsive (mobile-first) + mapped (light) */
:root {
${base.join("\n")}
${mobile.join("\n")}
${light.join("\n")}
  color-scheme: light;
}

/* Responsive: desktop type and layout from md breakpoint */
@media (min-width: 768px) {
  :root {
${desktop.map((l) => "  " + l).join("\n")}
  }
}

/* Mapped: dark (system preference) */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
${dark.map((l) => "  " + l).join("\n")}
    color-scheme: dark;
  }
}

/* Mapped: dark (forced) */
:root[data-theme="dark"] {
${dark.join("\n")}
  color-scheme: dark;
}
`;

const compCss = `
/* Component tokens (md size by default) */
:root {
${compBase.join("\n")}
}
${Object.entries(compModes).map(([sel, lines]) => `${sel} {\n${lines.join("\n")}\n}`).join("\n")}
`;

writeFileSync(join(root, "tokens/tokens.css"), css + compCss);
writeFileSync(join(root, "tokens/tokens.data.js"),
  `/* Generated by scripts/build-tokens.mjs. Do not edit by hand. */\nwindow.ZZ_TOKENS = ${JSON.stringify(data)};\n`);
// Same data as an importable module for the docs site (Foundations pages).
writeFileSync(join(root, "tokens/tokens.data.json"), JSON.stringify(data, null, 1) + "\n");
console.log(`tokens.css: ${base.length + light.length} vars (+${dark.length} dark overrides). brand ${data.brand.length}, alias ${data.alias.length}, mapped ${data.mapped.length}, responsive ${data.responsive.length}, component ${data.component.length}.`);
