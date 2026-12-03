import * as React from "react";

import { cn } from "@/lib/utils";

export type CardVariant = "surface" | "elevated" | "outline" | "ghost";
export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Visual treatment. Defaults to `surface`. */
  variant?: CardVariant;
  /** Enable subtle hover lift + border accent. */
  interactive?: boolean;
  /** Padding preset. Defaults to `md`. */
  padding?: CardPadding;
}

const variantClasses: Record<CardVariant, string> = {
  surface: "bg-surface border border-border",
  elevated: "bg-surface-elevated border border-border-strong shadow-md",
  outline: "bg-transparent border border-border",
  ghost: "bg-transparent border border-transparent",
};

const paddingClasses: Record<CardPadding, string> = {
  none: "p-0",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

/** Reusable surface. Pair with CardHeader / CardTitle / CardContent / CardFooter. */
export function Card({
  variant = "surface",
  interactive = false,
  padding = "md",
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg text-foreground",
        variantClasses[variant],
        paddingClasses[padding],
        "transition-[border-color,background-color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-standard)]",
        interactive &&
          "hover:border-primary-border hover:bg-surface-elevated hover:shadow-lg motion-safe:hover:-translate-y-0.5",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-1.5", className)} {...props} />;
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "text-lg font-semibold tracking-tight text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn("text-sm text-foreground-muted", className)} {...props} />
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("pt-4", className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex items-center gap-3 pt-4", className)} {...props} />
  );
}
