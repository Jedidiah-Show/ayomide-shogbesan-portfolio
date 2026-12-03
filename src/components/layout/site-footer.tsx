import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

/** Minimal footer. Kept static (no dynamic time APIs). */
export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border-subtle">
      <Container className="flex flex-col gap-2 py-8 text-sm text-foreground-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {siteConfig.name}. {siteConfig.copyright}
        </p>
        <p className="text-foreground-subtle">
          Built with Next.js. {/* dark premium foundation */}
        </p>
      </Container>
    </footer>
  );
}
