# ZumZum UI

_zoom zoom, meta meta._

A liquid, glowing design system for React and Tailwind CSS: hot "liquid" colors that flow into each other, glass surfaces, glow instead of shadows, squishy pill buttons.

A general-purpose system for responsive web: sites, apps and dashboards. Calm **primary** is the default everywhere; **liquid** (gradients, glass, glow) is the accent you add to one or two things per screen. Radius and glow are theme switches, so the same components go from quiet to loud.

Status: **v0.1**. Free and open source (MIT).

**Docs: [zumzum-murex.vercel.app](https://zumzum-murex.vercel.app)** · **Figma: [ZumZum UI Kit](https://www.figma.com/community/file/1711601563874679434/zumzum-ui-liquid-glowing-design-system)**

## What's inside

- **Tokens** in four layers (brand → alias → mapped → responsive), light and dark, as CSS variables (`--zz-*`).
- **35 components**, one file each, built on those tokens:
  - Base: Button, Badge, Card, Avatar, Separator, Skeleton
  - Forms: Input, Switch, Checkbox, Radio, Textarea, Select, Slider, Segmented control, File upload, Date picker (with Calendar)
  - Navigation: Tabs, Link, Navbar, Sidebar, Breadcrumbs, Pagination
  - Overlays: Dialog, Drawer, Dropdown menu, Tooltip, Popover
  - Feedback: Alert, Toast, Progress, Empty state
  - Data: List item, Stat, Table, Accordion
- **Docs site** with Foundations pages (Tokens, Colors, Typography, Spacing, Shape, Elevation and effects, Motion, Layout) and a page per component: live examples, API, accessibility notes and a ready prompt for your coding assistant.
- **Figma kit** with the same tokens as variables and every component as a component set (Light and Dark). Coming to Figma Community.

## Use it in your project

ZumZum UI is copy-paste, like shadcn/ui: you copy the component files into your project and own the code.

Requirements: React 18+, Tailwind CSS v4, `lucide-react`.

1. Get the files: clone this repo (or use **Code → Download ZIP** on GitHub).

   ```sh
   git clone https://github.com/antonovaelenaui-coder/zumzum.git
   ```

2. In your own project, install dependencies:

   ```sh
   npm install lucide-react
   npm install -D tailwindcss @tailwindcss/vite
   ```

3. Add the fonts (Bricolage Grotesque and Geist Mono) to your `index.html`:

   ```html
   <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet" />
   ```

4. Copy `tokens/tokens.css` and `src/styles.css` (the Tailwind bridge that maps tokens to utilities like `bg-surface-primary` and `text-fg-subtle`).
5. Copy the components you need from `src/components/ui/` and the helper `src/lib/cn.ts`, then import them:

   ```tsx
   import { Button } from "@/components/ui";

   <Button variant="liquid">Go liquid</Button>
   ```

## Theme options

Set on `<html>`:

- `data-theme`: `light` | `dark` (omit to follow the system)
- `data-radius`: `pill` (default) | `soft` | `sharp`
- `data-glow`: `off` | `soft` (default) | `max`

### Primary and liquid

Primary is the default tone of every component (Button `solid`, Switch, Checkbox, Radio, Tabs, Slider, Progress). Liquid is opt-in: `variant="liquid"` on Button and Badge, `tone="liquid"` on Switch, Checkbox, Radio, Tabs, Avatar, Slider, Progress, Segmented control, Pagination and Date picker, `variant="glow"` on Card. Use it for one or two accents per screen.

### Layout

`zz-container` (+ `zz-container-narrow` / `zz-container-wide`) centers the page and adds responsive gutters. `zz-grid` is the 4 → 12 column grid. Tailwind utilities: `max-w-narrow|default|wide`, `p-gutter`, `gap-grid`, `py-section`, `gap-section`, `gap-stack`.

## Tokens

Source of truth: `tokens/tokens.json` (DTCG-style). Four layers:

- **brand**: raw values (9 color scales: six liquids 50–900, neutrals `gray` (main), `ink` (cool) and `pearl` (warm) 25–975, white/black, glass alphas, gradients, fonts, spacing, radius, blur, sizes, motion, z-index, breakpoints)
- **alias**: meaning (primary, secondary, tertiary, information, success, warning, error, neutral, foundations, glass, liquid), one mode
- **mapped**: what components use (surface, text, icon, border, typography, gradient, elevation, effect), light + dark. Status colors (error, success, warning, information) have `subtle` and `bold` fills, each with `hover` and `pressed`, plus a `subtle` border
- **responsive**: type levels (hero, h1–h6, paragraph-lg/md/sm, caption, label) and layout (gutter, grid columns and gap, section and stack gaps), mobile + desktop. Container widths (narrow 720, default 1200, wide 1440) are brand tokens

There are no component tokens: components use brand tokens (spacing, font size, icon size, radius) and mapped tokens (colors) directly. Component sizes are variants with fixed heights (Button: 36 / 44 / 56 / 64).

Rebuild after changing tokens:

```sh
python3 scripts/scales.py > /tmp/brand.json        # only if base colors change
python3 scripts/make_tokens.py /tmp/brand.json tokens/tokens.json
npm run tokens
```

## Run the docs site locally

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
  tokens.data.json generated data for the docs Foundations pages
scripts/
  scales.py        generates the 50–900 color scales (OKLCH)
  make_tokens.py   assembles tokens.json (brand -> alias -> mapped + responsive)
  build-tokens.mjs tokens.json -> tokens.css + tokens.data.json
  audit/           renders component variants and dumps computed sizes and colors as JSON, to compare code with the Figma kit
community/         Figma Community cover image
```

## Accessibility

Targets WCAG 2.2 AA: color contrast is checked for light and dark, every interactive component has a visible focus ring and keyboard support, and motion respects `prefers-reduced-motion`.

## License

Code: [MIT](LICENSE). Figma kit: CC BY 4.0.

Third-party:

- Fonts: Bricolage Grotesque, Geist Mono (SIL Open Font License 1.1)
- Icons: Lucide (ISC, parts MIT)
