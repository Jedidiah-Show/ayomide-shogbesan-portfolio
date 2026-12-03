import * as React from "react";
import NextLink, { type LinkProps as NextLinkProps } from "next/link";

import { cn } from "@/lib/utils";

export interface LinkProps
  extends
    Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof NextLinkProps>,
    NextLinkProps {
  /** Apply on-brand accent styling. Defaults to `true`. */
  accent?: boolean;
}

/**
 * Thin wrapper over next/link.
 * - internal hrefs -> client-side navigation
 * - external hrefs (http/mailto/tel) -> safe `rel` + `target`
 * Default styling: muted text that lifts to foreground + accent on hover.
 */
export function Link({
  accent = true,
  className,
  href,
  children,
  target,
  rel,
  ...props
}: LinkProps) {
  const hrefStr = typeof href === "string" ? href : (href.pathname ?? "");
  const isExternal =
    /^(https?:)?\/\//.test(hrefStr) ||
    hrefStr.startsWith("mailto:") ||
    hrefStr.startsWith("tel:");
  const isHash = hrefStr.startsWith("#");

  const base = cn(
    "transition-colors duration-[var(--duration-fast)]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] focus-visible:rounded-sm",
    accent
      ? "text-foreground-muted hover:text-primary-text"
      : "text-foreground",
    className,
  );

  if (isExternal || isHash) {
    return (
      <a
        href={hrefStr}
        className={base}
        target={target ?? (isExternal ? "_blank" : undefined)}
        rel={rel ?? (isExternal ? "noopener noreferrer" : undefined)}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </a>
    );
  }

  return (
    <NextLink href={href} className={base} target={target} rel={rel} {...props}>
      {children}
    </NextLink>
  );
}

/** On-brand inline text link (underline on hover). */
export function TextLink({ className, ...props }: LinkProps) {
  return (
    <Link
      className={cn(
        "font-medium text-primary-text underline-offset-4 hover:underline",
        className,
      )}
      {...props}
    />
  );
}
