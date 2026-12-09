import { useState, type HTMLAttributes, type ReactNode } from "react";
import { User } from "lucide-react";
import { cn } from "../../lib/cn";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";
export type AvatarTone = "neutral" | "primary" | "liquid";

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  size?: AvatarSize;
  /** Image URL. Falls back to initials, then to the icon, if it fails to load. */
  src?: string;
  /** Required with src. Usually the person's name. */
  alt?: string;
  /** Up to 2 letters, e.g. "AK". */
  initials?: string;
  /** Icon shown when there is no image and no initials. Default: user icon. */
  icon?: ReactNode;
  /** Initials fill: calm `neutral` (default), `primary`, or the `liquid` gradient as an accent. */
  tone?: AvatarTone;
  /** Small online dot at the bottom right. */
  status?: boolean;
}

const sizes: Record<AvatarSize, string> = {
  xs: "size-6 text-xs [&_svg]:size-4",
  sm: "size-8 text-xs [&_svg]:size-4",
  md: "size-10 text-sm [&_svg]:size-5",
  lg: "size-14 text-xl [&_svg]:size-6",
  xl: "size-20 text-[length:var(--zz-font-size-28)] [&_svg]:size-6",
};
const statusSizes: Record<AvatarSize, string> = { xs: "size-1.5", sm: "size-2", md: "size-2.5", lg: "size-3.5", xl: "size-[18px]" };

const initialsTone: Record<AvatarTone, string> = {
  neutral: "bg-surface-neutral-pressed text-fg",
  primary: "bg-surface-primary text-fg-on-primary",
  liquid: "bg-[image:var(--zz-gradient-aurora)] text-fg-on-color",
};

export function Avatar({ size = "md", src, alt, initials, icon, tone = "neutral", status, className, ...rest }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const showImage = src && !failed;
  const type = showImage ? "image" : initials ? "initials" : "icon";
  const label = rest["aria-label"] ?? alt ?? initials;

  return (
    <span
      role={type === "image" ? undefined : "img"}
      aria-label={type === "image" ? undefined : label}
      className={cn("relative inline-flex shrink-0", sizes[size], className)}
      {...rest}
    >
      <span
        className={cn(
          "flex size-full items-center justify-center overflow-hidden rounded-full font-semibold leading-none",
          type === "initials" && initialsTone[tone],
          type === "image" && "bg-surface-neutral",
          type === "icon" && "bg-surface-neutral-hover text-fg-subtle",
        )}
      >
        {type === "image" && <img src={src} alt={alt ?? ""} onError={() => setFailed(true)} className="size-full object-cover" />}
        {type === "initials" && <span aria-hidden>{initials!.slice(0, 2).toUpperCase()}</span>}
        {type === "icon" && (icon ?? <User aria-hidden />)}
      </span>
      {status && (
        <span
          aria-hidden
          className={cn("absolute bottom-0 right-0 rounded-full bg-surface-success-bold shadow-[0_0_0_var(--zz-border-width-focus)_var(--zz-surface-page)]", statusSizes[size])}
        />
      )}
    </span>
  );
}

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  size?: Extract<AvatarSize, "sm" | "md">;
  /** How many avatars to show before the "+N" counter. */
  max?: number;
  children: ReactNode[];
}

/** Overlapping avatars with a "+N" counter for the rest. */
export function AvatarGroup({ size = "md", max = 3, className, children, ...rest }: AvatarGroupProps) {
  const shown = children.slice(0, max);
  const more = children.length - shown.length;
  return (
    <div role="group" className={cn("flex items-center -space-x-2", className)} {...rest}>
      {shown}
      {more > 0 && (
        <span
          aria-label={`${more} more`}
          role="img"
          className={cn(
            "relative inline-flex shrink-0 items-center justify-center rounded-full bg-surface-raised font-semibold leading-none text-fg-subtle",
            "shadow-[0_0_0_var(--zz-border-width-focus)_var(--zz-surface-page)]",
            size === "sm" ? "size-8 text-xs" : "size-10 text-sm",
          )}
        >
          +{more}
        </span>
      )}
    </div>
  );
}
