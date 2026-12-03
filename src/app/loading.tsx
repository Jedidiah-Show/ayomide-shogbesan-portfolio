import { Section } from "@/components/ui/section";

/** Route-level loading skeleton. Announced politely to assistive tech. */
export default function Loading() {
  return (
    <Section spacing="lg" labelledBy="loading-title">
      <div
        role="status"
        aria-live="polite"
        className="mx-auto max-w-3xl space-y-6"
      >
        <span className="sr-only" id="loading-title">
          Loading…
        </span>
        <div className="h-6 w-32 rounded-full bg-surface-elevated animate-pulse-soft" />
        <div className="h-12 w-3/4 rounded-md bg-surface-elevated animate-pulse-soft" />
        <div className="h-4 w-full rounded bg-surface-elevated animate-pulse-soft" />
        <div className="h-4 w-5/6 rounded bg-surface-elevated animate-pulse-soft" />
      </div>
    </Section>
  );
}
