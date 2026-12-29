import { PROJECTS } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectsFilterClient } from "@/components/sections/ProjectsFilterClient";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-hairline py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="projects-heading"
          index="02 // Projects & Case Studies"
          title="Selected Systems & Applications"
          subtitle="Production architecture from enterprise ERP systems alongside full-stack and academic projects."
        />

        <ProjectsFilterClient projects={PROJECTS} />
      </Container>
    </section>
  );
}
