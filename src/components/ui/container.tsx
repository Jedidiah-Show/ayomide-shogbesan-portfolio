import * as React from "react";

import { cn } from "@/lib/utils";

export type ContainerSize = "sm" | "default" | "lg" | "prose" | "wide" | "full";

const sizeClasses: Record<ContainerSize, string> = {
  sm: "max-w-2xl",
  default: "max-w-[var(--container-max)]",
  lg: "max-w-[var(--container-wide)]",
  prose: "max-w-[var(--container-prose)]",
  wide: "max-w-[var(--container-wide)]",
  full: "max-w-none",
};

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Element to render. Defaults to `div`. */
  as?: React.ElementType;
  /** Max-width preset. Defaults to `default`. */
  size?: ContainerSize;
  /** Disable horizontal gutter padding. */
  noGutter?: boolean;
}

/**
 * Centers content and applies responsive horizontal padding.
 * The workhorse layout primitive for pages and sections.
 */
export function Container({
  as: Tag = "div",
  size = "default",
  noGutter = false,
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full",
        sizeClasses[size],
        !noGutter && "px-4 sm:px-6 lg:px-8",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
