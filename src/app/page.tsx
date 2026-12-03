import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FadeIn } from "@/components/shared/fade-in";

export const metadata: Metadata = {
  title: { absolute: siteConfig.title },
  description: siteConfig.description,
};

/**
 * Minimal placeholder hero. NOT the full website.
 * Proves the design system (tokens + reusable components + motion) is wired.
 * Full sections/content are intentionally deferred (see implementation_plan.md).
 */
export default function Home() {
  return (
    <Section spacing="lg" labelledBy="hero-title">
      <FadeIn className="mx-auto max-w-3xl space-y-8">
        <Badge variant="emerald">Portfolio · foundation ready</Badge>

        <div className="space-y-4">
          <h1
            id="hero-title"
            className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl"
          >
            Ayomide Israel <span className="text-primary-text">Shogbesan</span>
          </h1>
          <p className="max-w-prose text-lg leading-relaxed text-foreground-muted">
            A professional personal portfolio is being built on a premium dark
            foundation. This placeholder confirms the design tokens, reusable
            components, layout shell, and accessible structure are in place.
            Full sections and content come next.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" size="lg">
            Primary action
          </Button>
          <Button variant="accent" size="lg">
            Accent action
          </Button>
          <Button variant="outline" size="lg">
            Secondary
          </Button>
        </div>

        <Card variant="surface" interactive className="max-w-md">
          <CardHeader>
            <CardTitle>Reusable Card</CardTitle>
            <CardDescription>
              Semantic tokens · deep emerald + muted gold · subtle motion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Badge variant="emerald">Emerald</Badge>
              <Badge variant="gold">Gold</Badge>
              <Badge variant="neutral">Neutral</Badge>
            </div>
          </CardContent>
        </Card>
      </FadeIn>
    </Section>
  );
}
