import { useState } from "react";
import { ArrowRight, Heart, Plus, Sparkles, Trash2 } from "lucide-react";
import { Button } from "../../components/ui";
import { DocPage, Example, PropsTable } from "../blocks";

function LoadingDemo() {
  const [loading, setLoading] = useState(false);
  return (
    <Button loading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1600); }}>
      {loading ? "Saving…" : "Click to save"}
    </Button>
  );
}

export function ButtonPage() {
  return (
    <DocPage
      group="Base"
      title="Button"
      description="Pills that squish. Six styles, four sizes, icons, loading and destructive actions. A liquid shine follows the pointer on hover."
      importLine={`import { Button } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Button> from "@/components/ui". Props: variant "solid" | "soft" | "outline" | "ghost" | "link" | "liquid" (default "solid"), tone "default" | "danger", size "sm" | "md" | "lg" | "xl" (default "md"), iconLeft, iconRight, iconOnly (needs aria-label), loading, fullWidth. Use one "solid" or "liquid" button per view for the main action, "outline"/"soft" for secondary, "ghost" for tertiary. Style only with ZumZum Tailwind tokens (bg-surface-*, text-fg-*, border-line-*), never raw hex.`}
      sections={[
        {
          id: "variants", title: "Variants",
          description: "solid for the main action, liquid for hero moments, outline and soft for secondary, ghost for toolbars, link inside text.",
          content: (
            <Example code={`<Button variant="solid">Solid</Button>\n<Button variant="liquid">Liquid</Button>\n<Button variant="soft">Soft</Button>\n<Button variant="outline">Outline</Button>\n<Button variant="ghost">Ghost</Button>\n<Button variant="link">Link</Button>`}>
              <Button variant="solid">Solid</Button>
              <Button variant="liquid">Liquid</Button>
              <Button variant="soft">Soft</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
            </Example>
          ),
        },
        {
          id: "sizes", title: "Sizes",
          description: "md (44px) is the default and the minimum touch target. Use sm only on desktop toolbars.",
          content: (
            <Example code={`<Button size="sm">Small</Button>\n<Button size="md">Medium</Button>\n<Button size="lg">Large</Button>\n<Button size="xl">Extra large</Button>`}>
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
              <Button size="xl">Extra large</Button>
            </Example>
          ),
        },
        {
          id: "icons", title: "With icons",
          description: "Icons come from Lucide. Icon-only buttons are square and always need an aria-label.",
          content: (
            <Example code={`<Button iconLeft={<Sparkles />}>Generate</Button>\n<Button variant="outline" iconRight={<ArrowRight />}>Continue</Button>\n<Button variant="soft" iconOnly aria-label="Like"><Heart /></Button>\n<Button variant="liquid" iconOnly aria-label="Add"><Plus /></Button>`}>
              <Button iconLeft={<Sparkles />}>Generate</Button>
              <Button variant="outline" iconRight={<ArrowRight />}>Continue</Button>
              <Button variant="soft" iconOnly aria-label="Like"><Heart /></Button>
              <Button variant="outline" iconOnly aria-label="Like"><Heart /></Button>
              <Button variant="liquid" iconOnly aria-label="Add"><Plus /></Button>
            </Example>
          ),
        },
        {
          id: "states", title: "States",
          description: "Hover, focus (keyboard ring), active (squish), disabled and loading. Loading keeps the label readable and blocks double clicks.",
          content: (
            <Example code={`<Button disabled>Disabled</Button>\n<Button variant="outline" disabled>Disabled</Button>\n<Button loading>Saving…</Button>`}>
              <Button disabled>Disabled</Button>
              <Button variant="outline" disabled>Disabled</Button>
              <Button variant="liquid" disabled>Disabled</Button>
              <LoadingDemo />
            </Example>
          ),
        },
        {
          id: "danger", title: "Destructive",
          description: "tone=\"danger\" works with solid, soft, outline, ghost and link. Pair it with clear text like Delete, not just red.",
          content: (
            <Example code={`<Button tone="danger" iconLeft={<Trash2 />}>Delete</Button>\n<Button tone="danger" variant="soft">Remove</Button>\n<Button tone="danger" variant="outline">Cancel plan</Button>\n<Button tone="danger" variant="ghost">Discard</Button>`}>
              <Button tone="danger" iconLeft={<Trash2 />}>Delete</Button>
              <Button tone="danger" variant="soft">Remove</Button>
              <Button tone="danger" variant="outline">Cancel plan</Button>
              <Button tone="danger" variant="ghost">Discard</Button>
            </Example>
          ),
        },
        {
          id: "full-width", title: "Full width",
          content: (
            <Example center={false} code={`<Button fullWidth size="lg">Continue</Button>\n<Button fullWidth size="lg" variant="outline">Maybe later</Button>`} className="mx-auto flex max-w-sm flex-col gap-3">
              <Button fullWidth size="lg">Continue</Button>
              <Button fullWidth size="lg" variant="outline">Maybe later</Button>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "variant", type: '"solid" | "soft" | "outline" | "ghost" | "link" | "liquid"', default: '"solid"', description: "Visual style." },
              { name: "tone", type: '"default" | "danger"', default: '"default"', description: "Destructive actions. Ignored by liquid." },
              { name: "size", type: '"sm" | "md" | "lg" | "xl"', default: '"md"', description: "Height 36 / 44 / 56 / 64px." },
              { name: "iconLeft", type: "ReactNode", description: "Icon before the label." },
              { name: "iconRight", type: "ReactNode", description: "Icon after the label." },
              { name: "iconOnly", type: "boolean", default: "false", description: "Square icon button. Requires aria-label." },
              { name: "loading", type: "boolean", default: "false", description: "Spinner, aria-busy, blocks clicks." },
              { name: "fullWidth", type: "boolean", default: "false", description: "Stretches to the container." },
              { name: "...props", type: "ButtonHTMLAttributes", description: "Any native button attribute." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: (
            <ul className="m-0 flex list-disc flex-col gap-2 pl-5 text-fg-subtle">
              <li>Native <code className="font-mono text-sm">&lt;button&gt;</code>, type="button" by default, so it never submits a form by accident.</li>
              <li>Visible focus ring from the <code className="font-mono text-sm">border/focus</code> token on keyboard focus.</li>
              <li>md and larger meet the 44×44px touch target. sm is for desktop only.</li>
              <li>Animations turn off with prefers-reduced-motion.</li>
            </ul>
          ),
        },
      ]}
    />
  );
}

