export interface NavItem { id: string; title: string; soon?: boolean }
export interface NavGroup { title: string; items: NavItem[] }

export const nav: NavGroup[] = [
  { title: "Getting started", items: [
    { id: "introduction", title: "Introduction" },
    { id: "installation", title: "Installation" },
    { id: "theming", title: "Theming" },
  ] },
  { title: "Foundations", items: [
    { id: "tokens", title: "Tokens" },
    { id: "colors", title: "Colors" },
    { id: "typography", title: "Typography" },
    { id: "spacing", title: "Spacing" },
    { id: "shape", title: "Shape" },
    { id: "elevation", title: "Elevation and effects" },
    { id: "motion", title: "Motion" },
    { id: "layout", title: "Layout" },
  ] },
  { title: "Base", items: [
    { id: "button", title: "Button" },
    { id: "badge", title: "Badge" },
    { id: "card", title: "Card" },
    { id: "avatar", title: "Avatar" },
    { id: "separator", title: "Separator" },
    { id: "skeleton", title: "Skeleton" },
  ] },
  { title: "Forms", items: [
    { id: "input", title: "Input" },
    { id: "switch", title: "Switch" },
    { id: "checkbox", title: "Checkbox" },
    { id: "radio", title: "Radio" },
    { id: "textarea", title: "Textarea" },
    { id: "select", title: "Select" },
    { id: "slider", title: "Slider" },
    { id: "segmented-control", title: "Segmented control" },
    { id: "file-upload", title: "File upload" },
    { id: "date-picker", title: "Date picker" },
  ] },
  { title: "Navigation", items: [
    { id: "tabs", title: "Tabs" },
    { id: "link", title: "Link" },
    { id: "navbar", title: "Navbar" },
    { id: "sidebar", title: "Sidebar" },
    { id: "breadcrumbs", title: "Breadcrumbs" },
    { id: "pagination", title: "Pagination" },
  ] },
  { title: "Overlays", items: [
    { id: "dialog", title: "Dialog" },
    { id: "drawer", title: "Drawer" },
    { id: "dropdown-menu", title: "Dropdown menu" },
    { id: "tooltip", title: "Tooltip" },
    { id: "popover", title: "Popover" },
  ] },
  { title: "Feedback", items: [
    { id: "alert", title: "Alert" },
    { id: "toast", title: "Toast" },
    { id: "progress", title: "Progress" },
    { id: "empty-state", title: "Empty state" },
  ] },
  { title: "Data", items: [
    { id: "list", title: "List item and Stat" },
    { id: "table", title: "Table" },
    { id: "accordion", title: "Accordion" },
    { id: "chart", title: "Chart", soon: true },
  ] },
];

export const allItems = nav.flatMap((g) => g.items);
