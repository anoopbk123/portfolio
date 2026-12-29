import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";

export function ImpactStrip() {
  return (
    <section
      aria-label="Key engineering metrics"
      className="border-b border-hairline bg-surface/50 py-10"
    >
      <Container>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_CONFIG.impactMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-hairline bg-surface p-5"
            >
              <p className="font-mono text-2xl font-bold tracking-tight text-accent sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-primary">
                {metric.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-secondary">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
