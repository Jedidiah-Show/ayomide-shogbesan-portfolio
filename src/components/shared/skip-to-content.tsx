/** Accessibility: first focusable element, jumps keyboard users past chrome. */
export function SkipToContent() {
  return (
    <a
      href="#main"
      className={[
        "sr-only focus:not-sr-only",
        "fixed left-4 top-4 z-[var(--z-toast)]",
        "rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] focus-visible:ring-offset-2",
      ].join(" ")}
    >
      Skip to content
    </a>
  );
}
