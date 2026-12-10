import { ArrowRight, Bot, Droplets, Palette, Sparkles, SwatchBook } from "lucide-react";
import { Badge, Button, Card, CardDescription, CardHeader, CardTitle, Input, Link, Switch } from "../../components/ui";
import { CodeBlock, DocPage } from "../blocks";

export function Introduction() {
  return (
    <div className="flex flex-col gap-16 pb-24">
      <section className="flex flex-col gap-6 pt-4">
        <Badge variant="outline" mono size="md" className="self-start">Design system</Badge>
        <h1 className="zz-liquid-text m-0 text-[clamp(80px,14vw,200px)] font-extrabold leading-[0.82] tracking-[-0.015em] [font-variation-settings:'wdth'_75,'opsz'_96]">
          zumzum
        </h1>
        <p className="m-0 max-w-[52ch] text-[length:var(--zz-type-h5-size)] leading-snug">
          A liquid, glowing design system for React and Tailwind. Made for products that want to feel fun, bold and a little bit alive.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button variant="solid" size="lg" iconRight={<ArrowRight />} onClick={() => (location.hash = "#/button")}>Browse components</Button>
          <Button variant="outline" size="lg" onClick={() => (location.hash = "#/installation")}>Installation</Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { icon: <Droplets />, t: "Liquid when you want it", d: "Calm primary by default. Flowing gradients, glass and glow are tokens you turn on, not one-off effects." },
          { icon: <Palette />, t: "Light + dark", d: "Every color token has a light and a dark value, checked for WCAG AA." },
          { icon: <SwatchBook />, t: "Theme in one line", d: "Switch radius (pill, soft, sharp) and glow (off, soft, max) for the whole system." },
          { icon: <Bot />, t: "AI-ready", d: "Copy a prompt from every component page to hand the component to your coding assistant." },
        ].map((f) => (
          <Card key={f.t} variant="glass">
            <span className="flex size-11 items-center justify-center rounded-control bg-surface-neutral text-fg [&_svg]:size-5">{f.icon}</span>
            <CardHeader>
              <CardTitle>{f.t}</CardTitle>
              <CardDescription>{f.d}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="m-0 text-2xl font-semibold tracking-[-0.02em]">A taste</h2>
        <Card variant="glow" padding="lg" className="max-w-xl">
          <div className="flex items-center justify-between gap-3">
            <CardTitle>Join the drop</CardTitle>
            <Badge variant="liquid" mono icon={<Sparkles />}>Live</Badge>
          </div>
          <Input label="Email" placeholder="user@example.com" variant="glass" />
          <Switch tone="liquid" defaultChecked label="Notify me when it glows" />
          <Button variant="liquid" size="lg" fullWidth>Get early access</Button>
        </Card>
      </section>
    </div>
  );
}

export function Installation() {
  return (
    <DocPage
      group="Getting started"
      title="Installation"
      description="ZumZum UI is copy-paste: you own the component code. Add the tokens, the Tailwind bridge, then copy the components you need."
      sections={[
        { id: "requirements", title: "Requirements", content: <p className="m-0 text-fg-subtle">React 18+, Tailwind CSS v4, and <code className="font-mono text-sm">lucide-react</code> for icons.</p> },
        { id: "get", title: "1. Get the files", description: "Everything lives in one public GitHub repo. Download it once, then copy what you need into your project.", content: <><p className="m-0 text-fg-subtle">Clone it, or <Link href="https://github.com/antonovaelenaui-coder/zumzum/archive/refs/heads/main.zip">download the ZIP</Link> from <Link href="https://github.com/antonovaelenaui-coder/zumzum" external>github.com/antonovaelenaui-coder/zumzum</Link>:</p><CodeBlock className="rounded-card" code={`git clone https://github.com/antonovaelenaui-coder/zumzum.git`} /></> },
        { id: "install", title: "2. Install dependencies", description: "In your own project.", content: <CodeBlock className="rounded-card" code={`npm install lucide-react\nnpm install -D tailwindcss @tailwindcss/vite`} /> },
        { id: "fonts", title: "3. Add the fonts", content: <CodeBlock className="rounded-card" code={`<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet" />`} /> },
        { id: "tokens", title: "4. Add tokens and the Tailwind bridge", description: "Copy tokens/tokens.css and src/styles.css from the repo. tokens.css holds every --zz-* variable for light and dark. styles.css maps them to Tailwind utilities like bg-surface-primary and text-fg-subtle.", content: <CodeBlock className="rounded-card" code={`/* src/styles.css */\n@import "tailwindcss";\n@import "../tokens/tokens.css";\n\n@theme inline {\n  --color-surface-primary: var(--zz-surface-primary);\n  --color-fg: var(--zz-text-neutral);\n  /* ...full list in src/styles.css */\n}`} /> },
        { id: "components", title: "5. Copy components", content: <><p className="m-0 text-fg-subtle">Copy the files you need from <code className="font-mono text-sm">src/components/ui</code> in the repo, plus <code className="font-mono text-sm">src/lib/cn.ts</code>, into your project, then import (<code className="font-mono text-sm">@/</code> is your <code className="font-mono text-sm">src</code> alias; a relative path works too):</p><CodeBlock className="rounded-card" code={`import { Button } from "@/components/ui";\n\n<Button variant="liquid">Go liquid</Button>`} /></> },
      ]}
    />
  );
}

export function Theming() {
  return (
    <DocPage
      group="Getting started"
      title="Theming"
      description="Three switches on <html> restyle the whole system. Try them in the bar at the top of this page."
      sections={[
        { id: "theme", title: "Light and dark", description: "Mapped tokens switch automatically with the system setting. Force a theme with data-theme.", content: <CodeBlock className="rounded-card" code={`<html data-theme="dark">  <!-- or "light"; omit to follow the system -->`} /> },
        { id: "radius", title: "Radius", description: "pill (default) gives round controls and big cards. soft is friendly SaaS. sharp is technical and dense.", content: <CodeBlock className="rounded-card" code={`<html data-radius="pill">  <!-- "pill" | "soft" | "sharp" -->`} /> },
        { id: "tone", title: "Primary and liquid", description: "Primary is the default everywhere: solid buttons, switches, checkboxes, tabs. Liquid is the accent: a tone or variant you add to one or two things per screen.", content: <CodeBlock className="rounded-card" code={`<Switch />                 {/* primary */}\n<Switch tone="liquid" />   {/* accent */}\n<Button variant="liquid">Get early access</Button>`} /> },
        { id: "glow", title: "Glow", description: "Depth in ZumZum is light, not shadow. Turn it down for calm products or up for launch pages.", content: <CodeBlock className="rounded-card" code={`<html data-glow="soft">  <!-- "off" | "soft" | "max" -->`} /> },
        { id: "tokens", title: "Using tokens in your own UI", description: "Use the Tailwind utilities from the bridge. Never hard-code hex values.", content: <CodeBlock className="rounded-card" code={`<div className="bg-surface-raised text-fg border border-line rounded-card shadow-glow-2">\n  <p className="text-fg-subtle">Secondary text</p>\n</div>`} /> },
      ]}
    />
  );
}
