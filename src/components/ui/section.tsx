import * as React from "react";

import { cn } from "@/lib/utils";
import { Container, type ContainerSize } from "@/components/ui/container";

export type SectionSpacing = "none" | "sm" | "md" | "lg";

const spacingClasses: Record<SectionSpacing, string> = {
  none: "py-0",
  sm: "py-10 md:py-14",
  md: "py-16 md:py-24",
  lg: "py-24 md:py-32",
};

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /** Vertical rhythm. Defaults to `md`. */
  spacing?: SectionSpacing;
  /** Wrap children in a `Container`. Defaults to `true`. */
  container?: boolean;
  /** Container max-width when `container` is true. */
  containerSize?: ContainerSize;
  /** Add a top hairline divider. */
  divider?: boolean;
  /** Accessible label id for `aria-labelledby`. */
  labelledBy?: string;
}

/**
 * Semantic `<section>` with consistent vertical rhythm and optional container.
 * Use `labelledBy` to associate a heading id for accessibility.
 */
export function Section({
  spacing = "md",
  container = true,
  containerSize = "default",
  divider = false,
  labelledBy,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      aria-labelledby={labelledBy}
      className={cn(
        spacingClasses[spacing],
        divider && "border-t border-border",
        className,
      )}
      {...props}
    >
      {container ? (
        <Container size={containerSize}>{children}</Container>
      ) : (
        children
      )}
    </section>
  );
}
