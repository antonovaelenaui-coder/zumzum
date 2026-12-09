import { forwardRef, type HTMLAttributes, type ImgHTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";

export type CardVariant = "glass" | "solid" | "outline" | "glow";
export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** `glass` translucent (default), `solid` opaque, `outline` line only, `glow` spinning liquid ring. */
  variant?: CardVariant;
  padding?: CardPadding;
  /** Lifts on hover. Use for clickable cards. */
  interactive?: boolean;
}

const variants: Record<CardVariant, string> = {
  glass: "zz-glass border border-line",
  solid: "bg-surface-raised border border-line shadow-glow-1",
  outline: "border border-line-strong bg-transparent",
  glow: "zz-glow-ring bg-surface-raised",
};
// --zz-card-pad lets CardMedia bleed to the edges with matching negative margins.
const paddings: Record<CardPadding, string> = {
  none: "p-0 [--zz-card-pad:0px]",
  sm: "p-4 [--zz-card-pad:--spacing(4)]",
  md: "p-6 [--zz-card-pad:--spacing(6)]",
  lg: "p-8 [--zz-card-pad:--spacing(8)]",
};

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { variant = "glass", padding = "md", interactive, className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        "flex flex-col gap-4 rounded-card text-fg",
        variants[variant],
        paddings[padding],
        interactive && "cursor-pointer transition-[translate,box-shadow] duration-[var(--zz-duration-base)] ease-squish hover:-translate-y-1 hover:shadow-glow-2",
        className,
      )}
      {...rest}
    />
  );
});

export function CardHeader({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-1", className)} {...rest} />;
}

export function CardTitle({ className, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("m-0 text-xl font-semibold leading-tight tracking-[-0.02em]", className)} {...rest} />;
}

export function CardDescription({ className, ...rest }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("m-0 text-sm text-fg-subtle", className)} {...rest} />;
}

export function CardContent({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-3", className)} {...rest} />;
}

export function CardFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mt-auto flex items-center gap-3", className)} {...rest} />;
}

export interface CardMediaProps extends ImgHTMLAttributes<HTMLImageElement> {
  /** Custom media (video, gradient, illustration) instead of an <img>. */
  children?: ReactNode;
}

/** Edge-to-edge image on top of a card. Put it first inside <Card>. Default ratio 16:9; override with className (e.g. "aspect-square"). */
export function CardMedia({ className, children, alt = "", ...rest }: CardMediaProps) {
  return (
    <div
      className={cn(
        "relative -mx-(--zz-card-pad) -mt-(--zz-card-pad) aspect-video overflow-hidden rounded-t-[inherit]",
        className,
      )}
    >
      {children ?? <img alt={alt} className="size-full object-cover" {...rest} />}
    </div>
  );
}
