import { EXPERIENCE_ITEMS } from "@/data/experience";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-hairline py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="experience-heading"
          index="01 // Experience"
          title="Engineering Timeline"
          subtitle="Production full-stack delivery, backend performance optimization, and team leadership."
        />

        <div className="relative space-y-10 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-hairline sm:before:left-[11px]">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <RevealOnScroll key={item.id} delay={idx * 0.05}>
              <article className="relative pl-8 sm:pl-10">
                <span
                  className="absolute top-2 left-0 h-3.5 w-3.5 rounded-full border-2 border-accent bg-canvas sm:h-5 sm:w-5 sm:left-0.5"
                  aria-hidden="true"
                />

                <div className="rounded-xl border border-hairline bg-surface p-6 sm:p-7">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-primary sm:text-xl">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-accent">
                        {item.company}
                      </p>
                      <p className="mt-1 font-mono text-xs text-muted">
                        {item.type}
                      </p>
                    </div>
                    <p className="shrink-0 font-mono text-xs font-medium text-secondary">
                      {item.period}
                    </p>
                  </div>

                  <p className="mt-4 max-w-prose text-sm leading-relaxed text-secondary">
                    {item.scope}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-secondary"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-hairline pt-4">
                    {item.stack.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
