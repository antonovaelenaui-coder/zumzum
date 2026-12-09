import { useState } from "react";
import {
  CalendarRange, CreditCard, Grid2x2, List, Plus, Search, Share2, SlidersHorizontal, Trash2, UserRound,
} from "lucide-react";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger, Breadcrumbs, Button, Calendar, DatePicker, EmptyState,
  FileUpload, Input, Pagination, Popover, Progress, SegmentedControl, Slider, Switch,
} from "../../components/ui";
import { DocPage, Example, Label, PropsTable } from "../blocks";

const a11y = (items: string[]) => (
  <ul className="m-0 flex list-disc flex-col gap-2 pl-5 text-fg-subtle">{items.map((t) => <li key={t}>{t}</li>)}</ul>
);

/* ---------------- Progress ---------------- */
export function ProgressPage() {
  const [v, setV] = useState(40);
  return (
    <DocPage
      group="Feedback"
      title="Progress"
      description="Shows how much of a known amount is done: an upload, onboarding steps, storage used. Always has a value, never spins forever."
      importLine={`import { Progress } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Progress> from "@/components/ui" for known amounts of work. Props: value, max (100), size "sm" | "md" | "lg", tone "primary" | "liquid" | "success" | "warning" | "error", label, showValue (true for %, or a node like "3 of 5"), hint. Always give a label or aria-label. ZumZum has no indeterminate progress or spinners outside Button.`}
      sections={[
        {
          id: "basic", title: "Label and value",
          content: (
            <Example center={false} code={`<Progress label="Uploading report.pdf" value={${v}} showValue />\n<Progress label="Profile" value={3} max={5} showValue="3 of 5 steps" hint="Add a photo to finish." />`}>
              <div className="w-full flex max-w-md flex-col gap-6">
                <Progress label="Uploading report.pdf" value={v} showValue />
                <Progress label="Profile" value={3} max={5} showValue="3 of 5 steps" hint="Add a photo to finish." />
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => setV((x) => Math.max(0, x - 20))}>−20</Button>
                  <Button size="sm" variant="outline" onClick={() => setV((x) => Math.min(100, x + 20))}>+20</Button>
                </div>
              </div>
            </Example>
          ),
        },
        {
          id: "tones", title: "Tones and sizes",
          description: "Primary by default. Liquid is an accent for one bar per screen. Status tones say whether the amount is fine, close to a limit or over it.",
          content: (
            <Example center={false} code={`<Progress aria-label="Primary" value={60} size="sm" />\n<Progress aria-label="Liquid" value={60} tone="liquid" />\n<Progress label="Storage" value={92} tone="warning" size="lg" showValue />`}>
              <div className="w-full flex max-w-md flex-col gap-5">
                <Progress aria-label="Primary" value={60} size="sm" />
                <Progress aria-label="Liquid" value={60} tone="liquid" />
                <Progress label="Seats used" value={7} max={10} tone="success" showValue="7 of 10" />
                <Progress label="Storage" value={92} tone="warning" size="lg" showValue />
                <Progress label="API calls" value={100} tone="error" showValue="Limit reached" />
              </div>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "value", type: "number", description: "Current amount, from 0 to max." },
              { name: "max", type: "number", default: "100", description: "Full amount." },
              { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Bar height 4 / 8 / 12px." },
              { name: "tone", type: '"primary" | "liquid" | "success" | "warning" | "error"', default: '"primary"', description: "Fill color." },
              { name: "label", type: "ReactNode", description: "Visible name above the bar." },
              { name: "showValue", type: "boolean | ReactNode", description: "true shows the percent; a node shows your own text." },
              { name: "hint", type: "ReactNode", description: "Helper text under the bar." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "role=\"progressbar\" with aria-valuenow, aria-valuemin, aria-valuemax and aria-valuetext.",
            "The label names the bar; without one, pass aria-label.",
            "Status tones are paired with text (\"Limit reached\"), so color is not the only signal.",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- Empty state ---------------- */
export function EmptyStatePage() {
  return (
    <DocPage
      group="Feedback"
      title="Empty state"
      description="Fills a list, table or page that has nothing to show yet. Says why it's empty and offers the next step."
      importLine={`import { EmptyState } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <EmptyState> from "@/components/ui" when a list, table or page has no content. Props: icon (Lucide), title, description, actions (one primary Button, optionally a second), size "sm" | "md", bordered. Write the title as what's missing ("No projects yet"), the description as what to do.`}
      sections={[
        {
          id: "page", title: "First use",
          description: "Nothing created yet: explain the value and give one clear action.",
          content: (
            <Example center={false} code={`<EmptyState\n  icon={<Grid2x2 />}\n  title="No projects yet"\n  description="Projects keep files, people and deadlines in one place."\n  actions={<Button iconLeft={<Plus />}>New project</Button>}\n/>`}>
              <EmptyState
                icon={<Grid2x2 />}
                title="No projects yet"
                description="Projects keep files, people and deadlines in one place."
                actions={<Button iconLeft={<Plus />}>New project</Button>}
              />
            </Example>
          ),
        },
        {
          id: "small", title: "No results, small and bordered",
          description: "Inside a card, table or search: size sm. bordered draws a dashed outline where the content would be.",
          content: (
            <Example center={false} code={`<EmptyState size="sm" bordered icon={<Search />} title="No results for “invoice”"\n  description="Check the spelling or clear the filters."\n  actions={<Button size="sm" variant="outline">Clear filters</Button>} />`}>
              <EmptyState
                size="sm"
                bordered
                icon={<Search />}
                title="No results for “invoice”"
                description="Check the spelling or clear the filters."
                actions={<Button size="sm" variant="outline">Clear filters</Button>}
              />
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "icon", type: "ReactNode", description: "Lucide icon in a soft circle. Decorative." },
              { name: "title", type: "ReactNode", description: "What's missing." },
              { name: "description", type: "ReactNode", description: "Why, and what to do next." },
              { name: "actions", type: "ReactNode", description: "One primary button, optionally a second." },
              { name: "size", type: '"sm" | "md"', default: '"md"', description: "sm inside cards and tables, md for pages." },
              { name: "bordered", type: "boolean", default: "false", description: "Dashed outline around the area." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "The icon is hidden from screen readers; the title carries the meaning.",
            "When the empty state appears after a search, announce it with a live region (role=\"status\" on a wrapper).",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- Popover ---------------- */
export function PopoverPage() {
  const [link, setLink] = useState(true);
  return (
    <DocPage
      group="Overlays"
      title="Popover"
      description="A small panel next to a button with things to do inside: a share form, filters, quick settings. The page behind stays usable."
      importLine={`import { Popover } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Popover> from "@/components/ui" for small interactive panels anchored to a button. Props: trigger (one Button), title, side, align, open/defaultOpen/onOpenChange, showClose, children (or a function that receives close). Use Tooltip for plain hints, DropdownMenu for lists of actions, Dialog when the user must finish before going on.`}
      sections={[
        {
          id: "basic", title: "Share panel",
          content: (
            <Example code={`<Popover\n  title="Share project"\n  showClose\n  trigger={<Button variant="outline" iconLeft={<Share2 />}>Share</Button>}\n>\n  {(close) => (\n    <>\n      <Input aria-label="Email" placeholder="name@example.com" size="sm" />\n      <Switch size="sm" label="Anyone with the link can view" />\n      <Button size="sm" onClick={close}>Send invite</Button>\n    </>\n  )}\n</Popover>`}>
              <Popover title="Share project" showClose trigger={<Button variant="outline" iconLeft={<Share2 />}>Share</Button>}>
                {(close) => (
                  <div className="flex w-72 max-w-full flex-col gap-3">
                    <Input aria-label="Email" placeholder="name@example.com" size="sm" />
                    <Switch size="sm" label="Anyone with the link can view" checked={link} onCheckedChange={setLink} />
                    <Button size="sm" onClick={close}>Send invite</Button>
                  </div>
                )}
              </Popover>
            </Example>
          ),
        },
        {
          id: "filters", title: "Quick settings",
          content: (
            <Example code={`<Popover aria-label="Display settings" align="end"\n  trigger={<Button variant="ghost" iconOnly aria-label="Display settings"><SlidersHorizontal /></Button>}>\n  <Slider label="Card size" defaultValue={50} />\n</Popover>`}>
              <Popover aria-label="Display settings" align="end" trigger={<Button variant="ghost" iconOnly aria-label="Display settings"><SlidersHorizontal /></Button>}>
                <div className="flex w-64 max-w-full flex-col gap-1">
                  <Slider label="Card size" defaultValue={50} />
                  <Switch size="sm" label="Show descriptions" defaultChecked />
                </div>
              </Popover>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "trigger", type: "ReactElement", description: "One button. Gets aria-expanded and the click handler." },
              { name: "title", type: "ReactNode", description: "Heading in the panel and its accessible name." },
              { name: "side", type: '"top" | "bottom" | "left" | "right"', default: '"bottom"', description: "Flips when there is no room." },
              { name: "align", type: '"start" | "center" | "end"', default: '"start"', description: "Edge aligned with the trigger." },
              { name: "open / defaultOpen / onOpenChange", type: "boolean / boolean / (open) => void", description: "Controlled or uncontrolled." },
              { name: "showClose", type: "boolean", default: "false", description: "Close button in the corner." },
              { name: "children", type: "ReactNode | (close) => ReactNode", description: "Panel content. The function form gets close()." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "Non-modal role=\"dialog\" named by the title or aria-label; the trigger has aria-expanded and aria-controls.",
            "Focus moves to the first control inside. Escape closes and returns focus to the trigger.",
            "Clicking outside or tabbing out closes it without moving focus.",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- Breadcrumbs ---------------- */
const crumbs = [
  { label: "Home", href: "#/breadcrumbs" },
  { label: "Projects", href: "#/breadcrumbs" },
  { label: "Marketing", href: "#/breadcrumbs" },
  { label: "Campaigns", href: "#/breadcrumbs" },
  { label: "Q4 launch" },
];

export function BreadcrumbsPage() {
  return (
    <DocPage
      group="Navigation"
      title="Breadcrumbs"
      description="Shows where the page sits in the hierarchy and links back up. On mobile it becomes one back link to the parent page."
      importLine={`import { Breadcrumbs } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Breadcrumbs> from "@/components/ui" above the page title. Props: items [{ label, href }] (the last item is the current page, no href), maxItems (default 4, the middle collapses into "…"), collapseOnMobile (default true: below 768px only a back link to the parent shows).`}
      sections={[
        {
          id: "basic", title: "Basic",
          content: (
            <Example code={`<Breadcrumbs items={[\n  { label: "Home", href: "/" },\n  { label: "Projects", href: "/projects" },\n  { label: "Q4 launch" },\n]} />`}>
              <Breadcrumbs items={[crumbs[0], crumbs[1], crumbs[4]]} />
            </Example>
          ),
        },
        {
          id: "collapsed", title: "Long paths",
          description: "Above maxItems the middle items collapse into a button. Click it to show the full path.",
          content: (
            <Example code={`<Breadcrumbs maxItems={3} items={[Home, Projects, Marketing, Campaigns, "Q4 launch"]} />`}>
              <Breadcrumbs maxItems={3} items={crumbs} />
            </Example>
          ),
        },
        {
          id: "mobile", title: "On mobile",
          description: "Below 768px the trail becomes one back link to the parent page. Resize the window to see it. Turn it off with collapseOnMobile={false}.",
          content: (
            <Example code={`<Breadcrumbs collapseOnMobile={false} items={…} />`}>
              <Breadcrumbs collapseOnMobile={false} items={[crumbs[0], crumbs[1], crumbs[4]]} />
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "items", type: "{ label, href?, onClick? }[]", description: "Path from the root. The last item is the current page." },
              { name: "maxItems", type: "number", default: "4", description: "Above this the middle collapses into “…”." },
              { name: "collapseOnMobile", type: "boolean", default: "true", description: "Below 768px show only a back link to the parent." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "nav with aria-label=\"Breadcrumb\" and an ordered list.",
            "The current page has aria-current=\"page\" and is not a link.",
            "Separators are decorative icons hidden from screen readers. The “…” button is labelled “Show all breadcrumbs”.",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- Pagination ---------------- */
export function PaginationPage() {
  const [p, setP] = useState(6);
  const [q, setQ] = useState(2);
  const [l, setL] = useState(3);
  return (
    <DocPage
      group="Navigation"
      title="Pagination"
      description="Moves between pages of a list or table. Below 768px it shrinks to Prev · Page 3 of 10 · Next, so it always fits."
      importLine={`import { Pagination } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Pagination> from "@/components/ui" under long lists and tables. Props: page (from 1), pageCount, onPageChange, siblings (1), getHref (render pages as links), tone "primary" | "liquid" (default "primary"; liquid is an accent, one per screen). Below 768px it shows Prev, "Page X of Y" and Next only.`}
      sections={[
        {
          id: "basic", title: "Many pages",
          description: "First, last and the current page with its neighbours; ellipses fill the gaps.",
          content: (
            <Example code={`const [page, setPage] = useState(6);\n<Pagination page={page} pageCount={20} onPageChange={setPage} />`}>
              <Pagination page={p} pageCount={20} onPageChange={setP} />
            </Example>
          ),
        },
        {
          id: "few", title: "Few pages",
          content: (
            <Example code={`<Pagination page={page} pageCount={5} onPageChange={setPage} />`}>
              <Pagination page={q} pageCount={5} onPageChange={setQ} />
            </Example>
          ),
        },
        {
          id: "liquid", title: "Liquid",
          description: "The current page gets the liquid gradient. An accent: use it on one control per screen.",
          content: (
            <Example code={`<Pagination tone="liquid" page={page} pageCount={8} onPageChange={setPage} />`}>
              <Pagination tone="liquid" page={l} pageCount={8} onPageChange={setL} />
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "page", type: "number", description: "Current page, from 1." },
              { name: "pageCount", type: "number", description: "Total pages." },
              { name: "onPageChange", type: "(page: number) => void", description: "Called with the new page." },
              { name: "siblings", type: "number", default: "1", description: "Pages shown on each side of the current one." },
              { name: "getHref", type: "(page: number) => string", description: "Render pages as links instead of buttons." },
              { name: "tone", type: '"primary" | "liquid"', default: '"primary"', description: "Current page: flat primary or the liquid gradient." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "nav with aria-label=\"Pagination\"; the current page has aria-current=\"page\".",
            "Page buttons are labelled “Page 4”; Previous and Next are disabled with aria-disabled at the ends.",
            "Targets are 44px on mobile and 36px from 768px.",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- Accordion ---------------- */
const faq = [
  ["plans", "Can I change plans later?", "Yes. Switch plans any time in Billing. We charge or refund the difference on the next invoice."],
  ["team", "How many people can join a workspace?", "Up to 10 on Free and unlimited on Pro. Guests don't count as seats."],
  ["export", "Can I export my data?", "Export any project as CSV or JSON from its settings. Exports keep comments and history."],
];

export function AccordionPage() {
  return (
    <DocPage
      group="Data"
      title="Accordion"
      description="Sections that open and close in place. Good for FAQ, settings groups and long forms on small screens."
      importLine={`import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Accordion> from "@/components/ui": <Accordion type="single" | "multiple" variant="flush" | "separated" defaultValue={["a"]}><AccordionItem value="a"><AccordionTrigger level={3}>Question</AccordionTrigger><AccordionContent>Answer</AccordionContent></AccordionItem></Accordion>. Set the trigger's heading level to fit the page outline.`}
      sections={[
        {
          id: "flush", title: "Flush",
          description: "Lines between items. One open at a time (type single).",
          content: (
            <Example center={false} code={`<Accordion defaultValue={["plans"]}>\n  <AccordionItem value="plans">\n    <AccordionTrigger>Can I change plans later?</AccordionTrigger>\n    <AccordionContent>Yes. Switch plans any time in Billing…</AccordionContent>\n  </AccordionItem>\n  …\n</Accordion>`}>
              <Accordion defaultValue={["plans"]}>
                {faq.map(([v, q, a]) => (
                  <AccordionItem key={v} value={v}>
                    <AccordionTrigger>{q}</AccordionTrigger>
                    <AccordionContent>{a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Example>
          ),
        },
        {
          id: "separated", title: "Separated, several open",
          description: "Each item is a card. type multiple lets any number stay open.",
          content: (
            <Example center={false} code={`<Accordion type="multiple" variant="separated">\n  <AccordionItem value="profile">\n    <AccordionTrigger icon={<UserRound />}>Profile</AccordionTrigger>\n    <AccordionContent>…</AccordionContent>\n  </AccordionItem>\n</Accordion>`}>
              <Accordion type="multiple" variant="separated" defaultValue={["profile"]}>
                <AccordionItem value="profile">
                  <AccordionTrigger icon={<UserRound />}>Profile</AccordionTrigger>
                  <AccordionContent><Input label="Display name" defaultValue="Anna K." size="sm" /></AccordionContent>
                </AccordionItem>
                <AccordionItem value="billing">
                  <AccordionTrigger icon={<CreditCard />}>Billing</AccordionTrigger>
                  <AccordionContent>Pro plan, renews on 1 January.</AccordionContent>
                </AccordionItem>
                <AccordionItem value="danger" disabled>
                  <AccordionTrigger icon={<Trash2 />}>Delete workspace (owners only)</AccordionTrigger>
                  <AccordionContent>…</AccordionContent>
                </AccordionItem>
              </Accordion>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "type", type: '"single" | "multiple"', default: '"single"', description: "One open at a time, or any number." },
              { name: "variant", type: '"flush" | "separated"', default: '"flush"', description: "Lines between items, or cards." },
              { name: "value / defaultValue / onValueChange", type: "string[]", description: "Open items. Controlled or uncontrolled." },
              { name: "AccordionItem value", type: "string", description: "Item id. disabled locks it." },
              { name: "AccordionTrigger level", type: "2 | 3 | 4 | 5 | 6", default: "3", description: "Heading level around the button." },
              { name: "AccordionTrigger icon", type: "ReactNode", description: "Icon before the title." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "Each header is a button inside a heading, with aria-expanded and aria-controls.",
            "Panels are regions labelled by their header; closed panels are inert, so their controls can't be tabbed to.",
            "Arrow Up and Down, Home and End move between headers.",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- Slider ---------------- */
export function SliderPage() {
  const [vol, setVol] = useState(60);
  return (
    <DocPage
      group="Forms"
      title="Slider"
      description="Picks a number in a range by dragging: volume, budget, radius. Built on the native range input, so keyboard and screen readers work out of the box."
      importLine={`import { Slider } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Slider> from "@/components/ui" for a number in a range where the exact value matters less than the feel. Props: value/defaultValue/onValueChange, min, max, step, label, hint, showValue (true or a formatter), tone "primary" | "liquid", disabled. For exact numbers use Input type="number".`}
      sections={[
        {
          id: "basic", title: "Label and value",
          content: (
            <Example center={false} code={`<Slider label="Volume" value={volume} onValueChange={setVolume} showValue={(v) => \`\${v}%\`} />\n<Slider label="Budget" min={0} max={5000} step={100} defaultValue={1200} showValue={(v) => \`$\${v}\`} hint="Per month." />`}>
              <div className="w-full flex max-w-md flex-col gap-4">
                <Slider label="Volume" value={vol} onValueChange={setVol} showValue={(v) => `${v}%`} />
                <Slider label="Budget" min={0} max={5000} step={100} defaultValue={1200} showValue={(v) => `$${v.toLocaleString("en-US")}`} hint="Per month." />
              </div>
            </Example>
          ),
        },
        {
          id: "tones", title: "Liquid and disabled",
          content: (
            <Example center={false} code={`<Slider label="Glow" tone="liquid" defaultValue={70} />\n<Slider label="Locked" defaultValue={30} disabled />`}>
              <div className="w-full flex max-w-md flex-col gap-4">
                <Slider label="Glow" tone="liquid" defaultValue={70} />
                <Slider label="Locked" defaultValue={30} disabled />
              </div>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "value / defaultValue", type: "number", description: "Controlled or uncontrolled value." },
              { name: "onValueChange", type: "(value: number) => void", description: "Called while dragging." },
              { name: "min / max / step", type: "number", default: "0 / 100 / 1", description: "Range and step." },
              { name: "label", type: "ReactNode", description: "Visible label." },
              { name: "showValue", type: "boolean | (value) => ReactNode", description: "Current value next to the label." },
              { name: "hint", type: "ReactNode", description: "Helper text under the track." },
              { name: "tone", type: '"primary" | "liquid"', default: '"primary"', description: "Fill of the active part." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "Native input type=\"range\" linked to its label; the value is shown in an output element.",
            "Arrow keys move by step, Page Up and Down by larger steps, Home and End to the ends.",
            "The row is 44px tall for touch; the thumb is 24px with a visible focus ring.",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- Segmented control ---------------- */
export function SegmentedControlPage() {
  const [view, setView] = useState("grid");
  return (
    <DocPage
      group="Forms"
      title="Segmented control"
      description="Picks one of 2–5 options in place: view mode, period, units. Works like a radio group. To switch panels of content, use Tabs."
      importLine={`import { SegmentedControl } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <SegmentedControl> from "@/components/ui" to choose one of 2–5 short options. Props: options [{ value, label, icon?, disabled?, aria-label? }], value/defaultValue/onValueChange, size "sm" | "md" | "lg", tone "neutral" | "primary" | "liquid" (liquid is an accent, one per screen), fullWidth, aria-label (required).`}
      sections={[
        {
          id: "basic", title: "Basic",
          content: (
            <Example code={`<SegmentedControl aria-label="Period" defaultValue="month" options={[\n  { value: "week", label: "Week" },\n  { value: "month", label: "Month" },\n  { value: "year", label: "Year" },\n]} />\n<SegmentedControl tone="primary" … />\n<SegmentedControl tone="liquid" … />`}>
              <SegmentedControl aria-label="Period" defaultValue="month" options={[{ value: "week", label: "Week" }, { value: "month", label: "Month" }, { value: "year", label: "Year" }]} />
              <SegmentedControl aria-label="Period" tone="primary" defaultValue="month" options={[{ value: "week", label: "Week" }, { value: "month", label: "Month" }, { value: "year", label: "Year" }]} />
              <SegmentedControl aria-label="Period" tone="liquid" defaultValue="month" options={[{ value: "week", label: "Week" }, { value: "month", label: "Month" }, { value: "year", label: "Year" }]} />
            </Example>
          ),
        },
        {
          id: "icons", title: "Icons and sizes",
          content: (
            <Example code={`<SegmentedControl size="sm" aria-label="View" value={view} onValueChange={setView} options={[\n  { value: "grid", label: null, icon: <Grid2x2 />, "aria-label": "Grid" },\n  { value: "list", label: null, icon: <List />, "aria-label": "List" },\n]} />`}>
              <SegmentedControl size="sm" aria-label="View" value={view} onValueChange={setView} options={[
                { value: "grid", label: null, icon: <Grid2x2 />, "aria-label": "Grid" },
                { value: "list", label: null, icon: <List />, "aria-label": "List" },
              ]} />
              <SegmentedControl size="lg" aria-label="View" value={view} onValueChange={setView} options={[
                { value: "grid", label: "Grid", icon: <Grid2x2 /> },
                { value: "list", label: "List", icon: <List /> },
                { value: "calendar", label: "Calendar", icon: <CalendarRange />, disabled: true },
              ]} />
            </Example>
          ),
        },
        {
          id: "full", title: "Full width",
          description: "Segments share the width. Use it on mobile and in narrow panels.",
          content: (
            <Example center={false} code={`<SegmentedControl fullWidth aria-label="Units" options={[…]} />`}>
              <SegmentedControl fullWidth aria-label="Units" options={[{ value: "km", label: "Kilometres" }, { value: "mi", label: "Miles" }]} />
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "options", type: "{ value, label, icon?, disabled?, aria-label? }[]", description: "2–5 options. Icon-only options need aria-label." },
              { name: "value / defaultValue / onValueChange", type: "string", default: "first option", description: "Controlled or uncontrolled." },
              { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Segment height 28 / 40 / 48px." },
              { name: "tone", type: '"neutral" | "primary" | "liquid"', default: '"neutral"', description: "Raised white segment, a primary fill, or the liquid gradient (accent)." },
              { name: "fullWidth", type: "boolean", default: "false", description: "Segments share the width." },
              { name: "aria-label", type: "string", description: "Name of the group. Required." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "role=\"radiogroup\" with role=\"radio\" segments and aria-checked.",
            "One tab stop; arrow keys move and select, Home and End jump to the ends.",
            "Use Tabs instead when each option shows a different panel of content.",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- File upload ---------------- */
export function FileUploadPage() {
  return (
    <DocPage
      group="Forms"
      title="File upload"
      description="Picks files by click or drag and drop and lists them with a remove button. It only collects files: sending them is up to your app."
      importLine={`import { FileUpload } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <FileUpload> from "@/components/ui" to pick files. Props: label, hint (formats and size), error, accept, multiple, maxSize (bytes; bigger files are rejected with a message), files/onFilesChange, disabled, name. Show a <Progress> per file while your app uploads.`}
      sections={[
        {
          id: "basic", title: "Several files",
          content: (
            <Example center={false} code={`<FileUpload label="Attachments" multiple accept="image/*,.pdf" maxSize={5 * 1024 * 1024}\n  hint="PNG, JPG or PDF, up to 5 MB each." />`}>
              <div className="w-full max-w-lg">
                <FileUpload label="Attachments" multiple accept="image/*,.pdf" maxSize={5 * 1024 * 1024} hint="PNG, JPG or PDF, up to 5 MB each." />
              </div>
            </Example>
          ),
        },
        {
          id: "states", title: "Error and disabled",
          content: (
            <Example center={false} code={`<FileUpload label="Avatar" accept="image/*" error="Add a photo to continue." />\n<FileUpload label="Contract" disabled hint="Available after approval." />`}>
              <div className="w-full flex max-w-lg flex-col gap-6">
                <FileUpload label="Avatar" accept="image/*" error="Add a photo to continue." />
                <FileUpload label="Contract" disabled hint="Available after approval." />
              </div>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "label", type: "ReactNode", description: "Visible label." },
              { name: "hint", type: "ReactNode", description: "Formats and limits, inside the drop area." },
              { name: "error", type: "ReactNode", description: "Error for the field. Rejected files show their own message." },
              { name: "accept", type: "string", description: "Like the native input: \"image/*\", \".pdf\"." },
              { name: "multiple", type: "boolean", default: "false", description: "Allow several files." },
              { name: "maxSize", type: "number", description: "Max file size in bytes." },
              { name: "files / onFilesChange", type: "File[] / (files) => void", description: "Controlled list." },
              { name: "disabled / name", type: "boolean / string", description: "Native input attributes." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "A real file input linked to the label, so keyboard users press Enter or Space to choose files.",
            "Drag and drop is an extra, never the only way.",
            "Errors use role=\"alert\" with an icon and text. Remove buttons are labelled with the file name.",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- Date picker ---------------- */
export function DatePickerPage() {
  const [d, setD] = useState<Date | null>(null);
  const [cal, setCal] = useState<Date | null>(new Date());
  const [lq, setLq] = useState<Date | null>(null);
  const today = new Date();
  return (
    <DocPage
      group="Forms"
      title="Date picker"
      description="A field that opens a calendar to pick one day. Calendar also works on its own, right on the page."
      importLine={`import { DatePicker, Calendar } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <DatePicker> from "@/components/ui" to pick one date. Props: label, hint, error, placeholder, variant and size (same as Input), value/defaultValue/onValueChange (Date), min, max, isDateDisabled, weekStartsOn (1 = Monday), locale, tone "primary" | "liquid" (selected day; liquid is an accent), name (posts yyyy-mm-dd). The calendar panel is as wide as the field. Use <Calendar> (same tone prop) for an always-visible month grid.`}
      sections={[
        {
          id: "basic", title: "Field",
          content: (
            <Example center={false} code={`const [date, setDate] = useState<Date | null>(null);\n<DatePicker label="Due date" value={date} onValueChange={setDate} hint="We'll remind you a day before." />`}>
              <div className="w-full flex max-w-sm flex-col gap-6">
                <DatePicker label="Due date" value={d} onValueChange={setD} hint="We'll remind you a day before." />
              </div>
            </Example>
          ),
        },
        {
          id: "limits", title: "Limits and errors",
          description: "min and max block days outside the range; isDateDisabled blocks any other day, like weekends.",
          content: (
            <Example center={false} code={`<DatePicker label="Delivery" min={today} isDateDisabled={(d) => d.getDay() === 0 || d.getDay() === 6} hint="Weekdays only." />\n<DatePicker label="Start date" variant="filled" error="Pick a start date." />`}>
              <div className="w-full flex max-w-sm flex-col gap-6">
                <DatePicker label="Delivery" min={today} isDateDisabled={(x) => x.getDay() === 0 || x.getDay() === 6} hint="Weekdays only." />
                <DatePicker label="Start date" variant="filled" error="Pick a start date." />
              </div>
            </Example>
          ),
        },
        {
          id: "liquid", title: "Liquid",
          description: "The selected day gets the liquid gradient. An accent: one per screen.",
          content: (
            <Example center={false} code={`<DatePicker label="Trip starts" tone="liquid" value={date} onValueChange={setDate} />`}>
              <div className="w-full flex max-w-sm flex-col gap-6">
                <DatePicker label="Trip starts" tone="liquid" value={lq} onValueChange={setLq} />
              </div>
            </Example>
          ),
        },
        {
          id: "calendar", title: "Calendar",
          content: (
            <Example code={`<Calendar value={date} onValueChange={setDate} />`}>
              <div className="flex flex-col items-center gap-3">
                <div className="rounded-card border border-line bg-surface-raised p-3"><Calendar value={cal} onValueChange={setCal} /></div>
                <Label>{cal ? cal.toDateString() : "No date"}</Label>
              </div>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "value / defaultValue / onValueChange", type: "Date | null", description: "Controlled or uncontrolled date." },
              { name: "label / hint / error / placeholder", type: "ReactNode", description: "Same as Input." },
              { name: "variant / size", type: "InputVariant / InputSize", default: '"outlined" / "md"', description: "Same as Input." },
              { name: "min / max", type: "Date", description: "Earliest and latest day." },
              { name: "isDateDisabled", type: "(date) => boolean", description: "Block any other day." },
              { name: "weekStartsOn", type: "0 | 1", default: "1", description: "Sunday or Monday." },
              { name: "locale", type: "string", default: '"en-US"', description: "Month and weekday names, field format." },
              { name: "tone", type: '"primary" | "liquid"', default: '"primary"', description: "Selected day: flat primary or the liquid gradient. Also on Calendar." },
              { name: "name", type: "string", description: "Posts the date as yyyy-mm-dd." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "The field is a button with aria-haspopup=\"dialog\"; Arrow Down or click opens the calendar.",
            "The calendar is a grid: arrows move by day and week, Home and End to the week edges, Page Up and Down by month (with Shift, by year).",
            "Every day has a full label (“Wednesday, 9 December 2026”); today has aria-current=\"date\".",
            "Escape closes and returns focus to the field. Day buttons are 44px on mobile.",
          ]),
        },
      ]}
    />
  );
}
