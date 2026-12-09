import { useState } from "react";
import { BarChart3, Bell, Coffee, Copy, Globe, Info, Music, Settings, ShoppingBag, Trash2, User } from "lucide-react";
import {
  Avatar, AvatarGroup, Button, Card, CardContent, CardHeader, CardTitle, ListItem, Stat,
  Tabs, TabsContent, TabsList, TabsTrigger, Textarea, Tooltip,
} from "../../components/ui";
import { DocPage, Example, PropsTable } from "../blocks";

const a11y = (items: string[]) => (
  <ul className="m-0 flex list-disc flex-col gap-2 pl-5 text-fg-subtle">{items.map((t) => <li key={t}>{t}</li>)}</ul>
);

/* ---------------- Tabs ---------------- */
function TabsDemo({ variant, size = "md", tone }: { variant: "segmented" | "underline"; size?: "sm" | "md" | "lg"; tone?: "primary" | "liquid" }) {
  return (
    <Tabs variant={variant} size={size} tone={tone} defaultValue="overview" className="w-full max-w-md">
      <TabsList aria-label="Account">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      {size === "md" && (
        <>
          <TabsContent value="overview" className="text-sm text-fg-subtle">Balance, cards and goals at a glance.</TabsContent>
          <TabsContent value="activity" className="text-sm text-fg-subtle">Every payment and transfer, newest first.</TabsContent>
          <TabsContent value="settings" className="text-sm text-fg-subtle">Notifications, limits and privacy.</TabsContent>
        </>
      )}
    </Tabs>
  );
}

export function TabsPage() {
  return (
    <DocPage
      group="Navigation"
      title="Tabs"
      description="Switch between views of the same thing. Segmented for compact toggles, underline for page sections."
      importLine={`import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Tabs> from "@/components/ui": <Tabs variant="segmented" | "underline" size="sm" | "md" | "lg" tone="primary" | "liquid" (default "primary"; liquid only changes the underline indicator) defaultValue="a"> with <TabsList aria-label> holding <TabsTrigger value icon? disabled?>, and one <TabsContent value> per tab. Controlled: value + onValueChange. Use 2–5 tabs with short labels.`}
      sections={[
        {
          id: "segmented", title: "Segmented",
          description: "A pill track with the selected tab raised. Good for 2–4 short options and view toggles.",
          content: (
            <Example center={false} code={`<Tabs variant="segmented" defaultValue="overview">\n  <TabsList aria-label="Account">\n    <TabsTrigger value="overview">Overview</TabsTrigger>\n    <TabsTrigger value="activity">Activity</TabsTrigger>\n    <TabsTrigger value="settings">Settings</TabsTrigger>\n  </TabsList>\n  <TabsContent value="overview">…</TabsContent>\n</Tabs>`}>
              <TabsDemo variant="segmented" />
            </Example>
          ),
        },
        {
          id: "underline", title: "Underline",
          description: "A line under the row and a primary line under the selected tab. For sections of a page. tone=\"liquid\" turns the indicator into the gradient.",
          content: (
            <Example center={false} className="flex flex-col gap-8" code={`<Tabs variant="underline" defaultValue="overview">…</Tabs>\n<Tabs variant="underline" tone="liquid" defaultValue="overview">…</Tabs>`}>
              <TabsDemo variant="underline" />
              <TabsDemo variant="underline" tone="liquid" />
            </Example>
          ),
        },
        {
          id: "sizes", title: "Sizes",
          description: "Segmented items 28 / 40 / 48px, underline items 36 / 48 / 56px.",
          content: (
            <Example center={false} className="grid gap-6 sm:grid-cols-2" code={`<Tabs size="sm">…</Tabs>\n<Tabs size="md">…</Tabs>\n<Tabs size="lg">…</Tabs>`}>
              {(["segmented", "underline"] as const).map((v) => (
                <div key={v} className="flex flex-col gap-4">
                  <TabsDemo variant={v} size="sm" />
                  <Tabs variant={v} size="md" defaultValue="overview"><TabsList aria-label="Medium"><TabsTrigger value="overview">Overview</TabsTrigger><TabsTrigger value="activity">Activity</TabsTrigger><TabsTrigger value="settings">Settings</TabsTrigger></TabsList></Tabs>
                  <TabsDemo variant={v} size="lg" />
                </div>
              ))}
            </Example>
          ),
        },
        {
          id: "icons", title: "Icons and disabled",
          content: (
            <Example code={`<TabsTrigger value="music" icon={<Music />}>Music</TabsTrigger>\n<TabsTrigger value="world" icon={<Globe />}>World</TabsTrigger>\n<TabsTrigger value="charts" icon={<BarChart3 />} disabled>Charts</TabsTrigger>`}>
              {(["segmented", "underline"] as const).map((v) => (
                <Tabs key={v} variant={v} defaultValue="music">
                  <TabsList aria-label="Discover">
                    <TabsTrigger value="music" icon={<Music />}>Music</TabsTrigger>
                    <TabsTrigger value="world" icon={<Globe />}>World</TabsTrigger>
                    <TabsTrigger value="charts" icon={<BarChart3 />} disabled>Charts</TabsTrigger>
                  </TabsList>
                </Tabs>
              ))}
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "variant", type: '"segmented" | "underline"', default: '"segmented"', description: "Track style." },
              { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Item height and type size." },
              { name: "tone", type: '"primary" | "liquid"', default: '"primary"', description: "Underline indicator: flat primary or the liquid gradient. Segmented is the same in both." },
              { name: "value / defaultValue", type: "string", description: "Selected tab, controlled or not." },
              { name: "onValueChange", type: "(value: string) => void", description: "Called when a tab is chosen." },
              { name: "<TabsTrigger>", type: "value, icon?, disabled?", description: "One tab button." },
              { name: "<TabsContent>", type: "value", description: "Panel shown for that tab." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "WAI-ARIA tabs: tablist, tab with aria-selected, tabpanel linked to its tab.",
            "Only the selected tab is in the Tab order. Arrow keys, Home and End move and select.",
            "Give TabsList an aria-label that names the group.",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- Avatar ---------------- */
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export function AvatarPage() {
  return (
    <DocPage
      group="Base"
      title="Avatar"
      description="A person or account in a circle: photo, initials or an icon. Calm neutral initials by default, primary or liquid as an accent. Five sizes, an online dot and groups."
      importLine={`import { Avatar, AvatarGroup } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Avatar> from "@/components/ui". Props: size "xs" | "sm" | "md" | "lg" | "xl" (24/32/40/56/80px), src + alt for a photo, initials (2 letters), tone "neutral" | "primary" | "liquid" for initials (default "neutral"), icon, status (green online dot). It falls back from image to initials to icon. Group with <AvatarGroup size="sm" | "md" max={3}>.`}
      sections={[
        {
          id: "types", title: "Types",
          description: "Image when there is a photo, initials when there is a name, icon when there is neither. A broken image falls back automatically.",
          content: (
            <Example code={`<Avatar initials="AK" />\n<Avatar src="/photo.jpg" alt="Anna K." />\n<Avatar />`}>
              <Avatar initials="AK" />
              <Avatar src="data:," alt="Max R." initials="MR" />
              <Avatar aria-label="Guest" />
              <Avatar icon={<Music aria-hidden />} aria-label="Music bot" />
            </Example>
          ),
        },
        {
          id: "tones", title: "Tones",
          description: "Initials are neutral by default. primary for the current user, liquid as a rare accent.",
          content: (
            <Example code={`<Avatar initials="AK" />\n<Avatar initials="AK" tone="primary" />\n<Avatar initials="AK" tone="liquid" />`}>
              <Avatar initials="AK" />
              <Avatar initials="AK" tone="primary" />
              <Avatar initials="AK" tone="liquid" />
            </Example>
          ),
        },
        {
          id: "sizes", title: "Sizes",
          description: "24 / 32 / 40 / 56 / 80px. md is the default for lists.",
          content: (
            <Example code={sizes.map((s) => `<Avatar size="${s}" initials="AK" />`).join("\n")}>
              {sizes.map((s) => <Avatar key={s} size={s} initials="AK" />)}
              {sizes.map((s) => <Avatar key={`i${s}`} size={s} aria-label="Guest" />)}
            </Example>
          ),
        },
        {
          id: "status", title: "Status",
          content: (
            <Example code={`<Avatar initials="AK" status />`}>
              {sizes.map((s) => <Avatar key={s} size={s} initials="AK" status />)}
            </Example>
          ),
        },
        {
          id: "group", title: "Group",
          description: "Overlapping avatars with a +N counter.",
          content: (
            <Example code={`<AvatarGroup size="md" max={3}>\n  <Avatar initials="AK" />\n  <Avatar initials="MR" />\n  …\n</AvatarGroup>`}>
              {(["sm", "md"] as const).map((s) => (
                <AvatarGroup key={s} size={s} aria-label="Members">
                  {["AK", "MR", "JS", "LT", "OB", "PC"].map((n) => <Avatar key={n} size={s} initials={n} />)}
                </AvatarGroup>
              ))}
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "size", type: '"xs" | "sm" | "md" | "lg" | "xl"', default: '"md"', description: "24 / 32 / 40 / 56 / 80px." },
              { name: "src / alt", type: "string", description: "Photo. alt is the person's name." },
              { name: "initials", type: "string", description: "Up to 2 letters." },
              { name: "tone", type: '"neutral" | "primary" | "liquid"', default: '"neutral"', description: "Fill behind the initials." },
              { name: "icon", type: "ReactNode", default: "User icon", description: "When there is no photo or initials." },
              { name: "status", type: "boolean", default: "false", description: "Green online dot." },
              { name: "<AvatarGroup>", type: 'size "sm" | "md", max', default: "max 3", description: "Overlap with a +N counter." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "Images use alt; initials and icon avatars get role=img with an aria-label (the initials by default, better pass the full name).",
            "The status dot is decorative. Say \"online\" in text nearby if it matters.",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- Tooltip ---------------- */
export function TooltipPage() {
  return (
    <DocPage
      group="Overlays"
      title="Tooltip"
      description="A short hint on hover and keyboard focus. Simple for a label, rich for a title and a sentence."
      importLine={`import { Tooltip } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Tooltip> from "@/components/ui" around one focusable element: <Tooltip content="Copy link" placement="top" | "bottom" | "left" | "right"><Button iconOnly aria-label="Copy link"><Copy /></Button></Tooltip>. Add title for a rich tooltip. Never put essential info or interactive content in a tooltip.`}
      sections={[
        {
          id: "simple", title: "Simple",
          description: "Hover or tab to a button. Four placements.",
          content: (
            <Example className="gap-8 py-16" code={`<Tooltip content="Copy link" placement="top">\n  <Button variant="outline" iconOnly aria-label="Copy link"><Copy /></Button>\n</Tooltip>`}>
              {(["top", "bottom", "left", "right"] as const).map((p) => (
                <Tooltip key={p} content={`Tooltip ${p}`} placement={p}>
                  <Button variant="outline" className="capitalize">{p}</Button>
                </Tooltip>
              ))}
            </Example>
          ),
        },
        {
          id: "rich", title: "Rich",
          description: "A title and up to two lines of text. Max width 272px.",
          content: (
            <Example className="py-24" code={`<Tooltip title="Instant transfer" content="Arrives in seconds. A 1% fee applies, at least $0.25.">\n  <Button variant="ghost" iconOnly aria-label="About instant transfer"><Info /></Button>\n</Tooltip>`}>
              <Tooltip title="Instant transfer" content="Arrives in seconds. A 1% fee applies, at least $0.25." placement="top">
                <Button variant="ghost" iconOnly aria-label="About instant transfer"><Info /></Button>
              </Tooltip>
              <Tooltip content="Copy link"><Button variant="outline" iconOnly aria-label="Copy link"><Copy /></Button></Tooltip>
              <Tooltip content="Delete" arrow={false}><Button variant="outline" tone="danger" iconOnly aria-label="Delete"><Trash2 /></Button></Tooltip>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "content", type: "ReactNode", description: "Tooltip text." },
              { name: "title", type: "ReactNode", description: "Makes it rich: bold title above the text." },
              { name: "placement", type: '"top" | "bottom" | "left" | "right"', default: '"top"', description: "Side of the trigger." },
              { name: "arrow", type: "boolean", default: "true", description: "Arrow pointing at the trigger." },
              { name: "delay", type: "number", default: "300", description: "Hover delay in ms. Focus shows it at once." },
              { name: "children", type: "ReactElement", description: "One focusable element." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "Shows on hover and on keyboard focus, hides on Esc, blur or pointer leave.",
            "role=tooltip, linked to the trigger with aria-describedby.",
            "Touch screens have no hover: don't hide anything essential in a tooltip.",
            "Icon-only triggers still need their own aria-label.",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- Textarea ---------------- */
function CounterDemo() {
  const [v, setV] = useState("");
  return <Textarea label="What happened?" placeholder="Tell us what happened…" hint="We read every message." counter maxLength={500} value={v} onChange={(e) => setV(e.target.value)} />;
}

export function TextareaPage() {
  return (
    <DocPage
      group="Forms"
      title="Textarea"
      description="Multi-line text with the same four styles as Input, a live character counter and vertical resize."
      importLine={`import { Textarea } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Textarea> from "@/components/ui". Props: variant "outlined" | "filled" | "underlined" | "glass", label, hint, error, counter (with maxLength), rows, plus native textarea props. Always give it a label.`}
      sections={[
        {
          id: "basic", title: "Basic with counter",
          content: <Example center={false} className="mx-auto w-full max-w-md" code={`<Textarea label="What happened?" placeholder="Tell us what happened…" hint="We read every message." counter maxLength={500} />`}><CounterDemo /></Example>,
        },
        {
          id: "variants", title: "Variants",
          content: (
            <Example center={false} className="grid gap-6 sm:grid-cols-2" code={`<Textarea variant="outlined" …/>\n<Textarea variant="filled" …/>\n<Textarea variant="underlined" …/>\n<Textarea variant="glass" …/>`}>
              {(["outlined", "filled", "underlined", "glass"] as const).map((v) => (
                <Textarea key={v} variant={v} label={v[0].toUpperCase() + v.slice(1)} placeholder="Tell us what happened…" rows={3} />
              ))}
            </Example>
          ),
        },
        {
          id: "states", title: "Error, read-only, disabled",
          content: (
            <Example center={false} className="grid gap-6 sm:grid-cols-3" code={`<Textarea label="Message" error="Add a few words about the problem." />\n<Textarea label="Note" readOnly defaultValue="…" />\n<Textarea label="Note" disabled />`}>
              <Textarea label="Message" error="Add a few words about the problem." counter maxLength={500} rows={3} />
              <Textarea label="Note" readOnly defaultValue="Refund approved on Dec 2." rows={3} />
              <Textarea label="Note" disabled placeholder="Locked" rows={3} />
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "variant", type: '"outlined" | "filled" | "underlined" | "glass"', default: '"outlined"', description: "Same as Input. Radius is fixed at 16px." },
              { name: "label / hint / error", type: "ReactNode", description: "Label above, helper or error below." },
              { name: "counter", type: "boolean", default: "false", description: "Shows used/maxLength. Needs maxLength." },
              { name: "rows", type: "number", default: "4", description: "Initial height. The user can resize vertically." },
              { name: "...props", type: "TextareaHTMLAttributes", description: "value, onChange, name, required…" },
            ]} />
          ),
        },
        { id: "a11y", title: "Accessibility", content: a11y(["Label is linked with htmlFor; hint, error and counter via aria-describedby.", "Errors are shown with an icon and text, not color alone."]) },
      ]}
    />
  );
}

/* ---------------- List item and Stat ---------------- */
export function ListPage() {
  return (
    <DocPage
      group="Data"
      title="List item and Stat"
      description="Rows and numbers for card content: transactions, settings, features and key figures."
      importLine={`import { ListItem, Stat } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <ListItem> from "@/components/ui": title, description, value, leading (an <Avatar size="md">), chevron, divider; check for a compact feature row. Use <Stat label value delta deltaTone> for key numbers, 2–4 in a row.`}
      sections={[
        {
          id: "list", title: "List item",
          description: "Leading avatar or icon, title, description and a value. Divider on by default.",
          content: (
            <Example center={false} className="mx-auto w-full max-w-sm" code={`<ListItem leading={<Avatar icon={<Coffee />} />} title="Bean There" description="Today · Coffee" value="−$4.80" />`}>
              <div className="flex flex-col">
                <ListItem leading={<Avatar icon={<Coffee aria-hidden />} aria-label="Coffee" />} title="Bean There" description="Today · Coffee" value="−$4.80" />
                <ListItem leading={<Avatar initials="AK" aria-label="Anna K." />} title="Anna K." description="Yesterday · Transfer" value="+$120.00" />
                <ListItem leading={<Avatar icon={<ShoppingBag aria-hidden />} aria-label="Groceries" />} title="Market Hall" description="Dec 2 · Groceries" value="−$62.15" divider={false} />
              </div>
            </Example>
          ),
        },
        {
          id: "nav", title: "Navigation rows",
          content: (
            <Example center={false} className="mx-auto w-full max-w-sm" code={`<ListItem leading={<Avatar icon={<User />} />} title="Profile" chevron />`}>
              <div className="flex flex-col">
                {[[User, "Profile", "Name, photo, email"], [Bell, "Notifications", "Push and email"], [Settings, "Preferences", undefined]].map(([I, t, d]) => {
                  const Icon = I as typeof User;
                  return <ListItem key={t as string} leading={<Avatar icon={<Icon aria-hidden />} aria-hidden />} title={t as string} description={d as string | undefined} chevron />;
                })}
              </div>
            </Example>
          ),
        },
        {
          id: "check", title: "Feature row",
          content: (
            <Example center={false} className="mx-auto flex w-full max-w-sm flex-col" code={`<ListItem check title="120+ components" />`}>
              {["120+ components", "Templates for 5 niches", "Figma + React"].map((t) => <ListItem key={t} check title={t} />)}
            </Example>
          ),
        },
        {
          id: "stat", title: "Stat",
          content: (
            <Example code={`<Stat label="Spent" value="$1,284" delta="+12%" />`}>
              <Stat label="Spent" value="$1,284" delta="+12%" />
              <Stat label="Saved" value="$420" delta="+4%" />
              <Stat label="Cashback" value="$18.60" delta="+$2" />
              <Stat label="Fees" value="$3.10" delta="−8%" deltaTone="error" />
            </Example>
          ),
        },
        {
          id: "in-card", title: "In a card",
          content: (
            <Example center={false} className="mx-auto w-full max-w-sm" code={`<Card>\n  <CardHeader><CardTitle>December</CardTitle></CardHeader>\n  <CardContent>\n    <div className="grid grid-cols-3 gap-4"><Stat …/>…</div>\n  </CardContent>\n</Card>`}>
              <Card>
                <CardHeader><CardTitle>December</CardTitle></CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <Stat label="Spent" value="$1,284" delta="+12%" />
                    <Stat label="Saved" value="$420" delta="+4%" />
                    <Stat label="Cashback" value="$18.60" delta="+$2" />
                  </div>
                </CardContent>
              </Card>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "ListItem title", type: "ReactNode", description: "Main text." },
              { name: "description / value", type: "ReactNode", description: "Second line; right-aligned value." },
              { name: "leading", type: "ReactNode", description: "Usually <Avatar size=\"md\">." },
              { name: "check", type: "boolean", default: "false", description: "Compact feature row with a check." },
              { name: "chevron / divider", type: "boolean", default: "false / true", description: "Chevron at the end; line under the row." },
              { name: "Stat label / value", type: "ReactNode", description: "Caption and the number." },
              { name: "delta / deltaTone", type: "ReactNode / BadgeTone", default: '"success"', description: "Change badge. Include the sign (+/−) so it isn't color only." },
            ]} />
          ),
        },
      ]}
    />
  );
}
