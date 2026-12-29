"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { m, AnimatePresence } from "framer-motion";
import type { ProjectItem } from "@/types/portfolio";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    closeBtnRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65"
            aria-hidden="true"
          />

          <m.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-hairline bg-canvas p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
              <div>
                <p className="font-mono text-xs text-accent">
                  {project.context} · {project.period}
                </p>
                <h3
                  id="drawer-project-title"
                  className="mt-1.5 text-xl font-semibold text-primary sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-hairline bg-surface text-secondary transition-colors hover:border-hairline-strong hover:text-primary cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 flex-1 space-y-6">
              <div>
                <h4 className="font-mono text-xs font-medium tracking-wider text-muted uppercase">
                  Problem
                </h4>
                <p className="mt-2 max-w-prose text-sm leading-relaxed text-secondary">
                  {project.problem}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-medium tracking-wider text-muted uppercase">
                  Engineering Decision
                </h4>
                <p className="mt-2 max-w-prose text-sm leading-relaxed text-secondary">
                  {project.engineeringDecision}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-medium tracking-wider text-muted uppercase">
                  Outcome
                </h4>
                <p className="mt-2 max-w-prose text-sm leading-relaxed text-primary">
                  {project.outcome}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-medium tracking-wider text-muted uppercase">
                  Architecture Notes
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {project.architectureNotes.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-2.5 text-sm text-secondary"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs font-medium tracking-wider text-muted uppercase">
                  Core Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5">
              <Link
                href={`/projects/${project.slug}`}
                onClick={onClose}
                className={buttonClasses("primary", "md")}
              >
                Full Case Study
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={onClose}
                className={buttonClasses("secondary", "md")}
              >
                Close
              </button>
            </div>
          </m.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
