import { useLayoutEffect, useState, type CSSProperties, type RefObject } from "react";

export type Side = "top" | "bottom" | "left" | "right";
/** Alignment along the anchor for top/bottom: centered, or flush with its start or end edge. */
export type Align = "center" | "start" | "end";

/**
 * Positions a floating element (menu, tooltip) next to an anchor with `position: fixed`,
 * so it is never clipped by a parent with overflow hidden. Rendered through a portal.
 * Flips to the opposite side when there is not enough room. Follows scroll and resize.
 */
export function useFloating(
  open: boolean,
  anchor: RefObject<HTMLElement | null>,
  floating: RefObject<HTMLElement | null>,
  { side = "bottom", offset = 8, matchWidth = false, align = "center" }: { side?: Side; offset?: number; matchWidth?: boolean; align?: Align } = {},
) {
  const [state, setState] = useState<{ style: CSSProperties; side: Side }>({ style: { position: "fixed", top: 0, left: 0, visibility: "hidden" }, side });

  useLayoutEffect(() => {
    if (!open) return;
    const update = () => {
      const a = anchor.current?.getBoundingClientRect();
      const f = floating.current;
      if (!a || !f) return;
      const w = matchWidth ? a.width : f.offsetWidth;
      const h = f.offsetHeight;
      const vw = window.innerWidth, vh = window.innerHeight;
      let s = side;
      if (s === "bottom" && a.bottom + offset + h > vh && a.top - offset - h > 0) s = "top";
      else if (s === "top" && a.top - offset - h < 0 && a.bottom + offset + h < vh) s = "bottom";
      else if (s === "left" && a.left - offset - w < 0) s = "right";
      else if (s === "right" && a.right + offset + w > vw) s = "left";

      let top = 0, left = 0;
      if (s === "bottom" || s === "top") {
        top = s === "bottom" ? a.bottom + offset : a.top - offset - h;
        left = matchWidth || align === "start" ? a.left : align === "end" ? a.right - w : a.left + a.width / 2 - w / 2;
      } else {
        top = a.top + a.height / 2 - h / 2;
        left = s === "right" ? a.right + offset : a.left - offset - w;
      }
      left = Math.min(Math.max(8, left), vw - w - 8);
      setState({ side: s, style: { position: "fixed", top, left, ...(matchWidth ? { width: a.width } : {}) } });
    };
    update();
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update, true); window.removeEventListener("resize", update); };
  }, [open, side, offset, matchWidth, align, anchor, floating]);

  return state;
}

/**
 * Where to portal a floating element. Inside an open modal <dialog> (Dialog, Drawer) it must live
 * in the dialog, because the dialog sits in the browser's top layer above everything in <body>.
 */
export function portalRoot(anchor: HTMLElement | null): HTMLElement {
  return anchor?.closest("dialog") ?? document.body;
}
