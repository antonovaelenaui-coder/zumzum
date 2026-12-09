import { Card, CardContent, Link, Separator, Skeleton } from "../../components/ui";
import { DocPage, Example, PropsTable } from "../blocks";

const a11y = (items: string[]) => (
  <ul className="m-0 flex list-disc flex-col gap-2 pl-5 text-fg-subtle">{items.map((t) => <li key={t}>{t}</li>)}</ul>
);

/* ---------------- Separator ---------------- */
export function SeparatorPage() {
  return (
    <DocPage
      group="Base"
      title="Separator"
      description="A thin line that splits content into groups. Use it when spacing alone is not enough."
      importLine={`import { Separator } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Separator> from "@/components/ui" between groups: <Separator /> (horizontal), <Separator orientation="vertical" /> inside a flex row, <Separator label="or" /> between two alternatives. tone="strong" on busy surfaces. Try spacing first; it is decorative unless decorative={false}.`}
      sections={[
        {
          id: "variants", title: "Variants",
          description: "Horizontal, vertical, and horizontal with a short centered label.",
          content: (
            <Example
              className="flex-col gap-12"
              code={`<Separator />\n<Separator label="or" />\n<div className="flex items-center gap-4">\n  Day <Separator orientation="vertical" /> Week\n</div>`}
            >
              <div className="flex w-64 flex-col gap-4">
                {["Profile", "Notifications", "Privacy"].map((t, i) => (
                  <div key={t} className="flex flex-col gap-4">
                    <span className="font-medium text-fg">{t}</span>
                    {i < 2 && <Separator />}
                  </div>
                ))}
              </div>
              <div className="w-64"><Separator label="or" /></div>
              <div className="flex h-6 items-center gap-4 font-medium text-fg">
                Day <Separator orientation="vertical" /> Week <Separator orientation="vertical" /> Month
              </div>
            </Example>
          ),
        },
        {
          id: "tone", title: "Tone",
          description: "Default for most surfaces. Strong when the default line gets lost.",
          content: (
            <Example className="flex-col gap-6" code={`<Separator />\n<Separator tone="strong" />`}>
              <div className="w-full max-w-sm"><Separator /></div>
              <div className="w-full max-w-sm"><Separator tone="strong" /></div>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Vertical stretches to the height of a flex row." },
              { name: "tone", type: '"default" | "strong"', default: '"default"', description: "Line color: border/neutral/default or border/neutral/strong." },
              { name: "label", type: "ReactNode", description: 'Short centered text, e.g. "or". Horizontal only.' },
              { name: "decorative", type: "boolean", default: "true", description: "Hidden from screen readers. false adds role=separator." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "Decorative by default (aria-hidden): screen readers skip it.",
            "Set decorative={false} when it splits meaningful groups, such as menu sections.",
            "The label is plain text and is read out with the content around it.",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- Link ---------------- */
export function LinkPage() {
  return (
    <DocPage
      group="Navigation"
      title="Link"
      description="Takes people to another page or address. Sits inside text and takes its size from it."
      importLine={`import { Link } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Link> from "@/components/ui" for navigation inside text: <p>Read the <Link href="/pricing">pricing guide</Link>.</p>. variant="subtle" for footers and small print, external for other sites (new tab + arrow). For actions on the same page use <Button>, not Link. Link text must make sense alone.`}
      sections={[
        {
          id: "inline", title: "Inside text",
          description: "No height or padding. It wraps with the paragraph and keeps its font size.",
          content: (
            <Example
              className="flex-col items-start gap-4"
              code={`<p>Before you start, <Link href="#">read the guide</Link> or ask the team.</p>`}
            >
              <p className="m-0 text-sm text-fg">Before you start, <Link href="#">read the guide</Link> or ask the team.</p>
              <p className="m-0 text-base text-fg">Before you start, <Link href="#">read the guide</Link> or ask the team.</p>
              <p className="m-0 text-lg text-fg">Before you start, <Link href="#">read the guide</Link> or ask the team.</p>
              <p className="m-0 max-w-xs text-base text-fg">A long link wraps across lines: <Link href="#">see how refunds and chargebacks work</Link>.</p>
            </Example>
          ),
        },
        {
          id: "variants", title: "Variants",
          description: "Default for most links. Subtle for footers and small print. External opens a new tab.",
          content: (
            <Example className="gap-8" code={`<Link href="#">Read the guide</Link>\n<Link href="#" variant="subtle">Privacy policy</Link>\n<Link href="https://example.com" external>Open the docs</Link>`}>
              <Link href="#">Read the guide</Link>
              <Link href="#" variant="subtle" className="text-sm">Privacy policy</Link>
              <Link href="https://example.com" external>Open the docs</Link>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "href", type: "string", description: "Where it goes." },
              { name: "variant", type: '"default" | "subtle"', default: '"default"', description: "text/information or muted text." },
              { name: "external", type: "boolean", default: "false", description: 'Opens in a new tab (rel="noopener noreferrer") and adds an arrow.' },
              { name: "...props", type: "AnchorHTMLAttributes", description: "Any <a> attribute." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "A real <a href>: works with middle-click, \"open in new tab\" and screen reader link lists.",
            "Always underlined, so color is not the only signal.",
            "External links add hidden text \"(opens in a new tab)\".",
            "Write text that makes sense alone: \"Read the pricing guide\", not \"click here\".",
          ]),
        },
      ]}
    />
  );
}

/* ---------------- Skeleton ---------------- */
export function SkeletonPage() {
  return (
    <DocPage
      group="Base"
      title="Skeleton"
      description="A gray placeholder in the shape of content that is still loading, so the page does not jump."
      importLine={`import { Skeleton } from "@/components/ui";`}
      prompt={`Use the ZumZum UI <Skeleton> from "@/components/ui" while data loads: compose the real layout from <Skeleton shape="circle" /> (avatar), <Skeleton shape="text" className="w-32" /> (text line) and <Skeleton shape="rect" /> (image). Mark the loading region aria-busy="true". Don't use it for waits under ~300ms or for button actions (use Button loading).`}
      sections={[
        {
          id: "shapes", title: "Shapes",
          description: "Text is a 16px line, Circle a 40px avatar, Rect a 160px block. Resize with w-*, h-* or size-*.",
          content: (
            <Example className="gap-10" code={`<Skeleton shape="text" className="w-60" />\n<Skeleton shape="circle" />\n<Skeleton shape="rect" className="w-80" />`}>
              <Skeleton shape="text" className="w-60" />
              <Skeleton shape="circle" />
              <Skeleton shape="rect" className="w-80" />
            </Example>
          ),
        },
        {
          id: "compose", title: "Compose the layout",
          description: "Mirror the real content so nothing shifts when it arrives.",
          content: (
            <Example
              className="items-start gap-10"
              code={`<Card>\n  <CardContent>\n    <Skeleton shape="rect" />\n    <div className="flex items-center gap-3">\n      <Skeleton shape="circle" />\n      <div className="flex flex-1 flex-col gap-2">\n        <Skeleton />\n        <Skeleton className="h-3 w-24" />\n      </div>\n    </div>\n  </CardContent>\n</Card>`}
            >
              <Card variant="solid" className="w-80" aria-busy="true" aria-label="Loading">
                <CardContent className="flex flex-col gap-6">
                  <Skeleton shape="rect" />
                  <div className="flex items-center gap-3">
                    <Skeleton shape="circle" />
                    <div className="flex flex-1 flex-col gap-2">
                      <Skeleton />
                      <Skeleton className="h-3 w-24" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <div className="flex w-80 flex-col gap-4" aria-busy="true" aria-label="Loading">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Skeleton shape="circle" />
                    <div className="flex flex-1 flex-col gap-2">
                      <Skeleton />
                      <Skeleton className="h-3 w-24" />
                    </div>
                    <Skeleton className="w-14" />
                  </div>
                ))}
              </div>
            </Example>
          ),
        },
        {
          id: "api", title: "API",
          content: (
            <PropsTable rows={[
              { name: "shape", type: '"text" | "circle" | "rect"', default: '"text"', description: "Default size and radius. Override with w-*, h-* or size-*." },
              { name: "className", type: "string", description: "Sizes. Default sizes apply only if you set none." },
            ]} />
          ),
        },
        {
          id: "a11y", title: "Accessibility",
          content: a11y([
            "Skeletons are aria-hidden. Put aria-busy=\"true\" and a label on the loading region.",
            "The pulse stops with prefers-reduced-motion.",
            "Don't show a skeleton for waits under ~300ms: it only flickers.",
          ]),
        },
      ]}
    />
  );
}
