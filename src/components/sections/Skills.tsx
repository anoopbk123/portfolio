import { SKILL_GROUPS } from "@/data/skills";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-hairline py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="skills-heading"
          index="03 // Technical Skills"
          title="Core Stack & Architecture"
          subtitle="Technologies and engineering practices used across production full-stack systems."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => (
            <RevealOnScroll key={group.domain} delay={idx * 0.04}>
              <div className="flex h-full flex-col rounded-xl border border-hairline bg-surface p-6">
                <h3 className="text-base font-semibold text-primary">
                  {group.domain}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-secondary">
                  {group.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
