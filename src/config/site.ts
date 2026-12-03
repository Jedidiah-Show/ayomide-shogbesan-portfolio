/**
 * Central site configuration. Nothing here is invented; fill in real values as
 * content is confirmed. URLs come from env with safe local defaults.
 */

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const siteConfig = {
  /** Person / brand name. */
  name: "Ayomide Israel Shogbesan",
  /** Short name for compact contexts. */
  shortName: "Ayomide",
  /** <title> default + template. */
  title: "Ayomide Israel Shogbesan",
  titleTemplate: "%s · Ayomide Israel Shogbesan",
  /** Meta description. Keep factual; do not overclaim. */
  description:
    "Professional portfolio of Ayomide Israel Shogbesan. Selected work, background, and ways to get in touch.",
  /** Canonical origin (no trailing slash). */
  url: siteUrl.replace(/\/$/, ""),
  /** Theme color for browser UI (premium dark). */
  themeColor: "#0a0e0c",
  /** Open Graph image (relative to /public). Add a real 1200x630 then wire it. */
  ogImage: "/og-image.png",
  locale: "en_US",
  /** Primary nav. Intentionally minimal until routes are built. */
  nav: [{ label: "Home", href: "/" }] satisfies readonly NavItem[],
  /** External profiles. Left empty until real links are provided. */
  links: {
    email: undefined as string | undefined,
    github: undefined as string | undefined,
    linkedin: undefined as string | undefined,
    twitter: undefined as string | undefined,
    website: undefined as string | undefined,
  },
  /** Footer note. */
  copyright: "All rights reserved.",
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export type SiteConfig = typeof siteConfig;
