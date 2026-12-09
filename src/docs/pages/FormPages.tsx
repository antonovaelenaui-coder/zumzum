import { useState } from "react";
import { Button, Card, Checkbox, Radio, RadioGroup, Select } from "../../components/ui";
import { DocPage, Example, PropsTable } from "../blocks";

/* ---------------- Checkbox ---------------- */
const tracks = ["Molten Hour", "Acid Rain", "Ion Drift"];

function SelectAll() {
  const [picked, setPicked] = useState<string[]>(["Acid Rain"]);
  const all = picked.length === tracks.length;
  const some = picked.length > 0 && !all;
  return (
    <div className="flex flex-col">
      <Checkbox
        label="All tracks"
        checked={all}
        indeterminate={some}
        onCheckedChange={() => setPicked(all || some ? [] : tracks)}
      />
      <div className="flex flex-col pl-8">
        {tracks.map((t) => (
          <Checkbox
            key={t}
            size="sm"
            label={t}
            checked={picked.includes(t)}
            onCheckedChange={(c) => setPicked((p) => (c ? [...p, t] : p.filter((x) => x !== t)))}
          />
        ))}
      </div>
    </div>
  );
}

export function CheckboxPage() {
  return (
    <DocPage
      group="Forms"
      title="Checkbox"
      description="Pick any number of options. The box fills with liquid and the check pops in with a squish."
      importLine={`import { Checkbox } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Checkbox> from "@/components/ui" for options that are saved with a form. Props: checked / defaultChecked, onCheckedChange, indeterminate, size "sm" | "md" | "lg", tone "primary" | "liquid" (default "primary"; liquid is an accent, use it sparingly), label, description, error (true or a message), disabled. Use Switch for settings that apply instantly.`}
      sections={[
        {
          id: "basic", title: "Basic",
          content: (
            <Example code={`<Checkbox defaultChecked label="Remember me" />\n<Checkbox label="Send me the weekly digest" />`}>
              <Checkbox defaultChecked label="Remember me" />
              <Checkbox label="Send me the weekly digest" />
            </Example>
          ),
        },
        {
          id: "sizes-tones", title: "Sizes and tones",
          content: (
            <Example code={`<Checkbox size="sm" defaultChecked label="Small" />\n<Checkbox size="md" defaultChecked label="Medium" />\n<Checkbox size="lg" defaultChecked label="Large" />\n<Checkbox tone="liquid" defaultChecked label="Liquid" />`}>
              <Checkbox size="sm" defaultChecked label="Small" />
              <Checkbox size="md" defaultChecked label="Medium" />
              <Checkbox size="lg" defaultChecked label="Large" />
              <Checkbox tone="liquid" defaultChecked label="Liquid" />
            </Example>
          ),
        },
        {
          id: "indeterminate", title: "Indeterminate",
          description: "For a parent checkbox when only some children are selected.",
          content: (
            <Example center={false} className="flex justify-center" code={`<Checkbox label="All tracks" checked={all} indeterminate={some} onCheckedChange={toggleAll} />`}>
              <SelectAll />
            </Example>
          ),
        },
        {
          id: "description-error", title: "Description and error",
          content: (
            <Example center={false} className="flex flex-col items-center gap-2" code={`<Checkbox label="Early access" description="Get new templates a week before everyone else." />\n<Checkbox label="I accept the terms" error="You need to accept the terms to continue." />`}>
              <Checkbox label="Early access" description="Get new templates a week before everyone else." />
              <Checkbox label="I accept the terms" error="You need to accept the terms to continue." />
            </Example>
          ),
        },
        {
          id: "disabled", title: "Disabled",
          content: (
            <Example code={`<Checkbox disabled label="Off and locked" />\n<Checkbox disabled defaultChecked label="On and locked" />`}>
              <Checkbox disabled label="Off and locked" />
              <Checkbox disabled defaultChecked label="On and locked" />
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "checked / defaultChecked", type: "boolean", description: "Controlled or initial state." },
              { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Called on toggle. onChange also works." },
              { name: "indeterminate", type: "boolean", default: "false", description: "Mixed state with a dash." },
              { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Box 16 / 20 / 24px. The row is always at least 44px tall." },
              { name: "tone", type: '"primary" | "liquid"', default: '"primary"', description: "Flat fill when checked, or the liquid gradient as an accent." },
              { name: "label / description", type: "ReactNode", description: "Text next to the box; description is linked with aria-describedby." },
              { name: "error", type: "ReactNode | true", description: "Red border; a message also appears with an icon." },
              { name: "...props", type: "InputHTMLAttributes", description: "name, value, required, etc. go to the native input." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: (
            <ul className="m-0 flex list-disc flex-col gap-2 pl-5 text-fg-subtle">
              <li>A native input type="checkbox", visually hidden, inside a label. Space toggles it and forms submit it.</li>
              <li>indeterminate is set on the native input, so screen readers announce "mixed".</li>
              <li>Errors use color, an icon and text, linked with aria-describedby.</li>
            </ul>
          ),
        },
      ]}
    />
  );
}

/* ---------------- Radio ---------------- */
function PlanPicker() {
  const [plan, setPlan] = useState("pro");
  return (
    <Card variant="solid" className="w-full max-w-md">
      <RadioGroup label="Plan" value={plan} onValueChange={setPlan} hint={plan === "team" ? "Billed per seat." : "Cancel any time."}>
        <Radio value="free" label="Free" description="Core components" />
        <Radio value="pro" label="Pro · $129" description="Everything, plus templates" />
        <Radio value="team" label="Team · $399" description="Up to 10 seats" />
      </RadioGroup>
      <Button fullWidth>Continue</Button>
    </Card>
  );
}

export function RadioPage() {
  return (
    <DocPage
      group="Forms"
      title="Radio"
      description="Pick exactly one option from a short list. Wrap Radios in a RadioGroup and it handles names, state and arrow keys."
      importLine={`import { RadioGroup, Radio } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <RadioGroup> with <Radio value label description /> children from "@/components/ui". RadioGroup props: value + onValueChange or defaultValue, label, hint, error, orientation "vertical" | "horizontal", size "sm" | "md" | "lg", tone "primary" | "liquid" (default "primary"), disabled. Use Select instead when there are more than 5 options.`}
      sections={[
        {
          id: "basic", title: "Basic",
          content: (
            <Example code={`<RadioGroup label="Format" defaultValue="mp3">\n  <Radio value="mp3" label="MP3" />\n  <Radio value="wav" label="WAV" />\n  <Radio value="flac" label="FLAC" />\n</RadioGroup>`}>
              <RadioGroup label="Format" defaultValue="mp3">
                <Radio value="mp3" label="MP3" />
                <Radio value="wav" label="WAV" />
                <Radio value="flac" label="FLAC" />
              </RadioGroup>
            </Example>
          ),
        },
        {
          id: "sizes-tones", title: "Sizes, tones, horizontal",
          content: (
            <Example center={false} className="flex flex-col items-center gap-4" code={`<RadioGroup orientation="horizontal" size="sm" defaultValue="a">…</RadioGroup>\n<RadioGroup orientation="horizontal" size="lg" tone="liquid" defaultValue="a">…</RadioGroup>`}>
              {(["sm", "md", "lg"] as const).map((s, i) => (
                <RadioGroup key={s} aria-label={`Size ${s}`} orientation="horizontal" size={s} tone={i === 2 ? "liquid" : "primary"} defaultValue="a">
                  <Radio value="a" label={`Size ${s}`} />
                  <Radio value="b" label="Other" />
                </RadioGroup>
              ))}
            </Example>
          ),
        },
        {
          id: "description", title: "With description (controlled)",
          content: (
            <Example center={false} className="flex justify-center" code={`const [plan, setPlan] = useState("pro");\n\n<RadioGroup label="Plan" value={plan} onValueChange={setPlan}>\n  <Radio value="free" label="Free" description="Core components" />\n  …\n</RadioGroup>`}>
              <PlanPicker />
            </Example>
          ),
        },
        {
          id: "error-disabled", title: "Error and disabled",
          content: (
            <Example className="gap-12" code={`<RadioGroup label="Delivery" error="Choose a delivery option.">…</RadioGroup>\n<RadioGroup label="Region" disabled defaultValue="eu">…</RadioGroup>`}>
              <RadioGroup label="Delivery" error="Choose a delivery option.">
                <Radio value="email" label="Email" />
                <Radio value="sms" label="SMS" />
              </RadioGroup>
              <RadioGroup label="Region" disabled defaultValue="eu">
                <Radio value="eu" label="Europe" />
                <Radio value="us" label="Americas" />
              </RadioGroup>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "RadioGroup value / defaultValue", type: "string", description: "Controlled or initial selected value." },
              { name: "onValueChange", type: "(value: string) => void", description: "Called when the selection changes." },
              { name: "label / hint / error", type: "ReactNode", description: "Group label, helper text, error message with an icon." },
              { name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"', description: "Stack or row." },
              { name: "size / tone / disabled", type: "as Checkbox", description: "Passed to every Radio in the group." },
              { name: "Radio value", type: "string", description: "Required. The value of this option." },
              { name: "Radio label / description", type: "ReactNode", description: "Text next to the circle." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: (
            <ul className="m-0 flex list-disc flex-col gap-2 pl-5 text-fg-subtle">
              <li>role="radiogroup" with aria-labelledby on the group; native radios share one name.</li>
              <li>Tab moves into the group, arrow keys move between options.</li>
              <li>The whole row is the click target, at least 44px tall.</li>
            </ul>
          ),
        },
      ]}
    />
  );
}

/* ---------------- Select ---------------- */
const genres = ["Ambient", "Drum & bass", "House", "Techno", "Synthwave"];
const genreOptions = genres.map((g) => <option key={g} value={g.toLowerCase()}>{g}</option>);

export function SelectPage() {
  return (
    <DocPage
      group="Forms"
      title="Select"
      description="Choose one option from a list. Same field styles as Input, with a ZumZum menu: groups, descriptions, icons and a check on the chosen option."
      importLine={`import { Select } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Select> from "@/components/ui" with <option> / <optgroup> children or an options array ({ value, label, description?, icon?, disabled? } or { label, options } for groups). Props: variant "outlined" | "filled" | "underlined" | "glass", size "sm" | "md" | "lg", label, placeholder, hint, error, disabled, value / defaultValue, onValueChange(value), name. Always give it a label.`}
      sections={[
        {
          id: "basic", title: "Basic",
          content: (
            <Example center={false} className="mx-auto w-full max-w-sm" code={`<Select label="Genre" placeholder="Choose a genre">\n  <option value="ambient">Ambient</option>\n  <option value="house">House</option>\n  …\n</Select>`}>
              <Select label="Genre" placeholder="Choose a genre" hint="Used for recommendations.">{genreOptions}</Select>
            </Example>
          ),
        },
        {
          id: "variants", title: "Variants",
          content: (
            <Example center={false} className="grid gap-5 sm:grid-cols-2" code={`<Select variant="outlined" …/>\n<Select variant="filled" …/>\n<Select variant="underlined" …/>\n<Select variant="glass" …/>`}>
              {(["outlined", "filled", "underlined", "glass"] as const).map((v) => (
                <Select key={v} variant={v} label={v[0].toUpperCase() + v.slice(1)} defaultValue="house">{genreOptions}</Select>
              ))}
            </Example>
          ),
        },
        {
          id: "sizes", title: "Sizes",
          content: (
            <Example center={false} className="mx-auto flex w-full max-w-sm flex-col gap-4" code={`<Select size="sm" …/>\n<Select size="md" …/>\n<Select size="lg" …/>`}>
              {(["sm", "md", "lg"] as const).map((s) => (
                <Select key={s} size={s} aria-label={`Size ${s}`} defaultValue="techno">{genreOptions}</Select>
              ))}
            </Example>
          ),
        },
        {
          id: "groups", title: "Groups and descriptions",
          description: "Use <optgroup> children or the options prop. Groups get a mono label and a divider between them.",
          content: (
            <Example center={false} className="grid gap-5 sm:grid-cols-2" code={`<Select label="Genre" placeholder="Choose a genre">\n  <optgroup label="Electronic">\n    <option value="house">House</option>\n    <option value="techno">Techno</option>\n  </optgroup>\n  <optgroup label="Acoustic">…</optgroup>\n</Select>\n\n<Select label="Plan" options={[\n  { value: "free", label: "Free", description: "1 project" },\n  { value: "pro", label: "Pro", description: "Unlimited projects" },\n]} />`}>
              <Select label="Genre" placeholder="Choose a genre" defaultValue="house">
                <optgroup label="Electronic">
                  <option value="house">House</option>
                  <option value="techno">Techno</option>
                  <option value="ambient">Ambient</option>
                </optgroup>
                <optgroup label="Acoustic">
                  <option value="jazz">Jazz</option>
                  <option value="soul">Soul</option>
                </optgroup>
              </Select>
              <Select
                label="Plan"
                defaultValue="pro"
                options={[
                  { value: "free", label: "Free", description: "1 project, community support" },
                  { value: "pro", label: "Pro", description: "Unlimited projects" },
                  { value: "team", label: "Team", description: "Coming soon", disabled: true },
                ]}
              />
            </Example>
          ),
        },
        {
          id: "states", title: "Error and disabled",
          content: (
            <Example center={false} className="grid gap-5 sm:grid-cols-2" code={`<Select label="Genre" placeholder="Choose a genre" error="Pick a genre to continue." />\n<Select label="Region" disabled defaultValue="eu" />`}>
              <Select label="Genre" placeholder="Choose a genre" error="Pick a genre to continue.">{genreOptions}</Select>
              <Select label="Region" disabled defaultValue="eu"><option value="eu">Europe</option></Select>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "variant", type: '"outlined" | "filled" | "underlined" | "glass"', default: '"outlined"', description: "Same as Input." },
              { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Height 36 / 48 / 56px." },
              { name: "label", type: "ReactNode", description: "Visible label. Or pass aria-label." },
              { name: "placeholder", type: "string", description: "Shown in placeholder color while nothing is chosen." },
              { name: "options", type: "SelectOption[] | SelectGroup[]", description: "Data instead of <option> children: value, label, description, icon, disabled; groups as { label, options }." },
              { name: "value / defaultValue", type: "string", description: "Chosen value, controlled or not." },
              { name: "onValueChange", type: "(value: string) => void", description: "Called when an option is chosen." },
              { name: "name", type: "string", description: "Form field name (hidden input)." },
              { name: "hint / error", type: "ReactNode", description: "Helper text or error message with an icon." },
              { name: "...props", type: "ButtonHTMLAttributes", description: "Passed to the trigger button (aria-label, onBlur…)." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: (
            <ul className="m-0 flex list-disc flex-col gap-2 pl-5 text-fg-subtle">
              <li>WAI-ARIA select-only combobox: focus stays on the field, the active option is announced via aria-activedescendant.</li>
              <li>Keyboard: Enter, Space or arrows open; arrows, Home and End move; Enter or Space choose; Esc closes; typing jumps to an option.</li>
              <li>More than ~15 options or a need for search: use a Combobox (coming later).</li>
            </ul>
          ),
        },
      ]}
    />
  );
}
