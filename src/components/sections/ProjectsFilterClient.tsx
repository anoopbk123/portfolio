"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import { StaggerContainer } from "@/components/motion/StaggerContainer";
import { StaggerItem } from "@/components/motion/StaggerItem";

const ProjectDrawer = dynamic(
  () =>
    import("@/components/ui/ProjectDrawer").then((mod) => mod.ProjectDrawer),
  { ssr: false, loading: () => null },
);

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full Stack",
  "Real-Time & Systems",
  "Frontend",
];

interface ProjectsFilterClientProps {
  projects: ProjectItem[];
}

export function ProjectsFilterClient({ projects }: ProjectsFilterClientProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <>
      <div
        role="tablist"
        aria-label="Filter projects by engineering domain"
        className="mb-8 flex flex-wrap gap-2"
      >
        {CATEGORIES.map((category) => {
          const isSelected = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveCategory(category)}
              className={`min-h-[44px] rounded-lg px-4 font-mono text-xs font-medium transition-colors cursor-pointer ${
                isSelected
                  ? "bg-accent text-accent-contrast"
                  : "border border-hairline bg-surface text-secondary hover:border-hairline-strong hover:text-primary"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((project) => (
          <StaggerItem key={project.slug}>
            <article className="flex h-full flex-col justify-between rounded-xl border border-hairline bg-surface p-6 transition-colors hover:border-hairline-strong">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-accent">
                    {project.context}
                  </span>
                  <Badge variant="outline">{project.category}</Badge>
                </div>

                <h3 className="mt-3 text-lg font-semibold text-primary sm:text-xl">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm text-secondary">
                  {project.subtitle}
                </p>

                <div className="mt-4 space-y-2.5 border-t border-hairline pt-4 text-sm">
                  <p className="text-secondary">
                    <span className="font-mono text-xs font-medium text-muted uppercase">
                      Problem:{" "}
                    </span>
                    {project.problem}
                  </p>
                  <p className="text-primary">
                    <span className="font-mono text-xs font-medium text-accent uppercase">
                      Outcome:{" "}
                    </span>
                    {project.outcome}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-hairline pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className={buttonClasses("secondary", "sm", "min-h-[44px]")}
                >
                  <Layers className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  Quick Architecture View
                </button>
                <Link
                  href={`/projects/${project.slug}`}
                  className={buttonClasses("ghost", "sm", "min-h-[44px]")}
                >
                  Full Page
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerContainer>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
