import { useEffect, useState } from "react";

export type Theme = "light" | "dark";
export type Radius = "pill" | "soft" | "sharp";
export type Glow = "off" | "soft" | "max";
export interface Settings { theme: Theme; radius: Radius; glow: Glow }

const KEY = "zz-site-settings";

function initial(): Settings {
  const sys: Theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const q = new URLSearchParams(location.search);
  const fromUrl: Partial<Settings> = {};
  if (q.get("theme") === "light" || q.get("theme") === "dark") fromUrl.theme = q.get("theme") as Theme;
  if (["pill", "soft", "sharp"].includes(q.get("radius") ?? "")) fromUrl.radius = q.get("radius") as Radius;
  if (["off", "soft", "max"].includes(q.get("glow") ?? "")) fromUrl.glow = q.get("glow") as Glow;
  if (Object.keys(fromUrl).length) return { theme: sys, radius: "pill", glow: "soft", ...fromUrl };
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved) return { theme: saved.theme ?? sys, radius: saved.radius ?? "pill", glow: saved.glow ?? "soft" };
  } catch { /* storage unavailable */ }
  return { theme: sys, radius: "pill", glow: "soft" };
}

/** Site-wide Theme x Radius x Glow, applied as data attributes on <html>. */
export function useSettings() {
  const [s, setS] = useState<Settings>(initial);
  useEffect(() => {
    const el = document.documentElement;
    el.dataset.theme = s.theme;
    el.dataset.radius = s.radius;
    el.dataset.glow = s.glow;
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ignore */ }
  }, [s]);
  return [s, (patch: Partial<Settings>) => setS((p) => ({ ...p, ...patch }))] as const;
}
