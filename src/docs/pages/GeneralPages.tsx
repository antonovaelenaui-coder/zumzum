import { useState } from "react";
import {
  Bell, Copy, CreditCard, Folder, Home, Inbox, LifeBuoy, LogOut, MoreHorizontal, Pencil, Settings, Share2, Trash2, Users,
} from "lucide-react";
import {
  Alert, Avatar, Badge, Button, Dialog, Drawer, DropdownMenu, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator,
  Input, Navbar, Sidebar, SidebarItem, SidebarSection, Switch, Table, TableBody, TableCaption, TableCell, TableHead,
  TableHeader, TableRow, Textarea, useToast, type SortDirection,
} from "../../components/ui";
import { CodeBlock, DocPage, Example, PropsTable } from "../blocks";
import { brandGroup, leaf } from "../tokens";

const a11y = (items: string[]) => (
  <ul className="m-0 flex list-disc flex-col gap-2 pl-5 text-fg-subtle">{items.map((t) => <li key={t}>{t}</li>)}</ul>
);

/* ---------------- Layout (foundations) ---------------- */
export function LayoutPage() {
  return (
    <DocPage
      group="Foundations"
      title="Layout"
      description="Page container, side gutters, grid and section spacing. Two modes like the type scale: mobile below 768px, desktop from 768px."
      sections={[
        {
          id: "tokens", title: "Tokens",
          content: (
            <PropsTable variant="tokens" rows={[
              { name: "--zz-container-narrow", type: "720px", description: "Reading width: articles, forms, settings. max-w-narrow" },
              { name: "--zz-container-default", type: "1200px", description: "Most pages. max-w-default" },
              { name: "--zz-container-wide", type: "1440px", description: "Dashboards, full-bleed layouts. max-w-wide" },
              { name: "--zz-layout-gutter", type: "16 → 32px", description: "Side padding of the page. p-gutter, px-gutter" },
              { name: "--zz-layout-grid-columns", type: "4 → 12", description: "Columns of the page grid." },
              { name: "--zz-layout-grid-gap", type: "16 → 24px", description: "Gap between columns and cards. gap-grid" },
              { name: "--zz-layout-section-gap", type: "64 → 128px", description: "Space between page sections. py-section, gap-section" },
              { name: "--zz-layout-stack-gap", type: "32 → 48px", description: "Space between blocks inside a section. gap-stack" },
            ]} />
          ),
        },
        {
          id: "container", title: "Container",
          description: "zz-container centers the content, caps its width and adds the gutters. Add zz-container-narrow or zz-container-wide to change the width.",
          content: (
            <>
              <CodeBlock className="rounded-card" code={`<main className="zz-container">…</main>\n<article className="zz-container zz-container-narrow">…</article>`} />
              <div className="rounded-card border border-dashed border-line-strong bg-surface-neutral py-4">
                <div className="zz-container zz-container-narrow">
                  <div className="rounded-[var(--zz-radius-sm)] bg-surface-raised p-4 text-center font-mono text-xs uppercase tracking-[0.06em] text-fg-subtle">zz-container-narrow · gutters on both sides</div>
                </div>
              </div>
            </>
          ),
        },
        {
          id: "grid", title: "Grid",
          description: "zz-grid has 4 columns on mobile and 12 on desktop. Span columns with Tailwind: col-span-4 md:col-span-8.",
          content: (
            <>
              <CodeBlock className="rounded-card" code={`<div className="zz-grid">\n  <Card className="col-span-4 md:col-span-8">Main</Card>\n  <Card className="col-span-4">Side</Card>\n</div>`} />
              <div className="zz-grid rounded-card border border-dashed border-line-strong p-4">
                {Array.from({ length: 12 }, (_, i) => (
                  <div key={i} className={`h-16 rounded-[var(--zz-radius-sm)] bg-surface-neutral-pressed ${i >= 4 ? "max-md:hidden" : ""}`} />
                ))}
                <div className="col-span-4 rounded-[var(--zz-radius-sm)] bg-surface-primary p-3 text-sm text-fg-on-primary md:col-span-8">col-span-4 md:col-span-8</div>
                <div className="col-span-4 rounded-[var(--zz-radius-sm)] bg-surface-neutral-selected p-3 text-sm text-fg-inverse">col-span-4</div>
              </div>
            </>
          ),
        },
        {
          id: "breakpoints", title: "Breakpoints",
          description: "Design and test at these four widths. Responsive tokens switch from mobile to desktop at md (768px).",
          content: (
            <PropsTable variant="tokens" rows={brandGroup("breakpoint").map((t) => ({ name: t.name, type: String(t.value), description: `${leaf(t.path)}${leaf(t.path) === "md" ? " · mobile → desktop switch" : ""}` }))} />
          ),
        },
        {
          id: "z-index", title: "Layers (z-index)",
          description: "Fixed order for things that float. Use the token, never a raw number.",
          content: (
            <PropsTable variant="tokens" rows={brandGroup("z-index").map((t) => ({ name: t.name, type: String(t.value), description: leaf(t.path) }))} />
          ),
        },
        {
          id: "sections", title: "Sections",
          description: "Stack page sections with gap-section and the blocks inside a section with gap-stack.",
          content: <CodeBlock className="rounded-card" code={`<main className="zz-container flex flex-col gap-section py-section">\n  <section className="flex flex-col gap-stack">\n    <h2>Features</h2>\n    <div className="zz-grid">…</div>\n  </section>\n  <section>…</section>\n</main>`} />,
        },
      ]}
    />
  );
}

/* ---------------- Alert ---------------- */
const alertTones = ["neutral", "info", "success", "warning", "error"] as const;
const alertText = {
  neutral: ["Heads up", "Your trial ends in 7 days."],
  info: ["New version", "Templates are now in the sidebar."],
  success: ["Payment received", "We sent the receipt to user@example.com."],
  warning: ["Storage almost full", "You've used 92% of 10 GB."],
  error: ["Card declined", "Check the card details or use another card."],
} as const;

export function AlertPage() {
  const [shown, setShown] = useState(true);
  return (
    <DocPage
      group="Feedback"
      title="Alert"
      description="A message inside the page about a form, a section or the whole account. Stays until the problem is solved or the user closes it."
      importLine={`import { Alert } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Alert> from "@/components/ui" for inline messages. Props: tone "neutral" | "info" | "success" | "warning" | "error", title, children (body text), icon (or null), actions (buttons), onClose (shows a close button). Pass role="alert" when it appears after a user action and is urgent. Use Toast for short-lived confirmations instead.`}
      sections={[
        {
          id: "tones", title: "Tones",
          description: "Each tone has its own icon, so the meaning never depends on color alone.",
          content: (
            <Example center={false} className="flex flex-col gap-3" code={alertTones.map((t) => `<Alert tone="${t}" title="${alertText[t][0]}">${alertText[t][1]}</Alert>`).join("\n")}>
              {alertTones.map((t) => <Alert key={t} tone={t} title={alertText[t][0]}>{alertText[t][1]}</Alert>)}
            </Example>
          ),
        },
        {
          id: "actions", title: "Actions and close",
          content: (
            <Example center={false} code={`<Alert tone="warning" title="Storage almost full" onClose={…}\n  actions={<><Button size="sm">Upgrade</Button><Button size="sm" variant="ghost">Manage files</Button></>}>\n  You've used 92% of 10 GB.\n</Alert>`}>
              {shown ? (
                <Alert
                  tone="warning"
                  title="Storage almost full"
                  onClose={() => setShown(false)}
                  actions={<><Button size="sm">Upgrade</Button><Button size="sm" variant="ghost">Manage files</Button></>}
                >
                  You've used 92% of 10 GB.
                </Alert>
              ) : <Button variant="outline" onClick={() => setShown(true)}>Show the alert again</Button>}
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "tone", type: '"neutral" | "info" | "success" | "warning" | "error"', default: '"neutral"', description: "Meaning, color and icon." },
              { name: "title", type: "ReactNode", description: "Bold first line." },
              { name: "children", type: "ReactNode", description: "Body text." },
              { name: "icon", type: "ReactNode | null", default: "tone icon", description: "Replace or hide (null) the icon." },
              { name: "actions", type: "ReactNode", description: "Buttons under the text." },
              { name: "onClose", type: "() => void", description: "Shows a close button." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "Static alerts that are on the page from the start need no role.",
            "An alert that appears after an action: role=\"alert\" if it is urgent (errors), role=\"status\" otherwise.",
            "The close button is labelled \"Dismiss\" and is 44px on touch screens.",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- Toast ---------------- */
export function ToastPage() {
  const { toast } = useToast();
  return (
    <DocPage
      group="Feedback"
      title="Toast"
      description="A short confirmation after an action: saved, sent, copied. Shows at the bottom, hides after 5 seconds, pauses while hovered."
      importLine={`import { ToastProvider, useToast } from "@/components/ui";`}
      prompt={`Use the ZumZum UI toasts from "@/components/ui": wrap the app once in <ToastProvider>, then const { toast } = useToast(); toast({ title, description?, tone?: "neutral" | "info" | "success" | "warning" | "error", action?: { label, onClick }, duration?: ms }). Use toasts for confirmations of the user's own actions, never for errors that need a decision (use Alert or Dialog).`}
      sections={[
        {
          id: "setup", title: "Setup",
          content: <CodeBlock className="rounded-card" code={`// main.tsx\n<ToastProvider>\n  <App />\n</ToastProvider>\n\n// anywhere inside\nconst { toast } = useToast();\ntoast({ title: "Saved", tone: "success" });`} />,
        },
        {
          id: "tones", title: "Tones",
          content: (
            <Example code={`toast({ title: "Link copied" })\ntoast({ title: "Changes saved", tone: "success" })\ntoast({ title: "You're offline", description: "We'll sync when you're back.", tone: "warning" })`}>
              <Button variant="outline" iconLeft={<Copy />} onClick={() => toast({ title: "Link copied" })}>Neutral</Button>
              <Button variant="outline" onClick={() => toast({ title: "Changes saved", tone: "success" })}>Success</Button>
              <Button variant="outline" onClick={() => toast({ title: "New comment", description: "Anna K. replied to your post.", tone: "info" })}>Info</Button>
              <Button variant="outline" onClick={() => toast({ title: "You're offline", description: "We'll sync when you're back.", tone: "warning" })}>Warning</Button>
              <Button variant="outline" onClick={() => toast({ title: "Upload failed", description: "The file is larger than 20 MB.", tone: "error" })}>Error</Button>
            </Example>
          ),
        },
        {
          id: "action", title: "With an action",
          description: "One short action, usually Undo. Give it more time with duration.",
          content: (
            <Example code={`toast({ title: "Message deleted", action: { label: "Undo", onClick: restore }, duration: 8000 })`}>
              <Button tone="danger" iconLeft={<Trash2 />} onClick={() => toast({ title: "Message deleted", action: { label: "Undo", onClick: () => toast({ title: "Restored", tone: "success" }) }, duration: 8000 })}>Delete message</Button>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "<ToastProvider max>", type: "number", default: "3", description: "Once near the root. max toasts visible at a time." },
              { name: "toast(options)", type: "=> id", description: "Shows a toast and returns its id." },
              { name: "title / description", type: "ReactNode", description: "Main line and optional detail." },
              { name: "tone", type: '"neutral" | "info" | "success" | "warning" | "error"', default: '"neutral"', description: "Adds the matching icon." },
              { name: "action", type: "{ label, onClick }", description: "One button. The toast closes after it runs." },
              { name: "duration", type: "number", default: "5000", description: "ms. Infinity keeps it until closed." },
              { name: "dismiss(id)", type: "(id) => void", description: "Closes a toast from code." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "Toasts live in a polite live region: screen readers read them without interrupting.",
            "The timer pauses on hover and keyboard focus, so there is time to reach the action.",
            "Don't put the only way to do something in a toast: it disappears.",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- Dialog ---------------- */
export function DialogPage() {
  const [open, setOpen] = useState(false);
  const [del, setDel] = useState(false);
  const { toast } = useToast();
  return (
    <DocPage
      group="Overlays"
      title="Dialog"
      description="A modal window for a short task or a decision. Centered on desktop, a bottom sheet on mobile. Built on the native <dialog>."
      importLine={`import { Dialog } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Dialog> from "@/components/ui". Props: open, onOpenChange, title (required), description, footer (buttons, main action last), size "sm" | "md" | "lg" (400/560/720px), dismissible (false blocks Escape and backdrop click), hideClose. Children are the scrollable body. On mobile it becomes a bottom sheet automatically.`}
      sections={[
        {
          id: "basic", title: "Form in a dialog",
          content: (
            <Example code={`<Dialog open={open} onOpenChange={setOpen} title="Edit profile" description="Visible to your team."\n  footer={<><Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button>Save</Button></>}>\n  <Input label="Name" />\n</Dialog>`}>
              <Button onClick={() => setOpen(true)} iconLeft={<Pencil />}>Edit profile</Button>
              <Dialog
                open={open}
                onOpenChange={setOpen}
                title="Edit profile"
                description="Visible to your team."
                footer={<><Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={() => { setOpen(false); toast({ title: "Profile saved", tone: "success" }); }}>Save</Button></>}
              >
                <div className="flex flex-col gap-4">
                  <Input label="Name" defaultValue="Anna K." />
                  <Input label="Email" defaultValue="user@example.com" />
                  <Textarea label="Bio" placeholder="A line about you" />
                  <Switch label="Show me as online" defaultChecked />
                </div>
              </Dialog>
            </Example>
          ),
        },
        {
          id: "confirm", title: "Confirmation",
          description: "size=\"sm\" with a clear destructive button. Say what will happen in the button label.",
          content: (
            <Example code={`<Dialog size="sm" title="Delete project?" description="…"\n  footer={<><Button variant="outline">Cancel</Button><Button tone="danger">Delete project</Button></>} />`}>
              <Button tone="danger" variant="outline" iconLeft={<Trash2 />} onClick={() => setDel(true)}>Delete project</Button>
              <Dialog
                open={del}
                onOpenChange={setDel}
                size="sm"
                title="Delete project?"
                description="Spring launch and its 24 files will be deleted for everyone. This can't be undone."
                footer={<><Button variant="outline" onClick={() => setDel(false)}>Cancel</Button><Button tone="danger" onClick={() => { setDel(false); toast({ title: "Project deleted" }); }}>Delete project</Button></>}
              />
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "open / onOpenChange", type: "boolean / (open) => void", description: "Controlled open state." },
              { name: "title", type: "ReactNode", description: "Required. Names the dialog." },
              { name: "description", type: "ReactNode", description: "Linked with aria-describedby." },
              { name: "footer", type: "ReactNode", description: "Buttons. Stacked full width on mobile." },
              { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "400 / 560 / 720px on desktop." },
              { name: "dismissible", type: "boolean", default: "true", description: "Escape and backdrop click close it." },
              { name: "hideClose", type: "boolean", default: "false", description: "Hides the close button." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "Native modal <dialog>: focus moves inside, the page behind is inert, Escape closes, focus returns to the button that opened it.",
            "The title and description are linked with aria-labelledby and aria-describedby.",
            "The page behind does not scroll while the dialog is open.",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- Drawer ---------------- */
export function DrawerPage() {
  const [side, setSide] = useState<"left" | "right" | "bottom" | null>(null);
  return (
    <DocPage
      group="Overlays"
      title="Drawer"
      description="A panel that slides in from the edge: mobile navigation on the left, filters and details on the right, actions from the bottom."
      importLine={`import { Drawer } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Drawer> from "@/components/ui". Props: open, onOpenChange, title (required; hideTitle to hide it visually), side "left" | "right" | "bottom", size "sm" | "md" | "lg" (320/400/560px, max 85% of the screen), footer. Use left for navigation, right for filters/details, bottom for mobile action sheets.`}
      sections={[
        {
          id: "sides", title: "Sides",
          content: (
            <Example code={`<Drawer open={open} onOpenChange={setOpen} title="Filters" side="right"\n  footer={<><Button variant="outline">Reset</Button><Button>Show 24 results</Button></>}>\n  …\n</Drawer>`}>
              <Button variant="outline" onClick={() => setSide("left")}>Left</Button>
              <Button variant="outline" onClick={() => setSide("right")}>Right</Button>
              <Button variant="outline" onClick={() => setSide("bottom")}>Bottom</Button>
              <Drawer
                open={side !== null}
                onOpenChange={(o) => !o && setSide(null)}
                side={side ?? "right"}
                title={side === "left" ? "Navigation" : side === "bottom" ? "Share" : "Filters"}
                footer={side === "right" ? <><Button variant="outline" onClick={() => setSide(null)}>Reset</Button><Button onClick={() => setSide(null)}>Show 24 results</Button></> : undefined}
              >
                {side === "left" && (
                  <ul className="m-0 flex list-none flex-col gap-1 p-0">
                    {["Home", "Projects", "Team", "Billing"].map((l, i) => (
                      <li key={l}><a href="#/drawer" className={`flex h-12 items-center rounded-control px-3 font-medium no-underline ${i === 0 ? "bg-surface-neutral text-fg" : "text-fg-subtle hover:bg-surface-neutral-hover"}`}>{l}</a></li>
                    ))}
                  </ul>
                )}
                {side === "right" && (
                  <div className="flex flex-col gap-4">
                    <Input label="Search" placeholder="Name or tag" />
                    <Switch label="Only available" defaultChecked />
                    <Switch label="Free shipping" />
                  </div>
                )}
                {side === "bottom" && (
                  <div className="flex flex-col gap-2">
                    <Button variant="soft" fullWidth iconLeft={<Copy />}>Copy link</Button>
                    <Button variant="soft" fullWidth iconLeft={<Share2 />}>Share to…</Button>
                  </div>
                )}
              </Drawer>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "open / onOpenChange", type: "boolean / (open) => void", description: "Controlled open state." },
              { name: "title / hideTitle", type: "ReactNode / boolean", description: "Required name; can be visually hidden." },
              { name: "side", type: '"left" | "right" | "bottom"', default: '"right"', description: "Edge it slides from." },
              { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "320 / 400 / 560px wide, max 85vw." },
              { name: "footer", type: "ReactNode", description: "Sticky buttons at the bottom." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "Same native modal behaviour as Dialog: focus inside, Escape, focus returns to the trigger.",
            "The close button is 44px, a comfortable thumb target.",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- Dropdown menu ---------------- */
export function DropdownMenuPage() {
  const { toast } = useToast();
  return (
    <DocPage
      group="Overlays"
      title="Dropdown menu"
      description="A list of actions behind a button. For picking a value, use Select."
      importLine={`import { DropdownMenu, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <DropdownMenu trigger={<Button>…</Button>} align="start" | "center" | "end"> from "@/components/ui" with <DropdownMenuItem icon shortcut tone="danger"? disabled? onSelect>, <DropdownMenuLabel> and <DropdownMenuSeparator>. Use it for actions only; use Select to choose a value. Icon-only triggers need aria-label.`}
      sections={[
        {
          id: "basic", title: "Actions",
          content: (
            <Example code={`<DropdownMenu trigger={<Button variant="outline" iconOnly aria-label="More actions"><MoreHorizontal /></Button>} align="end">\n  <DropdownMenuItem icon={<Pencil />} shortcut="E" onSelect={rename}>Rename</DropdownMenuItem>\n  <DropdownMenuItem icon={<Copy />} shortcut="⌘D">Duplicate</DropdownMenuItem>\n  <DropdownMenuSeparator />\n  <DropdownMenuItem icon={<Trash2 />} tone="danger">Delete</DropdownMenuItem>\n</DropdownMenu>`}>
              <DropdownMenu trigger={<Button variant="outline" iconOnly aria-label="More actions"><MoreHorizontal /></Button>} align="end" aria-label="Project actions">
                <DropdownMenuItem icon={<Pencil />} shortcut="E" onSelect={() => toast({ title: "Rename" })}>Rename</DropdownMenuItem>
                <DropdownMenuItem icon={<Copy />} shortcut="⌘D" onSelect={() => toast({ title: "Duplicated", tone: "success" })}>Duplicate</DropdownMenuItem>
                <DropdownMenuItem icon={<Share2 />} disabled>Share</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem icon={<Trash2 />} tone="danger" onSelect={() => toast({ title: "Deleted" })}>Delete</DropdownMenuItem>
              </DropdownMenu>
            </Example>
          ),
        },
        {
          id: "account", title: "Account menu",
          description: "Labels group the items. Any focusable trigger works.",
          content: (
            <Example code={`<DropdownMenu trigger={<button aria-label="Account"><Avatar initials="AK" /></button>} align="end">\n  <DropdownMenuLabel>user@example.com</DropdownMenuLabel>\n  …\n</DropdownMenu>`}>
              <DropdownMenu trigger={<button type="button" aria-label="Account" className="rounded-full"><Avatar initials="AK" /></button>} align="end" aria-label="Account">
                <DropdownMenuLabel>user@example.com</DropdownMenuLabel>
                <DropdownMenuItem icon={<Settings />}>Settings</DropdownMenuItem>
                <DropdownMenuItem icon={<CreditCard />}>Billing</DropdownMenuItem>
                <DropdownMenuItem icon={<LifeBuoy />}>Help</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem icon={<LogOut />}>Log out</DropdownMenuItem>
              </DropdownMenu>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "trigger", type: "ReactElement", description: "A button. Gets aria-haspopup and aria-expanded." },
              { name: "align", type: '"start" | "center" | "end"', default: '"start"', description: "Menu edge aligned with the trigger." },
              { name: "side", type: '"bottom" | "top"', default: '"bottom"', description: "Flips when there is no room." },
              { name: "<DropdownMenuItem>", type: "icon, shortcut, tone, disabled, onSelect", description: "One action. The menu closes after onSelect." },
              { name: "<DropdownMenuLabel>", type: "children", description: "Small uppercase group title." },
              { name: "<DropdownMenuSeparator>", type: "—", description: "Line between groups." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "WAI-ARIA menu button: role=menu and menuitem, focus moves into the menu when it opens.",
            "Arrow keys, Home and End move; a letter jumps to the next item starting with it; Enter or Space runs it.",
            "Escape closes and returns focus to the trigger; Tab and a click outside close it too.",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- Table ---------------- */
const people = [
  { name: "Anna K.", role: "Designer", status: "Active", amount: 1240 },
  { name: "Max R.", role: "Engineer", status: "Invited", amount: 860 },
  { name: "Lena T.", role: "Product", status: "Active", amount: 2310 },
  { name: "Omar B.", role: "Support", status: "Paused", amount: 410 },
];
const statusTone = { Active: "success", Invited: "info", Paused: "neutral" } as const;

export function TablePage() {
  const [sort, setSort] = useState<SortDirection>("none");
  const rows = sort === "none" ? people : [...people].sort((a, b) => (sort === "asc" ? a.amount - b.amount : b.amount - a.amount));
  const nextSort = () => setSort((s) => (s === "none" ? "desc" : s === "desc" ? "asc" : "none"));
  return (
    <DocPage
      group="Data"
      title="Table"
      description="Rows of data with sortable columns. On narrow screens it scrolls sideways inside its frame, so the page never does."
      importLine={`import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableCaption } from "@/components/ui";`}
      prompt={`Use the ZumZum UI table parts from "@/components/ui": <Table density="compact" | "comfortable" hover> with <TableCaption>, <TableHeader><TableRow><TableHead align sort onSort>…, <TableBody><TableRow selected?><TableCell numeric? align?>… Right-align numbers with numeric. Sortable headers take sort "asc" | "desc" | "none" and onSort.`}
      sections={[
        {
          id: "basic", title: "Sortable",
          description: "Click Amount to sort. Numbers use the mono font with tabular figures and sit on the right.",
          content: (
            <Example center={false} code={`<Table>\n  <TableHeader>\n    <TableRow>\n      <TableHead>Name</TableHead>\n      <TableHead align="right" sort={sort} onSort={next}>Amount</TableHead>\n    </TableRow>\n  </TableHeader>\n  <TableBody>…<TableCell numeric>$1,240</TableCell>…</TableBody>\n</Table>`}>
              <Table>
                <TableCaption>Team payouts, December</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead align="right" sort={sort} onSort={nextSort}>Amount</TableHead>
                    <TableHead align="right"><span className="sr-only">Actions</span></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((p) => (
                    <TableRow key={p.name}>
                      <TableCell><span className="flex items-center gap-3"><Avatar size="sm" initials={p.name.slice(0, 1) + p.name.split(" ")[1][0]} />{p.name}</span></TableCell>
                      <TableCell className="text-fg-subtle">{p.role}</TableCell>
                      <TableCell><Badge tone={statusTone[p.status as keyof typeof statusTone]} dot>{p.status}</Badge></TableCell>
                      <TableCell numeric>${p.amount.toLocaleString("en-US")}</TableCell>
                      <TableCell align="right">
                        <DropdownMenu trigger={<Button variant="ghost" size="sm" iconOnly aria-label={`Actions for ${p.name}`}><MoreHorizontal /></Button>} align="end">
                          <DropdownMenuItem icon={<Pencil />}>Edit</DropdownMenuItem>
                          <DropdownMenuItem icon={<Trash2 />} tone="danger">Remove</DropdownMenuItem>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Example>
          ),
        },
        {
          id: "compact", title: "Compact",
          content: (
            <Example center={false} code={`<Table density="compact">…</Table>`}>
              <Table density="compact" aria-label="Payouts, compact">
                <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Role</TableHead><TableHead align="right">Amount</TableHead></TableRow></TableHeader>
                <TableBody>
                  {people.map((p, i) => (
                    <TableRow key={p.name} selected={i === 1}>
                      <TableCell>{p.name}</TableCell><TableCell className="text-fg-subtle">{p.role}</TableCell><TableCell numeric>${p.amount.toLocaleString("en-US")}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "<Table density>", type: '"compact" | "comfortable"', default: '"comfortable"', description: "Row height 40 / 56px." },
              { name: "<Table hover>", type: "boolean", default: "true", description: "Highlight the row under the pointer." },
              { name: "<TableHead sort onSort>", type: '"asc" | "desc" | "none", () => void', description: "Sortable header with aria-sort." },
              { name: "<TableHead align> / <TableCell align>", type: '"left" | "center" | "right"', default: '"left"', description: "Text alignment." },
              { name: "<TableCell numeric>", type: "boolean", description: "Mono tabular numbers, right-aligned." },
              { name: "<TableRow selected>", type: "boolean", description: "Selected row fill." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "Real <table> markup: headers have scope=\"col\", sorted columns announce aria-sort.",
            "Give every table a name: a <TableCaption> or aria-label.",
            "Icon-only buttons in rows need an aria-label that names the row (\"Actions for Anna K.\").",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- Navbar ---------------- */
export function NavbarPage() {
  const brand = <a href="#/navbar" className="flex items-center gap-2"><span aria-hidden className="size-6 rounded-full bg-surface-primary" />Acme</a>;
  const links = [
    { label: "Product", href: "#/navbar", current: true },
    { label: "Pricing", href: "#/navbar" },
    { label: "Docs", href: "#/navbar" },
  ];
  return (
    <DocPage
      group="Navigation"
      title="Navbar"
      description="The top bar of a site or app: brand, links and actions. Below 768px the links fold into a menu button that opens a Drawer."
      importLine={`import { Navbar } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Navbar> from "@/components/ui". Props: brand (logo link), links [{ label, href, current? }], actions (buttons), variant "solid" | "glass", sticky (default true), width "default" | "wide", label (nav name). On mobile the links and actions move into a Drawer automatically.`}
      sections={[
        {
          id: "solid", title: "Solid",
          description: "Resize the window below 768px to see the menu button.",
          content: (
            <Example center={false} className="!p-0" code={`<Navbar\n  brand={<a href="/">Acme</a>}\n  links={[{ label: "Product", href: "/", current: true }, { label: "Pricing", href: "/pricing" }]}\n  actions={<><Button variant="ghost">Log in</Button><Button>Sign up</Button></>}\n/>`}>
              <Navbar sticky={false} brand={brand} links={links} actions={<><Button variant="ghost">Log in</Button><Button>Sign up</Button></>} />
            </Example>
          ),
        },
        {
          id: "glass", title: "Glass",
          description: "Translucent with blur, for pages with a liquid background.",
          content: (
            <Example center={false} className="!p-0" code={`<Navbar variant="glass" … />`}>
              <div className="relative overflow-hidden">
                <i aria-hidden className="absolute -top-10 left-1/3 size-40 rounded-full bg-magma opacity-50 blur-[40px]" />
                <Navbar sticky={false} variant="glass" brand={brand} links={links} actions={<Button variant="liquid">Get early access</Button>} />
                <div className="h-16" />
              </div>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "brand", type: "ReactNode", description: "Logo or name, usually a link home." },
              { name: "links", type: "{ label, href, current? }[]", description: "current sets aria-current=\"page\"." },
              { name: "actions", type: "ReactNode", description: "Buttons on the right; bottom of the menu on mobile." },
              { name: "variant", type: '"solid" | "glass"', default: '"solid"', description: "Opaque or translucent." },
              { name: "sticky", type: "boolean", default: "true", description: "Sticks to the top while scrolling." },
              { name: "width", type: '"default" | "wide"', default: '"default"', description: "Matches the page container." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "Links sit in a <nav> with a name (label, default \"Main\").",
            "The current page has aria-current=\"page\", not just a different color.",
            "The mobile menu button reports aria-expanded; the menu is a Drawer with focus inside.",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- Sidebar ---------------- */
export function SidebarPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  const content = (
    <>
      <SidebarSection title="Workspace">
        <SidebarItem href="#/sidebar" icon={<Home />} current>Home</SidebarItem>
        <SidebarItem href="#/sidebar" icon={<Inbox />} badge={<Badge size="sm">4</Badge>}>Inbox</SidebarItem>
        <SidebarItem href="#/sidebar" icon={<Folder />}>Projects</SidebarItem>
        <SidebarItem href="#/sidebar" icon={<Users />}>Team</SidebarItem>
      </SidebarSection>
      <SidebarSection title="Account">
        <SidebarItem href="#/sidebar" icon={<Bell />}>Notifications</SidebarItem>
        <SidebarItem href="#/sidebar" icon={<CreditCard />}>Billing</SidebarItem>
      </SidebarSection>
    </>
  );
  return (
    <DocPage
      group="Navigation"
      title="Sidebar"
      description="Vertical navigation for apps: sections, icons, counters. Collapses to icons on desktop and goes into a Drawer on mobile."
      importLine={`import { Sidebar, SidebarSection, SidebarItem } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Sidebar header footer collapsed aria-label> from "@/components/ui" with <SidebarSection title> holding <SidebarItem href icon current badge>. footer takes SidebarItems too. It fills its parent's height: put it in a sticky full-height column on desktop and inside <Drawer side="left"> on mobile.`}
      sections={[
        {
          id: "basic", title: "Expanded and collapsed",
          content: (
            <Example center={false} className="flex flex-col gap-4" code={`<Sidebar header={<Logo />} footer={<SidebarItem icon={<Settings />}>Settings</SidebarItem>} collapsed={collapsed}>\n  <SidebarSection title="Workspace">\n    <SidebarItem href="/" icon={<Home />} current>Home</SidebarItem>\n    <SidebarItem href="/inbox" icon={<Inbox />} badge={<Badge size="sm">4</Badge>}>Inbox</SidebarItem>\n  </SidebarSection>\n</Sidebar>`}>
              <Switch label="Collapsed" checked={collapsed} onCheckedChange={setCollapsed} />
              <div className="h-[520px] self-start overflow-hidden rounded-card border border-line">
                <Sidebar
                  collapsed={collapsed}
                  header={<span className="flex items-center gap-2 font-bold"><span aria-hidden className="size-6 shrink-0 rounded-full bg-surface-primary" />{!collapsed && "Acme"}</span>}
                  footer={<><SidebarItem icon={<Settings />}>Settings</SidebarItem><SidebarItem icon={<LogOut />}>Log out</SidebarItem></>}
                >
                  {content}
                </Sidebar>
              </div>
            </Example>
          ),
        },
        {
          id: "mobile", title: "On mobile",
          description: "The same Sidebar inside a left Drawer, opened from a menu button in the top bar.",
          content: (
            <Example code={`<Drawer side="left" size="sm" title="Navigation" hideTitle open={open} onOpenChange={setOpen}>\n  <Sidebar className="w-full !p-0">…</Sidebar>\n</Drawer>`}>
              <Button variant="outline" onClick={() => setMobile(true)}>Open mobile navigation</Button>
              <Drawer side="left" size="sm" title="Navigation" hideTitle open={mobile} onOpenChange={setMobile}>
                <Sidebar className="w-full !p-0">{content}</Sidebar>
              </Drawer>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "<Sidebar collapsed>", type: "boolean", default: "false", description: "Icons only, 72px wide. Labels stay for screen readers." },
              { name: "<Sidebar header / footer>", type: "ReactNode", description: "Top slot (logo) and bottom list (SidebarItems)." },
              { name: "<SidebarSection title>", type: "ReactNode", description: "Group title; hidden visually when collapsed." },
              { name: "<SidebarItem href | onClick>", type: "string | () => void", description: "Link, or a button without href." },
              { name: "<SidebarItem icon current badge>", type: "ReactNode, boolean, ReactNode", description: "current sets aria-current=\"page\"." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "A named <nav> with lists of links; the current page has aria-current=\"page\".",
            "Collapsed items keep their label for screen readers and show it as a native tooltip.",
            "Items are 44px tall on touch screens.",
          ]),
        },
      ]}
    />
  );
}
