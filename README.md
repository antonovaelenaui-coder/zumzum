# ZumZum UI

_zoom zoom, meta meta._

A liquid, glowing design system for React and Tailwind CSS: hot "liquid" colors that flow into each other, glass surfaces, glow instead of shadows, squishy pill buttons.

A general-purpose system for responsive web: sites, apps and dashboards. Calm **primary** is the default everywhere; **liquid** (gradients, glass, glow) is the accent you add to one or two things per screen. Radius and glow are theme switches, so the same components go from quiet to loud.

Status: **v0.1**. Docs site with Foundations pages (Tokens, Colors, Typography, Spacing, Shape, Elevation and effects, Motion, Layout) and 35 components:

- Base: Button, Badge, Card, Avatar, Separator, Skeleton
- Forms: Input, Switch, Checkbox, Radio, Textarea, Select, Slider, Segmented control, File upload, Date picker (with Calendar)
- Navigation: Tabs, Link, Navbar, Sidebar, Breadcrumbs, Pagination
- Overlays: Dialog, Drawer, Dropdown menu, Tooltip, Popover
- Feedback: Alert, Toast, Progress, Empty state
- Data: List item, Stat, Table, Accordion

In code only for now (not in Figma yet): Navbar, Sidebar, Dialog, Drawer, Dropdown menu, Toast, Alert, Table, Slider, Segmented control, File upload, Date picker, Breadcrumbs, Pagination, Popover, Progress, Empty state, Accordion. Plus layout tokens (container, gutter, grid, section spacing).

## Run

```sh
npm install
npm run dev        # docs site at http://localhost:5173 (or the next free port)
npm run build      # type-check + production build to dist/
```

Preview settings can be set in the URL: `?theme=light|dark&radius=pill|soft|sharp&glow=off|soft|max`.

## Structure

```
src/
  components/ui/   copy-paste components (one file each) + floating.ts, modal.ts helpers
  lib/cn.ts        class name helper
  styles.css       Tailwind v4 + tokens bridge, radius/glow theme options, liquid effects
  docs/            docs site: layout, navigation, page blocks, pages
tokens/
  tokens.json      source of truth (DTCG-style)
  tokens.css       generated --zz-* variables (light + dark)
  tokens.data.js   generated data for the token browser
  tokens.data.json generated data for the docs Foundations pages
scripts/
  scales.py        generates the 50–900 color scales (OKLCH)
  make_tokens.py   assembles tokens.json (brand -> alias -> mapped + responsive)
  build-tokens.mjs tokens.json -> tokens.css + tokens.data.js + tokens.data.json
prototypes/        early static pages: showcase, token browser, fintech dashboard demo
```

## Tokens

Layers follow the `token-validation-color` rules:

- **brand**: raw values (9 color scales: six liquids 50–900, neutrals `gray` (main), `ink` (cool) and `pearl` (warm) 25–975, white/black, glass alphas, gradients, fonts, spacing, radius, blur, sizes, motion, z-index, breakpoints)
- **alias**: meaning (primary, secondary, tertiary, information, success, warning, error, neutral (gray, used by mapped), neutral-light (pearl), neutral-dark (ink), foundations, glass, liquid), one mode
- **mapped**: what components use (surface, text, icon, border, typography, gradient, elevation, effect), light + dark. Status colors (error, success, warning, information) have `subtle` and `bold` fills, each with `hover` and `pressed`, plus a `subtle` border
- **responsive**: type levels (hero, h1–h6, paragraph-lg/md/sm, caption, label) and layout (gutter, grid columns and gap, section and stack gaps), mobile + desktop. Container widths (narrow 720, default 1200, wide 1440) are brand tokens
- **No component tokens.** Components use brand (spacing, font size, icon size, radius) and mapped (colors) directly. Component sizes are variants with fixed heights (Button: 36 / 44 / 56 / 64), not tokens.

Components use Tailwind utilities that point at mapped tokens (`bg-surface-primary`, `text-fg-subtle`, `border-line-strong`, `rounded-control`, `shadow-glow-2`). See `src/styles.css`.

Rebuild after changing tokens:

```sh
python3 scripts/scales.py > /tmp/brand.json        # only if base colors change
python3 scripts/make_tokens.py /tmp/brand.json tokens/tokens.json
npm run tokens
```

## Theme options

Set on `<html>`:

- `data-theme`: `light` | `dark` (omit to follow the system)
- `data-radius`: `pill` (default) | `soft` | `sharp`
- `data-glow`: `off` | `soft` (default) | `max`

## Primary and liquid

Primary is the default tone of every component (Button `solid`, Switch, Checkbox, Radio, Tabs underline, Slider, Progress). Liquid is opt-in: `variant="liquid"` on Button and Badge, `tone="liquid"` on Switch, Checkbox, Radio, Tabs, Avatar, Slider and Progress, `variant="glow"` on Card. Use it for one or two accents per screen.

## Layout

`zz-container` (+ `zz-container-narrow` / `zz-container-wide`) centers the page and adds responsive gutters. `zz-grid` is the 4 → 12 column grid. Tailwind utilities: `max-w-narrow|default|wide`, `p-gutter`, `gap-grid`, `py-section`, `gap-section`, `gap-stack`.

## Figma

Figma kit (private draft): https://www.figma.com/design/mm7dvC6TuyeXkKF1P4haK3

- Variables: `Brand` (179), `Alias` (138), `Mapped` (108, Light/Dark), `Responsive` (36, Desktop/Mobile). Every variable has WEB code syntax `var(--zz-*)`.
- Styles: 12 text styles bound to Responsive variables, effect styles `Elevation/1|2|3|action` (bound to Mapped `elevation/*` variables, so they switch with Light/Dark), the older `Elevation/Light/*` and `Elevation/Dark/*`, glass and blob, 4 gradient paint styles.
- Pages: Cover, Colors, Semantic, Typography, Spacing & Effects, Button, Input, Badge, Switch, Card, Checkbox, Radio, Select, Tabs, Avatar, Tooltip, Textarea, Example · Showcase, Icons.
- Button: component set with Variant (Solid, Soft, Outline, Ghost, Link, Liquid) × Tone (Default, Danger; Liquid has no Danger) × Size (sm, md, lg, xl) × State (Default, Hover, Pressed, Focus, Disabled, Loading) = 264 variants. Colors are bound to Mapped, padding/gap/font size/icon size/radius to Brand; heights are fixed per size. Properties: Label, Icon left, Icon right, Left icon and Right icon (instance swap). Hover variants show the pointer shine; Default → Hover → Pressed are wired as prototype interactions. Icons are Lucide components on the Icons page.
- Input: component set with Variant (Outlined, Filled, Underlined, Glass) × Size (sm 36, md 48, lg 56) × State (Default, Hover, Focus, Filled, Error, Disabled, Read-only) = 84 variants. `Filled` means the field has a value (text uses `text/neutral/default` instead of `text/placeholder`). Properties: Label, Show label, Text, Icon left, Icon right, Left icon and Right icon (instance swap), Prefix, Prefix text, Suffix, Suffix text, Show hint, Hint, Error. The Input page also has an `Input · Docs` frame (same layout as Button docs): Anatomy, Variants, Sizes, Icons/prefix/suffix, States (Light and Dark), Specs & tokens, Usage. Text uses fixed line heights (20/24/28) and the focus ring's 20% transparency is on the layer opacity, so it survives in instances.
- Badge: component set with Variant (Soft, Solid, Outline, Liquid) × Tone (Neutral, Primary, Success, Warning, Error, Info; Liquid has no tone) × Size (sm 24, md 32) × Mono (False, True) = 76 variants. Properties: Label, Dot, Show icon, Icon (instance swap). Soft Primary uses a `Tint` layer (`liquid/acid` at 28% layer opacity) for the code's `color-mix`.
- Switch: component set with Size (sm 40×24, md 56×32, lg 72×40) × Tone (Liquid, Primary) × Checked (False, True) × State (Default, Pressed, Focus, Disabled) = 48 variants. Properties: Label, Show label, Description, Show description.
- Card: component set with Variant (Glass, Solid, Outline, Glow) × Padding (sm 16, md 24, lg 32) × State (Default, Hover = `interactive`) = 24 variants. Properties: Show media, Show badge, Title, Show description, Description, Show content, Content (instance swap slot, default `Card/Slot`), Show footer. The Content slot hugs the height of the swapped component. Show media turns on an edge-to-edge 16:9 `Media` layer on top (matches `<CardMedia>`); replace its fill with an image in the instance. Padding lives on the inner `Body` frame so the media can bleed to the edges. Content has five preferred values: `Card/Slot` (placeholder), `Card content/Pricing`, `Card content/List`, `Card content/Stats` and `Card content/Form`. They are built from exposed DS instances (`List item`, `Stat`, `Input`, `Badge`), so every row can be edited in the instance, and have Show item / feature / stat / field toggles to add or remove rows. `List item` (Leading None, Check, Icon, Avatar; Title, Description, Value, Chevron, Divider) and `Stat` (Label, Value, Delta badge) live on the Card page and are Figma only for now. The Icons page gained `chevron-right`.
- Checkbox: component set with Size (box 16, 20, 24) × Tone (Liquid, Primary) × Checked (False, True, Indeterminate) × State (Default, Hover, Focus, Disabled, Error) = 90 variants. Properties: Label, Show label, Description, Show description, Error. Check and minus are Lucide icons from the Icons page.
- Radio: component set with Size (circle 16, 20, 24; dot 6, 8, 10) × Tone (Liquid, Primary) × Checked (False, True) × State (Default, Hover, Focus, Disabled, Error) = 60 variants. Properties: Label, Show label, Description, Show description, Error.
- Select: component set with the Input field: Variant (Outlined, Filled, Underlined, Glass) × Size (sm 36, md 48, lg 56) × State (Default, Hover, Focus, Open, Filled, Error, Disabled) = 84 variants. Open = focus ring + chevron rotated 180°. Properties: Label, Show label, Placeholder (shown in all states except Filled), Value (State=Filled), Show hint, Hint, Error. The dropdown is its own components on the same page: `Select/Option` (Size × State Default/Hover/Disabled × Selected = 18 variants; Label, Description, Icon swap), `Select/Menu` (Size × Content List/Grouped/Empty = 9 variants, built from Option instances), `Select/Group label` and `Select/Divider`. Docs have an "Open & menu" section with keyboard behavior (W3C select-only combobox).
- Tabs (Figma only, no code yet): `Tabs` set Variant (Segmented, Underline) × Size (sm 36, md 48, lg 56) = 6 variants, built from exposed `Tabs/Item` instances; Show tab 3 / Show tab 4 give 2–4 tabs. `Tabs/Item`: Variant × Size × State (Default, Hover, Focus, Selected, Disabled) = 30 variants; Label, Icon swap + Show icon. Segmented Selected is raised (`Elevation/1`), Underline Selected has a 2px `Gradient/aurora` indicator.
- Avatar (Figma only, no code yet): Size (xs 24, sm 32, md 40, lg 56, xl 80) × Type (Initials, Image, Icon) = 15 variants. Initials on `Gradient/aurora` with `text/neutral/on-color`, Icon on `surface/neutral/hover`; Image: replace the Circle fill with a photo. Properties: Initials, Show status (online dot), Icon swap. `Avatar group` (sm, md): three avatars with a 2px `surface/page` ring, 8px overlap and a +N counter (Count).
- Tooltip (Figma only, no code yet): Type (Simple, Rich) × Placement (Top, Bottom, Left, Right) = 8 variants. Inverse colors (`surface/neutral/selected` + `text/neutral/inverse`), `Elevation/1`, vector arrow pointing at the trigger. Properties: Label, Title, Text, Show arrow.
- Textarea (Figma only, no code yet): Variant (Outlined, Filled, Underlined, Glass) × State (Default, Hover, Focus, Filled, Error, Disabled, Read-only) = 28 variants, built from the Input md fields. Field 120 tall with `radius/md`, top-aligned text, resize handle (hidden in Disabled / Read-only). Properties: Label, Show label, Text, Show hint, Hint, Error, Show counter, Counter.
- Main component sections follow one layout on every page (see `CLAUDE.md`).
- Example · Showcase: four desktop screens (1440) in Light and Dark (the Dark row is the same frames with the Mapped Dark mode): Sign up (Segmented tabs, Card with Form content, Checkbox, Liquid button, Avatar group), Pricing (three Cards with Pricing content, FAQ List items), Profile (List item nav, Inputs, Select, Textarea, Switches, Radios) and Support (Glass search Input, open Select with Select/Menu, Textarea, Rich Tooltip, requests Card with List content). Built only from DS instances and plain auto-layout frames. No prototype flow starting points on purpose: with flows, the Figma Community preview shows the prototype instead of the pages. All data is fake.
- Community listing: the cover image (`community/00-cover.png`) and listing text (`community/listing.md`). The Cover page also has a Credits frame next to the cover.
- Prototype interactions (Smart animate, wired between variants, so every instance reacts in Present mode): Button hover → pressed; Input and Textarea hover, click → Focus, click again → Filled; Select hover, click → Open, click → Filled; Select/Option hover; Checkbox hover and click to toggle; Radio hover and click to select; Switch click to toggle; Card hover; Tabs/Item hover and click → Selected (other tabs do not deselect, a variant-interaction limit).
- Every component page has a `<Name> · Docs` frame in the Button docs layout: Anatomy, examples, States, Dark/Light, Specs & tokens, Usage.
- Differences from code: gradients and elevation are styles, not variables (Figma variables can't hold them). Mapped names that are also groups get `/default` (e.g. `surface/primary/default` = `--zz-surface-primary`, `border/error/default` = `--zz-border-error`). The condensed width axis (wdth 75) isn't available in Figma, so hero and h1 use the normal width. Mapped `elevation/<level>/shadow-<n>/{color,y,blur}` exist only in Figma: they are parts of the composite `--zz-elevation-*` shadows. Button Pressed doesn't show the 96% squish, and the pointer shine isn't drawn. Glass Input combines the `Glass/lg` blur with `Elevation/1` (or `Elevation/3` on focus) as raw effects, because a layer can hold only one effect style. Underlined focus line uses the `Gradient/aurora` paint style. Card Glow ring is a static `Gradient/conic` stroke (`border-width/glow`) plus `Elevation/3`; code spins the ring and adds a 24px blurred copy behind. Card Hover doesn't show the 4px lift, and `padding="none"` exists only in code. The Card `Media` placeholder uses the gradient paint styles instead of a photo. Checkbox/Radio Hover tints the empty box in both; the check pop-in animation isn't drawn. Select: both Figma (Select/Menu) and code use a custom dropdown.

## Third-party

- Fonts: Bricolage Grotesque, Geist Mono (SIL Open Font License 1.1)
- Icons: Lucide (ISC, parts MIT)

Motion respects `prefers-reduced-motion`.
