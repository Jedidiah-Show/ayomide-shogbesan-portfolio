import Link from "next/link";

import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function NotFound() {
  return (
    <Section spacing="lg" labelledBy="not-found-title" className="text-center">
      <div className="mx-auto max-w-md space-y-6">
        <Badge variant="neutral">404</Badge>
        <h1
          id="not-found-title"
          className="text-3xl font-semibold tracking-tight"
        >
          Page not found
        </h1>
        <p className="text-foreground-muted">
          The page you’re looking for doesn’t exist or has moved.
        </p>
        <Button asChild variant="outline">
          <Link href="/">Back to home</Link>
        </Button>
      </div>
    </Section>
  );
}
