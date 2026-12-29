import { FileDown, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { AnchorButton } from "@/components/ui/Button";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="contact-heading"
          index="06 // Contact"
          title="Let’s Connect"
          subtitle="Available for full-stack, frontend, and backend engineering roles (remote, hybrid, or on-site)."
        />

        <div className="rounded-2xl border border-hairline bg-surface p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-center">
            <div className="lg:col-span-2">
              <p className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
                Direct Contact
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-primary">
                {SITE_CONFIG.email}
              </h3>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-secondary">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                  {SITE_CONFIG.location} ({SITE_CONFIG.relocationNote})
                </span>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  {SITE_CONFIG.phone}
                </a>
              </div>
              <p className="mt-4 max-w-prose text-xs text-muted">
                Resume PDF is served from <code className="font-mono text-secondary">/resume.pdf</code>{" "}
                (ensure your final PDF is placed at{" "}
                <code className="font-mono text-secondary">public/resume.pdf</code>).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <CopyEmailButton email={SITE_CONFIG.email} />
              <AnchorButton
                href={`mailto:${SITE_CONFIG.email}`}
                variant="secondary"
                size="md"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Send Email
              </AnchorButton>
              <AnchorButton
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                size="md"
              >
                <FileDown className="h-4 w-4 text-accent" aria-hidden="true" />
                Resume PDF
              </AnchorButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
