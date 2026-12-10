import { Layout } from "./docs/Layout";
import { allItems } from "./docs/nav";
import { useRoute } from "./docs/router";
import { useSettings } from "./docs/settings";
import { Installation, Introduction, Theming } from "./docs/pages/GettingStarted";
import { ButtonPage } from "./docs/pages/ButtonPage";
import { InputPage } from "./docs/pages/InputPage";
import { BadgePage, CardPage, SwitchPage } from "./docs/pages/MorePages";
import { CheckboxPage, RadioPage, SelectPage } from "./docs/pages/FormPages";
import { AvatarPage, ListPage, TabsPage, TextareaPage, TooltipPage } from "./docs/pages/NewPages";
import { LinkPage, SeparatorPage, SkeletonPage } from "./docs/pages/BasicPages";
import { Button, ToastProvider } from "./components/ui";
import { AlertPage, DialogPage, DrawerPage, DropdownMenuPage, LayoutPage, NavbarPage, SidebarPage, TablePage, ToastPage } from "./docs/pages/GeneralPages";
import {
  AccordionPage, BreadcrumbsPage, DatePickerPage, EmptyStatePage, FileUploadPage, PaginationPage, PopoverPage, ProgressPage,
  SegmentedControlPage, SliderPage,
} from "./docs/pages/CorePages";
import {
  ColorsPage, ElevationPage, FoundationsOverviewPage, MotionPage, ShapePage, SpacingPage, TypographyPage,
} from "./docs/pages/FoundationsPages";
import { useEffect, type ComponentType } from "react";

const pages: Record<string, ComponentType> = {
  introduction: Introduction,
  installation: Installation,
  theming: Theming,
  button: ButtonPage,
  input: InputPage,
  card: CardPage,
  badge: BadgePage,
  switch: SwitchPage,
  checkbox: CheckboxPage,
  radio: RadioPage,
  select: SelectPage,
  textarea: TextareaPage,
  separator: SeparatorPage,
  link: LinkPage,
  skeleton: SkeletonPage,
  tabs: TabsPage,
  avatar: AvatarPage,
  tooltip: TooltipPage,
  list: ListPage,
  layout: LayoutPage,
  tokens: FoundationsOverviewPage,
  colors: ColorsPage,
  typography: TypographyPage,
  spacing: SpacingPage,
  shape: ShapePage,
  elevation: ElevationPage,
  motion: MotionPage,
  alert: AlertPage,
  toast: ToastPage,
  dialog: DialogPage,
  drawer: DrawerPage,
  "dropdown-menu": DropdownMenuPage,
  table: TablePage,
  navbar: NavbarPage,
  sidebar: SidebarPage,
  progress: ProgressPage,
  "empty-state": EmptyStatePage,
  popover: PopoverPage,
  breadcrumbs: BreadcrumbsPage,
  pagination: PaginationPage,
  accordion: AccordionPage,
  slider: SliderPage,
  "segmented-control": SegmentedControlPage,
  "file-upload": FileUploadPage,
  "date-picker": DatePickerPage,
};

function NotFound({ route }: { route: string }) {
  const item = allItems.find((i) => i.id === route);
  return (
    <div className="flex flex-col items-start gap-4 py-24">
      <h1 className="m-0 text-4xl font-bold tracking-[-0.03em]">{item ? `${item.title} is coming soon` : "Page not found"}</h1>
      <p className="m-0 text-fg-subtle">This part of ZumZum UI is still melting into shape.</p>
      <Button onClick={() => (location.hash = "#/button")}>See Button</Button>
    </div>
  );
}

export default function App() {
  const route = useRoute();
  const [settings, set] = useSettings();
  const Page = pages[route];
  const item = allItems.find((i) => i.id === route);
  useEffect(() => {
    // Each page gets its own tab title; Introduction keeps the full name.
    if (route === "introduction") document.title = "ZumZum UI: liquid, glowing design system";
    else if (Page && item) document.title = `${item.title} · ZumZum UI`;
    else document.title = item ? `${item.title} (coming soon) · ZumZum UI` : "Page not found · ZumZum UI";
  }, [route, Page, item]);
  return (
    <ToastProvider>
      <Layout route={route} s={settings} set={set}>
        {Page ? <Page key={route} /> : <NotFound route={route} />}
      </Layout>
    </ToastProvider>
  );
}
