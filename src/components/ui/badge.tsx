import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  [
    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5",
    "text-xs font-medium tracking-wide",
    "transition-colors duration-[var(--duration-fast)]",
  ],
  {
    variants: {
      variant: {
        neutral: "border-border bg-surface text-foreground-muted",
        emerald: "border-primary-border bg-primary-subtle text-primary-text",
        gold: "border-accent-border bg-accent-subtle text-accent-text",
        outline: "border-border-strong bg-transparent text-foreground",
        success: "border-primary-border bg-success-subtle text-primary-text",
        warning: "border-accent-border bg-warning-subtle text-accent-text",
        danger: "border-danger/30 bg-danger-subtle text-danger",
      },
    },
    defaultVariants: { variant: "neutral" },
  },
);

export interface BadgeProps
  extends
    React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

/** Small status / label chip. Emerald + gold variants match the brand accents. */
export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { badgeVariants };
