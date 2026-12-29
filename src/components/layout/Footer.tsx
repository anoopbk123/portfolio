import { Container } from "@/components/ui/Container";
import { SITE_CONFIG } from "@/data/site";
import { NAV_ITEMS } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-surface/40 py-10">
      <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-sm font-semibold text-primary">
            {SITE_CONFIG.name}
          </p>
          <p className="mt-1 text-xs text-muted">
            {SITE_CONFIG.role} · {SITE_CONFIG.location} ({SITE_CONFIG.relocationNote})
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={`/${item.href}`}
              className="text-xs font-medium text-secondary transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <p className="font-mono text-xs text-muted">
          © {currentYear} {SITE_CONFIG.name}
        </p>
      </Container>
    </footer>
  );
}
