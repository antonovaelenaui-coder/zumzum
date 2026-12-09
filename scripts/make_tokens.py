"""Assembles zumzum/tokens/tokens.json (DTCG-style) from generated scales + hand-picked values."""
import json, sys

scales = json.load(open(sys.argv[1]))
OUT = sys.argv[2]

def t(value, type_, desc=None):
    d = {"$value": value, "$type": type_}
    if desc: d["$description"] = desc
    return d

def ref(path):
    return "{" + path + "}"

# ---------------- BRAND: raw values only ----------------
color = {}
for hue, steps in scales.items():
    color[hue] = {s: t(h, "color") for s, h in steps.items()}
color["white-and-black"] = {
    "white": t("#FFFFFF", "color"),
    "black": t("#07060B", "color", "Tinted near-black, the dark page ground"),
}
alpha_steps = [4, 8, 12, 16, 24, 32, 48, 56, 64, 80, 90]
color["white-alpha"] = {str(a): t("rgba(255, 255, 255, %s)" % (a / 100), "color") for a in alpha_steps}
color["black-alpha"] = {str(a): t("rgba(7, 6, 11, %s)" % (a / 100), "color") for a in alpha_steps}

L = {k: scales[k]["400"] for k in ("ion", "acid", "ember", "magma", "volt")}
brand = {
    "color": color,
    "gradient": {
        "zumzum": t("linear-gradient(100deg, %s, %s 25%%, %s 50%%, %s 75%%, %s)" % (L["ion"], L["acid"], L["ember"], L["magma"], L["ion"]), "gradient", "Signature liquid flow: ion, acid, ember, magma"),
        "aurora": t("linear-gradient(100deg, %s, %s 50%%, %s)" % (L["volt"], L["ion"], L["acid"]), "gradient", "Cold flow: volt, ion, acid"),
        "magma": t("linear-gradient(100deg, %s, %s)" % (L["ember"], L["magma"]), "gradient", "Hot flow: ember, magma"),
        # A var() inside a token is resolved on :root, so a token can't carry the spin angle.
        # The colors live in conic-stops; the element adds the angle:
        # conic-gradient(from var(--zz-angle), var(--zz-gradient-conic-stops)) + animation: zz-spin.
        "conic": t("conic-gradient(%s, %s, %s, %s, %s, %s)" % (L["ion"], L["acid"], L["ember"], L["magma"], L["volt"], L["ion"]), "gradient", "Static conic ring. To spin it, use conic-stops with --zz-angle"),
        "conic-stops": t("%s, %s, %s, %s, %s, %s" % (L["ion"], L["acid"], L["ember"], L["magma"], L["volt"], L["ion"]), "gradientStops", "Colors of the spinning ring: conic-gradient(from var(--zz-angle), var(--zz-gradient-conic-stops))"),
    },
    "font": {
        "family": {
            "display": t('"Bricolage Grotesque", "Helvetica Neue", Arial, sans-serif', "fontFamily", "Variable: weight 200-800, width 75-100, optical size 12-96"),
            "mono": t('"Geist Mono", ui-monospace, "SF Mono", Menlo, monospace', "fontFamily", "Labels, tokens, numbers"),
        },
        "weight": {
            "light": t(300, "fontWeight"), "regular": t(400, "fontWeight"), "medium": t(500, "fontWeight"),
            "semibold": t(600, "fontWeight"), "bold": t(700, "fontWeight"), "extrabold": t(800, "fontWeight"),
        },
        "width": {
            "condensed": t(75, "number", "wdth axis: squeezed display"),
            "normal": t(100, "number", "wdth axis: default"),
        },
        "size": {str(v): t("%dpx" % v, "dimension") for v in [12, 14, 16, 18, 20, 24, 28, 32, 40, 48, 64, 88, 240]},
        "tracking": {
            "tighter": t("-0.03em", "dimension", "Headings 24+"),
            "tight": t("-0.015em", "dimension", "Hero and display"),
            "normal": t("0em", "dimension", "Body"),
            "wide": t("0.06em", "dimension", "Mono uppercase labels"),
        },
    },
    "spacing": {str(v): t("%dpx" % v, "dimension") for v in [0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128]},
    "radius": {
        "none": t("0px", "dimension"), "xs": t("4px", "dimension"), "sm": t("8px", "dimension"),
        "md": t("16px", "dimension"), "lg": t("24px", "dimension"), "xl": t("32px", "dimension"),
        "full": t("9999px", "dimension", "Pills and circles: every button"),
    },
    "border-width": {
        "hairline": t("1px", "dimension"), "glow": t("1.5px", "dimension", "Conic glow ring"), "focus": t("2px", "dimension"),
    },
    "blur": {
        "sm": t("8px", "dimension", "Chips on pictures"), "md": t("16px", "dimension", "Glass buttons"),
        "lg": t("24px", "dimension", "Glass panels"), "xl": t("80px", "dimension", "Background liquid blobs"),
    },
    "size": {
        "icon-sm": t("16px", "dimension"), "icon-md": t("20px", "dimension"), "icon-lg": t("24px", "dimension"),
    },
    "opacity": {
        "disabled": t(0.4, "number"), "muted": t(0.6, "number"),
    },
    "duration": {
        "fast": t("150ms", "duration", "Color, opacity"), "base": t("240ms", "duration", "Hover, press"),
        "slow": t("300ms", "duration", "Switches, sliding ink"),
        "ambient-spin": t("6s", "duration", "Glow ring rotation"), "ambient-flow": t("8s", "duration", "Gradient flow"),
        "ambient-drift": t("24s", "duration", "Background blobs"),
    },
    "easing": {
        "liquid": t([0.22, 1, 0.36, 1], "cubicBezier", "Soft, long stop: most transitions"),
        "squish": t([0.34, 1.56, 0.64, 1], "cubicBezier", "Overshoot: press, toggles"),
        "standard": t([0.4, 0, 0.2, 1], "cubicBezier", "Neutral UI movement"),
        "linear": t([0, 0, 1, 1], "cubicBezier", "Loops"),
    },
    "z-index": {k: t(v, "number") for k, v in [("base", 0), ("raised", 10), ("dropdown", 100), ("sticky", 200), ("overlay", 300), ("modal", 400), ("toast", 500), ("tooltip", 600)]},
    "breakpoint": {k: t("%dpx" % v, "dimension") for k, v in [("sm", 375), ("md", 768), ("lg", 1280), ("xl", 1440)]},
    "container": {
        "narrow": t("720px", "dimension", "Max content width for reading: articles, forms, settings"),
        "default": t("1200px", "dimension", "Max content width for most pages"),
        "wide": t("1440px", "dimension", "Max content width for dashboards and full-bleed layouts"),
    },
}
# Intermediate spacing step outside the main 4/8/12/16/24/32 rhythm (Button lg padding).
brand["spacing"]["28"] = t("28px", "dimension", "Intermediate step: Button lg padding")
brand["spacing"] = dict(sorted(brand["spacing"].items(), key=lambda kv: int(kv[0])))

# ---------------- ALIAS: semantic groups -> brand hues (single mode) ----------------
alias_map = {
    "primary": "acid", "secondary": "ion", "tertiary": "magma",
    "information": "volt", "success": "mint", "warning": "ember", "error": "magma",
    "neutral": "gray", "neutral-light": "pearl", "neutral-dark": "ink",
}
alias = {}
for group, hue in alias_map.items():
    alias[group] = {s: t(ref("brand.color.%s.%s" % (hue, s)), "color") for s in scales[hue]}
alias["foundations"] = {
    "white": t(ref("brand.color.white-and-black.white"), "color"),
    "black": t(ref("brand.color.white-and-black.black"), "color"),
}
alias["glass-light"] = {a: t(ref("brand.color.white-alpha.%s" % a), "color") for a in color["white-alpha"]}
alias["glass-dark"] = {a: t(ref("brand.color.black-alpha.%s" % a), "color") for a in color["black-alpha"]}
alias["liquid"] = {h: t(ref("brand.color.%s.400" % h), "color") for h in ("ion", "acid", "ember", "magma", "volt")}

# ---------------- MAPPED: what components use, light + dark ----------------
def m(light, dark, desc=None, type_="color"):
    d = {"$type": type_, "$value": {"light": light, "dark": dark}}
    if desc: d["$description"] = desc
    return d
A = lambda p: ref("alias." + p)

def status(group, lb, db):
    """Status fills. lb/db = bold step in light/dark. Light hovers go darker, dark hovers go lighter."""
    step = lambda base, d: str(int(base) + d)
    S = lambda v: A(group + "." + v)
    return {
        "subtle": m(S("50"), S("900"), "Tinted background for alerts and badges"),
        "subtle/hover": m(S("100"), S("800")),
        "subtle/pressed": m(S("200"), S("700")),
        "bold": m(S(lb), S(db), "Solid fill"),
        "bold/hover": m(S(step(lb, 100)), S(step(db, -100))),
        "bold/pressed": m(S(step(lb, 200)), S(step(db, 100))),
    }

mapped = {
    "surface": {
        "page": m(A("neutral.100"), A("foundations.black"), "Page ground"),
        "raised": m(A("foundations.white"), A("neutral.975"), "Solid cards, popovers"),
        "sunken": m(A("neutral.400"), A("glass-dark.48"), "Wells, code blocks"),
        "glass": m(A("glass-light.56"), A("glass-light.4"), "Translucent panels"),
        "glass-strong": m(A("glass-light.80"), A("glass-light.8"), "Glass buttons, inputs"),
        "overlay": m(A("glass-dark.48"), A("glass-dark.64"), "Modal backdrop"),
        "primary": m(A("foundations.black"), A("primary.400"), "Main action"),
        "primary/hover": m(A("neutral.950"), A("primary.300")),
        "primary/pressed": m(A("neutral.900"), A("primary.500")),
        "secondary": m(A("glass-light.80"), A("glass-light.8"), "Glass action"),
        "secondary/hover": m(A("glass-light.90"), A("glass-light.12")),
        "secondary/pressed": m(A("glass-light.64"), A("glass-light.16")),
        "neutral": m(A("glass-dark.4"), A("glass-light.8"), "Chips, subtle fills"),
        "neutral/hover": m(A("glass-dark.8"), A("glass-light.12")),
        "neutral/pressed": m(A("glass-dark.12"), A("glass-light.16")),
        "neutral/selected": m(A("foundations.black"), A("neutral.50"), "Selected chip"),
        "disabled": m(A("neutral.400"), A("neutral.950")),
        "error": status("error", "500", "400"),
        "success": status("success", "700", "400"),
        "warning": status("warning", "600", "400"),
        "information": status("information", "500", "300"),
    },
    "text": {
        "neutral": m(A("foundations.black"), A("neutral.50"), "Main text"),
        "neutral/subtle": m(A("neutral.800"), A("neutral.700"), "Secondary text"),
        "placeholder": m(A("neutral.800"), A("neutral.700")),
        "disabled": m(A("neutral.700"), A("neutral.800")),
        "primary": m(A("primary.700"), A("primary.400"), "Brand-colored text"),
        "primary/on-color": m(A("primary.400"), A("foundations.black"), "Text on surface/primary"),
        "neutral/on-color": m(A("foundations.black"), A("foundations.black"), "Text on liquid colors and gradients"),
        "neutral/inverse": m(A("neutral.50"), A("foundations.black"), "Text on surface/neutral/selected"),
        "on-status": m(A("foundations.white"), A("foundations.black"), "Text on status bold fills (error, success, warning, information)"),
        "error": m(A("error.700"), A("error.300")),
        "success": m(A("success.700"), A("success.300")),
        "warning": m(A("warning.700"), A("warning.300")),
        "information": m(A("information.600"), A("information.300"), "Links"),
    },
    "icon": {
        "neutral": m(A("foundations.black"), A("neutral.50")),
        "neutral/subtle": m(A("neutral.800"), A("neutral.700")),
        "disabled": m(A("neutral.700"), A("neutral.800")),
        "primary": m(A("primary.700"), A("primary.400")),
        "primary/on-color": m(A("primary.400"), A("foundations.black")),
        "neutral/on-color": m(A("foundations.black"), A("foundations.black")),
        "error": m(A("error.600"), A("error.300")),
        "success": m(A("success.700"), A("success.300")),
        "warning": m(A("warning.600"), A("warning.300")),
        "information": m(A("information.500"), A("information.300")),
},
    "border": {
        "neutral": m(A("glass-dark.12"), A("glass-light.12"), "Hairlines, card edges"),
        "neutral/strong": m(A("glass-dark.24"), A("glass-light.24"), "Inputs, glass buttons"),
        "neutral/hover": m(A("neutral.800"), A("neutral.700")),
        "focus": m(A("information.500"), A("primary.400"), "Focus ring"),
        "primary": m(A("primary.700"), A("primary.400"), "Outline badges, active indicators"),
        "disabled": m(A("glass-dark.8"), A("glass-light.8")),
        "error": m(A("error.600"), A("error.400")),
        "success": m(A("success.600"), A("success.400")),
        "warning": m(A("warning.600"), A("warning.400")),
        "information": m(A("information.500"), A("information.300")),
        "error/subtle": m(A("error.200"), A("error.800"), "Edge for subtle status fills"),
        "success/subtle": m(A("success.200"), A("success.800"), "Edge for subtle status fills"),
        "warning/subtle": m(A("warning.200"), A("warning.800"), "Edge for subtle status fills"),
        "information/subtle": m(A("information.200"), A("information.800"), "Edge for subtle status fills"),
    },
    "typography": {
        "hero": m(A("foundations.black"), A("neutral.50"), "Fallback color; hero normally uses gradient/wordmark"),
        "heading": m(A("foundations.black"), A("neutral.50")),
        "body": m(A("foundations.black"), A("neutral.50")),
        "caption": m(A("neutral.800"), A("neutral.700")),
        "placeholder": m(A("neutral.800"), A("neutral.700")),
        "on-color": m(A("foundations.black"), A("foundations.black"), "Any text on liquid colors"),
    },
    "gradient": {
        "wordmark": m(ref("brand.gradient.zumzum"), ref("brand.gradient.zumzum"), "Hero word, liquid text", "gradient"),
        "accent": m(ref("brand.gradient.aurora"), ref("brand.gradient.aurora"), "Switches, sliders, progress", "gradient"),
    },
    "elevation": {
        "0": m("none", "none", "Flat", "shadow"),
        "1": m("0 4px 16px rgba(7, 6, 11, 0.08)", "0 0 16px rgba(255, 255, 255, 0.06)", "Glass panels, cards", "shadow"),
        "2": m("0 8px 32px rgba(255, 77, 141, 0.22), 0 2px 8px rgba(7, 6, 11, 0.08)", "0 0 24px rgba(255, 77, 141, 0.35), 0 0 64px rgba(255, 77, 141, 0.15)", "Dropdowns, focused fields: magma glow", "shadow"),
        "3": m("0 16px 64px rgba(52, 231, 255, 0.35), 0 8px 24px rgba(255, 77, 141, 0.25)", "0 0 32px rgba(52, 231, 255, 0.45), 0 0 96px rgba(200, 255, 46, 0.25)", "Modals, toasts, hero objects: ion + acid glow", "shadow"),
        "action": m("0 8px 24px rgba(7, 6, 11, 0.25)", "0 0 24px rgba(200, 255, 46, 0.45), 0 0 64px rgba(200, 255, 46, 0.2)", "Primary button hover", "shadow"),
    },
    "effect": {
        "blob-opacity": m(0.38, 0.32, "Background liquid blobs", "number"),
        "grain-opacity": m(0.06, 0.09, "Noise overlay", "number"),
        "highlight": m("rgba(255, 255, 255, 0.9)", "rgba(255, 255, 255, 0.18)", "Inner top edge of glass", "color"),
    },
}

# ---------------- RESPONSIVE: typography per breakpoint ----------------
def ty(desk, mob, lh, ps, weight, width, tracking, family="display", desc=None):
    d = {"$type": "typography", "$value": {
        "desktop": {"text-size": "%dpx" % desk, "line-height": lh, "paragraph-spacing": "%dpx" % ps},
        "mobile": {"text-size": "%dpx" % mob, "line-height": lh, "paragraph-spacing": "%dpx" % ps},
        "font-family": ref("brand.font.family." + family),
        "font-weight": ref("brand.font.weight." + weight),
        "font-width": ref("brand.font.width." + width),
        "letter-spacing": ref("brand.font.tracking." + tracking),
    }}
    if desc: d["$description"] = desc
    return d

responsive = {
    "hero": ty(240, 88, 0.82, 0, "extrabold", "condensed", "tight", desc="The wordmark-size display"),
    "h1": ty(64, 40, 1.0, 24, "bold", "condensed", "tighter"),
    "h2": ty(48, 32, 1.05, 24, "bold", "normal", "tighter"),
    "h3": ty(40, 28, 1.1, 16, "semibold", "normal", "tighter"),
    "h4": ty(32, 24, 1.15, 16, "semibold", "normal", "tighter"),
    "h5": ty(24, 20, 1.25, 12, "medium", "normal", "normal"),
    "h6": ty(20, 18, 1.3, 12, "semibold", "condensed", "normal"),
    "paragraph-lg": ty(20, 18, 1.5, 16, "regular", "normal", "normal"),
    "paragraph-md": ty(16, 16, 1.5, 16, "regular", "normal", "normal", desc="Base size, never below 16px"),
    "paragraph-sm": ty(14, 14, 1.5, 12, "regular", "normal", "normal"),
    "caption": ty(12, 12, 1.4, 8, "regular", "normal", "normal"),
    "label": ty(12, 12, 1.3, 0, "medium", "normal", "wide", family="mono", desc="Mono uppercase labels and token names"),
}

# Layout: one value per mode (mobile below the md breakpoint, desktop from md up).
def lay(desk, mob, type_="dimension", desc=None):
    d = {"$type": type_, "$value": {"desktop": desk, "mobile": mob}}
    if desc: d["$description"] = desc
    return d
S = lambda v: ref("brand.spacing.%d" % v)
responsive["layout"] = {
    "gutter": lay(S(32), S(16), desc="Side padding of the page container"),
    "grid-columns": lay(12, 4, "number", "Columns of the page grid"),
    "grid-gap": lay(S(24), S(16), desc="Gap between grid columns and cards"),
    "section-gap": lay(S(128), S(64), desc="Vertical space between page sections"),
    "stack-gap": lay(S(48), S(32), desc="Space between blocks inside a section, e.g. heading and content"),
}


tokens = {
    "$description": "ZumZum UI design tokens. Layers: brand (raw) -> alias (meaning) -> mapped (light/dark) + responsive (type and layout, mobile/desktop). Component sizes are variants, not tokens.",
    "brand": brand, "alias": alias, "mapped": mapped, "responsive": responsive,
}
json.dump(tokens, open(OUT, "w"), indent=2)
print("ok")
