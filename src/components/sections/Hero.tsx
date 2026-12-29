import { ArrowRight, FileDown, Mail, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { AnchorButton } from "@/components/ui/Button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-hairline py-16 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="accent">
              <span
                className="mr-2 inline-block h-2 w-2 rounded-full bg-accent"
                aria-hidden="true"
              />
              {SITE_CONFIG.availability}
            </Badge>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
              <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              {SITE_CONFIG.location} · {SITE_CONFIG.relocationNote}
            </span>
          </div>

          <p className="mt-6 font-mono text-sm font-medium tracking-wide text-accent">
            {SITE_CONFIG.name} — {SITE_CONFIG.role}
          </p>

          <h1
            id="hero-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-primary sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
          >
            {SITE_CONFIG.headline}
          </h1>

          <p className="mt-5 max-w-prose text-base leading-relaxed text-secondary sm:text-lg">
            {SITE_CONFIG.pitch}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <AnchorButton href="#projects" variant="primary" size="md">
              View Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AnchorButton>

            <AnchorButton
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="md"
            >
              <FileDown className="h-4 w-4 text-accent" aria-hidden="true" />
              Download Resume
            </AnchorButton>

            <AnchorButton href="#contact" variant="ghost" size="md">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact
            </AnchorButton>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-hairline pt-6">
            {SITE_CONFIG.socials.map((social) => (
              <ExternalLink
                key={social.platform}
                href={social.href}
                className="min-h-[44px] font-mono text-xs text-secondary hover:text-accent"
              >
                <SocialIcon platform={social.platform} className="h-4 w-4" />
                <span>{social.label}</span>
              </ExternalLink>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
