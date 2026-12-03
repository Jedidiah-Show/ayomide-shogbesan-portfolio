import * as React from "react";

import { cn } from "@/lib/utils";

export type FadeInAnimation =
  | "fade-in"
  | "slide-up"
  | "slide-down"
  | "slide-in-left"
  | "slide-in-right"
  | "scale-in";

export interface FadeInProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Which keyframe to apply. Defaults to `slide-up`. */
  animation?: FadeInAnimation;
  /** Delay in ms before the animation starts. */
  delayMs?: number;
  /** Element to render. Defaults to `div`. */
  as?: React.ElementType;
}

/**
 * CSS-only entrance animation (no JavaScript, no layout shift).
 * Respects `prefers-reduced-motion` automatically (see animations.css).
 *
 * For scroll-triggered reveals, wrap content in this inside a viewport-aware
 * parent or use the `stagger` utility class; keep motion subtle + purposeful.
 */
export function FadeIn({
  animation = "slide-up",
  delayMs = 0,
  as: Tag = "div",
  className,
  style,
  children,
  ...props
}: FadeInProps) {
  return (
    <Tag
      className={cn(`animate-${animation}`, className)}
      style={{ animationDelay: delayMs ? `${delayMs}ms` : undefined, ...style }}
      {...props}
    >
      {children}
    </Tag>
  );
}
