"use client";

import { useEffect } from "react";

import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surface for observability; swap in a real logger later.
    console.error(error);
  }, [error]);

  return (
    <Section spacing="lg" labelledBy="error-title" className="text-center">
      <div className="mx-auto max-w-md space-y-6">
        <Badge variant="danger">Error</Badge>
        <h1 id="error-title" className="text-3xl font-semibold tracking-tight">
          Something went wrong
        </h1>
        <p className="text-foreground-muted">
          An unexpected error occurred. You can try again.
        </p>
        <Button variant="outline" onClick={() => reset()}>
          Try again
        </Button>
      </div>
    </Section>
  );
}
