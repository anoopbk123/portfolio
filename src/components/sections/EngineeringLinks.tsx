import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function EngineeringLinks() {
  return (
    <section
      aria-labelledby="engineering-links-heading"
      className="border-b border-hairline bg-surface/35 py-16 sm:py-20"
    >
      <Container>
        <SectionHeading
          id="engineering-links-heading"
          title="Engineering Activity"
          subtitle="Code repositories, technical writing, and problem-solving profiles."
          className="mb-8"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_CONFIG.socials.map((social) => (
            <ExternalLink
              key={social.platform}
              href={social.href}
              className="group flex min-h-[76px] items-center justify-between rounded-xl border border-hairline bg-surface p-5 transition-colors hover:border-hairline-strong hover:bg-elevated/50"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline bg-elevated text-accent">
                  <SocialIcon platform={social.platform} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-primary">
                    {social.label}
                  </p>
                  <p className="truncate font-mono text-xs text-muted">
                    {social.handle}
                  </p>
                </div>
              </div>
            </ExternalLink>
          ))}
        </div>
      </Container>
    </section>
  );
}
