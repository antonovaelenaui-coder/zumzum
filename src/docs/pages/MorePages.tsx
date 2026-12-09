import { useState } from "react";
import { ArrowUpRight, Check, CircleAlert, Clock, Coffee, Info, Music, ShoppingBag, Sparkles } from "lucide-react";
import { Avatar, Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardMedia, CardTitle, Input, ListItem, Stat, Switch } from "../../components/ui";
import { DocPage, Example, PropsTable } from "../blocks";

/* ---------------- Card ---------------- */
export function CardPage() {
  return (
    <DocPage
      group="Base"
      title="Card"
      description="Containers that breathe. Glass by default, solid for dense data, outline for quiet grouping, glow for the one thing that matters."
      importLine={`import { Card, CardMedia, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Card> from "@/components/ui" with CardHeader, CardTitle, CardDescription, CardContent, CardFooter. Props: variant "glass" | "solid" | "outline" | "glow" (default "glass"), padding "none" | "sm" | "md" | "lg", interactive (hover lift). For an edge-to-edge image put <CardMedia src alt /> first inside the Card. Use at most one "glow" card per screen.`}
      sections={[
        {
          id: "variants", title: "Variants",
          content: (
            <Example center={false} className="grid gap-5 sm:grid-cols-2" code={`<Card variant="glass">…</Card>\n<Card variant="solid">…</Card>\n<Card variant="outline">…</Card>\n<Card variant="glow">…</Card>`}>
              {(["glass", "solid", "outline", "glow"] as const).map((v) => (
                <Card key={v} variant={v}>
                  <CardHeader>
                    <CardTitle className="capitalize">{v}</CardTitle>
                    <CardDescription>{{ glass: "Translucent, sits on the liquid background.", solid: "Opaque. Best for tables and dense data.", outline: "Line only. Quiet grouping.", glow: "Spinning liquid ring. One per screen." }[v]}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </Example>
          ),
        },
        {
          id: "composition", title: "Composition",
          description: "Header, content and footer parts keep spacing consistent.",
          content: (
            <Example code={`<Card variant="glow" className="w-full max-w-sm">\n  <CardHeader>\n    <Badge variant="liquid" mono className="self-start">Pro</Badge>\n    <CardTitle>ZumZum Pro</CardTitle>\n    <CardDescription>Every component, template and glow.</CardDescription>\n  </CardHeader>\n  <CardContent>…</CardContent>\n  <CardFooter>\n    <Button fullWidth>Upgrade</Button>\n  </CardFooter>\n</Card>`}>
              <Card variant="glow" className="w-full max-w-sm">
                <CardHeader>
                  <Badge variant="liquid" mono className="mb-2 self-start">Pro</Badge>
                  <CardTitle>ZumZum Pro</CardTitle>
                  <CardDescription>Every component, template and glow.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="m-0 text-[40px] font-extrabold leading-none tracking-[-0.05em] [font-variation-settings:'wdth'_75]">$129 <span className="text-base font-normal tracking-normal text-fg-subtle">once</span></p>
                  {["120+ components", "Templates for 5 niches", "Figma + React"].map((t) => <ListItem key={t} check title={t} />)}
                </CardContent>
                <CardFooter><Button fullWidth>Upgrade</Button></CardFooter>
              </Card>
            </Example>
          ),
        },
        {
          id: "content", title: "Content examples",
          description: "The same content blocks as the Figma kit: list, stats and a form, built from ListItem, Stat and Input.",
          content: (
            <Example center={false} className="grid items-start gap-5 md:grid-cols-2" code={`<Card>\n  <CardHeader><CardTitle>Recent</CardTitle></CardHeader>\n  <CardContent>\n    <ListItem leading={<Avatar icon={<Coffee />} />} title="Bean There" description="Today · Coffee" value="−$4.80" />\n  </CardContent>\n</Card>`}>
              <Card>
                <CardHeader><CardTitle>Recent</CardTitle></CardHeader>
                <CardContent className="!gap-0">
                  <ListItem leading={<Avatar icon={<Coffee aria-hidden />} aria-label="Coffee" />} title="Bean There" description="Today · Coffee" value="−$4.80" />
                  <ListItem leading={<Avatar initials="AK" aria-label="Anna K." />} title="Anna K." description="Yesterday · Transfer" value="+$120.00" />
                  <ListItem leading={<Avatar icon={<ShoppingBag aria-hidden />} aria-label="Groceries" />} title="Market Hall" description="Dec 2 · Groceries" value="−$62.15" divider={false} />
                </CardContent>
              </Card>
              <Card variant="solid">
                <CardHeader><CardTitle>December</CardTitle></CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <Stat label="Spent" value="$1,284" delta="+12%" />
                    <Stat label="Saved" value="$420" delta="+4%" />
                    <Stat label="Cashback" value="$18.60" delta="+$2" />
                  </div>
                </CardContent>
              </Card>
              <Card variant="outline">
                <CardHeader><CardTitle>Add a card</CardTitle></CardHeader>
                <CardContent className="!gap-4">
                  <Input label="Card number" placeholder="1234 5678 9012 3456" inputMode="numeric" />
                  <Input label="Name on card" placeholder="Anna K." />
                </CardContent>
                <CardFooter><Button fullWidth>Save card</Button></CardFooter>
              </Card>
            </Example>
          ),
        },
        {
          id: "interactive", title: "Interactive",
          description: "interactive lifts the card and adds glow on hover. Wrap it in a link or button for real navigation. CardMedia puts an edge-to-edge image on top at any padding.",
          content: (
            <Example center={false} className="grid gap-5 sm:grid-cols-3" code={`<a href="/track/1">\n  <Card interactive padding="sm">\n    <CardMedia src="/covers/molten-hour.jpg" alt="Molten Hour cover" />\n    <CardTitle>Molten Hour</CardTitle>\n  </Card>\n</a>`}>
              {["Molten Hour", "Acid Rain", "Ion Drift"].map((t, i) => (
                <a key={t} href="#/card" className="text-inherit no-underline">
                  <Card interactive variant={(["glass", "solid", "glow"] as const)[i]} padding="sm">
                    <CardMedia><div className="zz-liquid size-full" style={{ animationDelay: `${-i * 2}s` }} aria-hidden /></CardMedia>
                    <div className="flex items-center justify-between gap-2">
                      <div><CardTitle className="text-lg">{t}</CardTitle><CardDescription>Live set · Fri 22:00</CardDescription></div>
                      <ArrowUpRight className="size-5 text-fg-subtle" aria-hidden />
                    </div>
                  </Card>
                </a>
              ))}
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "variant", type: '"glass" | "solid" | "outline" | "glow"', default: '"glass"', description: "Surface style." },
              { name: "padding", type: '"none" | "sm" | "md" | "lg"', default: '"md"', description: "Inner spacing 0 / 16 / 24 / 32px." },
              { name: "interactive", type: "boolean", default: "false", description: "Hover lift and glow." },
              { name: "<CardMedia>", type: "img attributes | children", default: "aspect-video", description: "First child. Edge-to-edge image (src, alt) or custom media as children. Ratio via className." },
              { name: "...props", type: "HTMLAttributes<div>", description: "Any div attribute." },
            ]} />
          ),
        },
      ]}
    />
  );
}

/* ---------------- Badge ---------------- */
const tones = ["neutral", "primary", "success", "warning", "error", "info"] as const;
const toneIcon = { neutral: undefined, primary: <Sparkles />, success: <Check />, warning: <Clock />, error: <CircleAlert />, info: <Info /> };

export function BadgePage() {
  return (
    <DocPage
      group="Base"
      title="Badge"
      description="Small labels for status, counts and categories. Soft, solid, outline and liquid, in six tones, with dots and icons."
      importLine={`import { Badge } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Badge> from "@/components/ui". Props: variant "soft" | "solid" | "outline" | "liquid" (default "soft"), tone "neutral" | "primary" | "success" | "warning" | "error" | "info", size "sm" | "md", dot, icon, mono (uppercase mono label). Status tones must include an icon or explicit text, never color alone.`}
      sections={[
        ...(["soft", "solid", "outline"] as const).map((v) => ({
          id: v, title: v[0].toUpperCase() + v.slice(1),
          description: { soft: "Default. Tinted background, readable text.", solid: "Strong fill for counts and high-priority status.", outline: "Lightest weight, for dense tables." }[v],
          content: (
            <Example code={tones.map((t) => `<Badge variant="${v}" tone="${t}">${t}</Badge>`).join("\n")}>
              {tones.map((t) => <Badge key={t} variant={v} tone={t} icon={toneIcon[t]} className="capitalize">{t}</Badge>)}
            </Example>
          ),
        })),
        {
          id: "liquid", title: "Liquid, dot and mono",
          content: (
            <Example code={`<Badge variant="liquid" mono>New</Badge>\n<Badge tone="success" dot>Live</Badge>\n<Badge tone="error" dot>Offline</Badge>\n<Badge mono variant="outline">v0.1</Badge>\n<Badge size="md" icon={<Music />}>Now playing</Badge>`}>
              <Badge variant="liquid" mono>New</Badge>
              <Badge variant="liquid" size="md" icon={<Sparkles />}>AI generated</Badge>
              <Badge tone="success" dot>Live</Badge>
              <Badge tone="error" dot>Offline</Badge>
              <Badge mono variant="outline">v0.1</Badge>
              <Badge size="md" icon={<Music />}>Now playing</Badge>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "variant", type: '"soft" | "solid" | "outline" | "liquid"', default: '"soft"', description: "Visual weight." },
              { name: "tone", type: '"neutral" | "primary" | "success" | "warning" | "error" | "info"', default: '"neutral"', description: "Meaning. Ignored by liquid." },
              { name: "size", type: '"sm" | "md"', default: '"sm"', description: "Height 24 / 32px." },
              { name: "dot", type: "boolean", default: "false", description: "Glowing status dot." },
              { name: "icon", type: "ReactNode", description: "Leading icon." },
              { name: "mono", type: "boolean", default: "false", description: "Uppercase Geist Mono label." },
            ]} />
          ),
        },
      ]}
    />
  );
}

/* ---------------- Switch ---------------- */
function ControlledSwitch() {
  const [on, setOn] = useState(true);
  return (
    <div className="flex flex-col items-center gap-2">
      <Switch checked={on} onCheckedChange={setOn} label="Glow mode" description={on ? "Everything glows." : "Calm and flat."} />
    </div>
  );
}

export function SwitchPage() {
  return (
    <DocPage
      group="Forms"
      title="Switch"
      description="An instant on/off setting. The track fills with liquid, and the thumb squishes when pressed."
      importLine={`import { Switch } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Switch> from "@/components/ui" for settings that apply immediately. Props: checked + onCheckedChange (controlled) or defaultChecked, size "sm" | "md" | "lg", tone "primary" | "liquid" (default "primary"; liquid is an accent, use it sparingly), label, description, disabled. Use a checkbox instead when the change needs a Save button.`}
      sections={[
        {
          id: "basic", title: "Basic",
          content: (
            <Example code={`<Switch defaultChecked label="Notifications" />\n<Switch label="Sound" />`}>
              <Switch defaultChecked label="Notifications" />
              <Switch label="Sound" />
            </Example>
          ),
        },
        {
          id: "sizes-tones", title: "Sizes and tones",
          content: (
            <Example code={`<Switch size="sm" defaultChecked aria-label="Small" />\n<Switch size="md" defaultChecked aria-label="Medium" />\n<Switch size="lg" defaultChecked aria-label="Large" />\n<Switch tone="liquid" defaultChecked label="Liquid" />`}>
              <Switch size="sm" defaultChecked aria-label="Small" />
              <Switch size="md" defaultChecked aria-label="Medium" />
              <Switch size="lg" defaultChecked aria-label="Large" />
              <Switch tone="liquid" defaultChecked label="Liquid tone" />
            </Example>
          ),
        },
        {
          id: "description", title: "With description (controlled)",
          content: (
            <Example code={`const [on, setOn] = useState(true);\n\n<Switch checked={on} onCheckedChange={setOn}\n  label="Glow mode" description={on ? "Everything glows." : "Calm and flat."} />`}>
              <ControlledSwitch />
            </Example>
          ),
        },
        {
          id: "disabled", title: "Disabled",
          content: (
            <Example code={`<Switch disabled label="Off and locked" />\n<Switch disabled defaultChecked label="On and locked" />`}>
              <Switch disabled label="Off and locked" />
              <Switch disabled defaultChecked label="On and locked" />
            </Example>
          ),
        },
        {
          id: "settings", title: "In a settings list",
          content: (
            <Example center={false} code={`<Card variant="solid">\n  <Switch label="Push notifications" description="Drops and live sets" defaultChecked />\n  …\n</Card>`} className="flex justify-center">
              <Card variant="solid" className="w-full max-w-md !gap-1">
                <Switch defaultChecked label="Push notifications" description="Drops and live sets" className="w-full justify-between flex-row-reverse" />
                <Switch label="Weekly digest" description="Every Monday" className="w-full justify-between flex-row-reverse" />
                <Switch defaultChecked label="Haptics" description="Tiny buzz on taps" className="w-full justify-between flex-row-reverse" />
                <Button variant="ghost" size="sm" className="self-start">Reset all</Button>
              </Card>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "checked", type: "boolean", description: "Controlled state." },
              { name: "defaultChecked", type: "boolean", default: "false", description: "Initial state when uncontrolled." },
              { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Called on toggle." },
              { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Track 40 / 56 / 72px wide." },
              { name: "tone", type: '"primary" | "liquid"', default: '"primary"', description: "Flat fill when on, or the liquid gradient as an accent." },
              { name: "label / description", type: "ReactNode", description: "Text next to the switch; description is linked with aria-describedby." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: (
            <ul className="m-0 flex list-disc flex-col gap-2 pl-5 text-fg-subtle">
              <li>A native button with role="switch" and aria-checked. Space and Enter toggle it.</li>
              <li>The whole row (track + label) is the click target, at least 44px tall.</li>
              <li>Without a visible label, pass aria-label.</li>
            </ul>
          ),
        },
      ]}
    />
  );
}
