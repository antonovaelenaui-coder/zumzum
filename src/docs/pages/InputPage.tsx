import { useState } from "react";
import { AtSign, Eye, EyeOff, Lock, Search, Wallet } from "lucide-react";
import { Button, Input } from "../../components/ui";
import { DocPage, Example, Label, PropsTable } from "../blocks";

const grid = "grid w-full max-w-3xl gap-6 sm:grid-cols-2";

function PasswordDemo() {
  const [show, setShow] = useState(false);
  return (
    <Input
      label="Password"
      type={show ? "text" : "password"}
      defaultValue="liquid-glow-42"
      iconLeft={<Lock />}
      iconRight={
        <Button variant="ghost" size="sm" iconOnly aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(!show)} className="-mr-2">
          {show ? <EyeOff /> : <Eye />}
        </Button>
      }
    />
  );
}

export function InputPage() {
  return (
    <DocPage
      group="Forms"
      title="Input"
      description="Fields that light up on focus. Four styles: outlined, filled, underlined and glass, in three sizes, with icons, prefixes, hints and errors."
      importLine={`import { Input } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Input> from "@/components/ui". Props: variant "outlined" | "filled" | "underlined" | "glass" (default "outlined"), size "sm" | "md" | "lg" (default "md"), label, hint, error (string; sets aria-invalid and shows an icon + text), iconLeft, iconRight, prefix, suffix, plus native input attributes. Always pass a label (or aria-label). Use one variant per form.`}
      sections={[
        {
          id: "variants", title: "Variants",
          description: "outlined is the safe default. filled feels softer in dense forms. underlined is minimal for editorial and onboarding. glass sits on liquid or image backgrounds.",
          content: (
            <Example center={false} className={grid} code={`<Input variant="outlined" label="Outlined" placeholder="Anna K." />\n<Input variant="filled" label="Filled" placeholder="Anna K." />\n<Input variant="underlined" label="Underlined" placeholder="Anna K." />\n<Input variant="glass" label="Glass" placeholder="Anna K." />`}>
              <Input variant="outlined" label="Outlined" placeholder="Anna K." />
              <Input variant="filled" label="Filled" placeholder="Anna K." />
              <Input variant="underlined" label="Underlined" placeholder="Anna K." />
              <Input variant="glass" label="Glass" placeholder="Anna K." />
            </Example>
          ),
        },
        {
          id: "sizes", title: "Sizes",
          description: "sm 36px (desktop only), md 48px default, lg 56px for hero forms and mobile.",
          content: (
            <Example center={false} className="mx-auto flex max-w-md flex-col gap-5" code={`<Input size="sm" aria-label="Small" placeholder="Small" />\n<Input size="md" aria-label="Medium" placeholder="Medium" />\n<Input size="lg" aria-label="Large" placeholder="Large" />`}>
              <Input size="sm" aria-label="Small" placeholder="Small" />
              <Input size="md" aria-label="Medium" placeholder="Medium" />
              <Input size="lg" aria-label="Large" placeholder="Large" />
            </Example>
          ),
        },
        {
          id: "adornments", title: "Icons, prefix and suffix",
          content: (
            <Example center={false} className={grid} code={`<Input label="Search" iconLeft={<Search />} placeholder="Search tokens" />\n<Input label="Username" iconLeft={<AtSign />} placeholder="zumzum" />\n<Input label="Website" prefix="https://" placeholder="zumzum.app" />\n<Input label="Amount" iconLeft={<Wallet />} prefix="$" suffix="USD" placeholder="0.00" />`}>
              <Input label="Search" iconLeft={<Search />} placeholder="Search tokens" />
              <Input label="Username" iconLeft={<AtSign />} placeholder="zumzum" />
              <Input label="Website" prefix="https://" placeholder="zumzum.app" />
              <Input label="Amount" iconLeft={<Wallet />} prefix="$" suffix="USD" placeholder="0.00" inputMode="decimal" />
              <PasswordDemo />
            </Example>
          ),
        },
        {
          id: "states", title: "Hint, error, disabled, read-only",
          description: "Errors use color plus an icon plus text, and are linked to the field with aria-describedby.",
          content: (
            <Example center={false} className={grid} code={`<Input label="Email" hint="We'll never share it." placeholder="user@example.com" />\n<Input label="Email" defaultValue="user@example" error="Add a domain, like user@example.com" />\n<Input label="Plan" defaultValue="ZumZum Pro" readOnly />\n<Input label="Team" placeholder="Not available" disabled />`}>
              <Input label="Email" hint="We'll never share it." placeholder="user@example.com" />
              <Input label="Email" defaultValue="user@example" error="Add a domain, like user@example.com" />
              <Input label="Plan" defaultValue="ZumZum Pro" readOnly />
              <Input label="Team" placeholder="Not available" disabled />
            </Example>
          ),
        },
        {
          id: "on-liquid", title: "Glass on liquid",
          description: "The glass variant is made for colorful backgrounds.",
          content: (
            <Example center={false} code={`<div className="zz-liquid p-8 rounded-card">\n  <Input variant="glass" size="lg" aria-label="Email" placeholder="Drop your email" />\n</div>`} className="!p-0">
              <div className="zz-liquid flex min-h-56 items-center justify-center p-8">
                <div className="w-full max-w-md"><Label>glass on gradient</Label><div className="h-3" /><Input variant="glass" size="lg" aria-label="Email" placeholder="Drop your email" /></div>
              </div>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "variant", type: '"outlined" | "filled" | "underlined" | "glass"', default: '"outlined"', description: "Visual style." },
              { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Height 36 / 48 / 56px." },
              { name: "label", type: "ReactNode", description: "Visible label, linked with htmlFor." },
              { name: "hint", type: "ReactNode", description: "Helper text under the field." },
              { name: "error", type: "ReactNode", description: "Error text. Sets aria-invalid and shows an icon." },
              { name: "iconLeft / iconRight", type: "ReactNode", description: "Icons or small buttons inside the field." },
              { name: "prefix / suffix", type: "ReactNode", description: "Text around the value, like $ or .com." },
              { name: "wrapperClassName", type: "string", description: "Class for the outer wrapper." },
              { name: "...props", type: "InputHTMLAttributes", description: "Any native input attribute." },
            ]} />
          ),
        },
      ]}
    />
  );
}
