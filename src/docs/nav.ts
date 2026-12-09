export interface NavItem { id: string; title: string; soon?: boolean; isNew?: boolean }
export interface NavGroup { title: string; items: NavItem[] }

export const nav: NavGroup[] = [
  { title: "Getting started", items: [
    { id: "introduction", title: "Introduction" },
    { id: "installation", title: "Installation" },
    { id: "theming", title: "Theming" },
  ] },
  { title: "Foundations", items: [
    { id: "tokens", title: "Tokens", isNew: true },
    { id: "colors", title: "Colors", isNew: true },
    { id: "typography", title: "Typography", isNew: true },
    { id: "spacing", title: "Spacing", isNew: true },
    { id: "shape", title: "Shape", isNew: true },
    { id: "elevation", title: "Elevation and effects", isNew: true },
    { id: "motion", title: "Motion", isNew: true },
    { id: "layout", title: "Layout", isNew: true },
  ] },
  { title: "Base", items: [
    { id: "button", title: "Button", isNew: true },
    { id: "badge", title: "Badge", isNew: true },
    { id: "card", title: "Card", isNew: true },
    { id: "avatar", title: "Avatar", isNew: true },
    { id: "separator", title: "Separator", isNew: true },
    { id: "skeleton", title: "Skeleton", isNew: true },
  ] },
  { title: "Forms", items: [
    { id: "input", title: "Input", isNew: true },
    { id: "switch", title: "Switch", isNew: true },
    { id: "checkbox", title: "Checkbox", isNew: true },
    { id: "radio", title: "Radio", isNew: true },
    { id: "textarea", title: "Textarea", isNew: true },
    { id: "select", title: "Select", isNew: true },
    { id: "slider", title: "Slider", isNew: true },
    { id: "segmented-control", title: "Segmented control", isNew: true },
    { id: "file-upload", title: "File upload", isNew: true },
    { id: "date-picker", title: "Date picker", isNew: true },
  ] },
  { title: "Navigation", items: [
    { id: "tabs", title: "Tabs", isNew: true },
    { id: "link", title: "Link", isNew: true },
    { id: "navbar", title: "Navbar", isNew: true },
    { id: "sidebar", title: "Sidebar", isNew: true },
    { id: "breadcrumbs", title: "Breadcrumbs", isNew: true },
    { id: "pagination", title: "Pagination", isNew: true },
  ] },
  { title: "Overlays", items: [
    { id: "dialog", title: "Dialog", isNew: true },
    { id: "drawer", title: "Drawer", isNew: true },
    { id: "dropdown-menu", title: "Dropdown menu", isNew: true },
    { id: "tooltip", title: "Tooltip", isNew: true },
    { id: "popover", title: "Popover", isNew: true },
  ] },
  { title: "Feedback", items: [
    { id: "alert", title: "Alert", isNew: true },
    { id: "toast", title: "Toast", isNew: true },
    { id: "progress", title: "Progress", isNew: true },
    { id: "empty-state", title: "Empty state", isNew: true },
  ] },
  { title: "Data", items: [
    { id: "list", title: "List item and Stat", isNew: true },
    { id: "table", title: "Table", isNew: true },
    { id: "accordion", title: "Accordion", isNew: true },
    { id: "chart", title: "Chart", soon: true },
  ] },
];

export const allItems = nav.flatMap((g) => g.items);
