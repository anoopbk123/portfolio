import { Award, GraduationCap, ShieldCheck } from "lucide-react";
import {
  AWARDS_AND_CERTIFICATIONS,
  EDUCATION_ITEMS,
} from "@/data/education";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-hairline py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="education-heading"
          index="04 // Education & Recognition"
          title="Academic Foundation & Awards"
          subtitle="Postgraduate computer science training, industry recognition, and IIT NPTEL certifications."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <RevealOnScroll>
            <div className="h-full rounded-xl border border-hairline bg-surface p-6">
              <div className="flex items-center gap-2.5 text-accent">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
                <h3 className="font-mono text-xs font-medium tracking-wider uppercase">
                  Education
                </h3>
              </div>

              <div className="mt-5 space-y-5">
                {EDUCATION_ITEMS.map((edu) => (
                  <div key={edu.degree}>
                    <h4 className="text-lg font-semibold text-primary">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm text-secondary">
                      {edu.institution} · {edu.location}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2.5">
                      <Badge variant="accent">{edu.score}</Badge>
                      <Badge variant="outline">{edu.period}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.06}>
            <div className="h-full rounded-xl border border-hairline bg-surface p-6">
              <div className="flex items-center gap-2.5 text-accent">
                <Award className="h-5 w-5" aria-hidden="true" />
                <h3 className="font-mono text-xs font-medium tracking-wider uppercase">
                  Awards & Certifications
                </h3>
              </div>

              <ul className="mt-5 divide-y divide-hairline">
                {AWARDS_AND_CERTIFICATIONS.map((item) => (
                  <li key={item.title} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-primary">
                          {item.title}
                        </p>
                        <p className="mt-0.5 font-mono text-xs text-accent">
                          {item.issuer}
                        </p>
                        {item.note ? (
                          <p className="mt-1 text-xs text-secondary">
                            {item.note}
                          </p>
                        ) : null}
                      </div>
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-muted"
                        aria-hidden="true"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </RevealOnScroll>
        </div>
      </Container>
    </section>
  );
}
