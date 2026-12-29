import { SKILL_GROUPS } from "@/data/skills";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillsCarouselClient } from "@/components/sections/SkillsCarouselClient";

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
          title="Core Stack & Architecture"
          subtitle="Technologies and engineering practices used across production full-stack systems."
        />

        <SkillsCarouselClient groups={SKILL_GROUPS} />
      </Container>
    </section>
  );
}
