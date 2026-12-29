import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.subtitle,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="overflow-x-clip py-16 sm:py-24">
      <Container className="max-w-4xl">
        <Link
          href="/#projects"
          className={buttonClasses("ghost", "sm", "mb-8 -ml-3 min-h-[44px]")}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Projects
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs text-accent">
            {project.context}
          </span>
          <Badge variant="outline">{project.category}</Badge>
          <Badge variant="outline">{project.period}</Badge>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-3 max-w-prose text-lg text-secondary">
          {project.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        <div className="mt-12 space-y-8 border-t border-hairline pt-10">
          <section aria-labelledby="problem-heading">
            <h2
              id="problem-heading"
              className="font-mono text-xs font-medium tracking-wider text-muted uppercase"
            >
              01 // Problem Statement
            </h2>
            <p className="mt-3 max-w-prose text-base leading-relaxed text-secondary">
              {project.problem}
            </p>
          </section>

          <section aria-labelledby="decision-heading">
            <h2
              id="decision-heading"
              className="font-mono text-xs font-medium tracking-wider text-muted uppercase"
            >
              02 // Engineering Decision
            </h2>
            <p className="mt-3 max-w-prose text-base leading-relaxed text-secondary">
              {project.engineeringDecision}
            </p>
          </section>

          <section aria-labelledby="outcome-heading">
            <h2
              id="outcome-heading"
              className="font-mono text-xs font-medium tracking-wider text-accent uppercase"
            >
              03 // Outcome & Impact
            </h2>
            <p className="mt-3 max-w-prose text-base leading-relaxed text-primary">
              {project.outcome}
            </p>
          </section>

          <section aria-labelledby="architecture-heading">
            <h2
              id="architecture-heading"
              className="font-mono text-xs font-medium tracking-wider text-muted uppercase"
            >
              04 // Architecture Notes
            </h2>
            <ul className="mt-4 space-y-3 rounded-xl border border-hairline bg-surface p-6">
              {project.architectureNotes.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-3 text-sm leading-relaxed text-secondary"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Container>
    </main>
  );
}
