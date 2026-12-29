"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FileDown, Menu } from "lucide-react";
import { NAV_ITEMS } from "@/lib/constants";
import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavIcon } from "@/components/layout/NavIcon";
import { buttonClasses } from "@/components/ui/Button";

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.sectionId),
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className="sticky top-0 z-40 border-b border-hairline"
        style={{ backgroundColor: "var(--header-bg)" }}
      >
        <Container className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-primary transition-colors hover:text-accent"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-accent/30 bg-accent-soft text-xs font-semibold text-accent">
              {SITE_CONFIG.initials}
            </span>
            <span className="hidden sm:inline">{SITE_CONFIG.name}</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                  <a
                  key={item.href}
                  href={`/${item.href}`}
                  className={`group inline-flex min-h-[40px] items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-accent"
                      : "text-secondary hover:text-primary"
                  }`}
                >
                  <NavIcon
                    sectionId={item.sectionId}
                    className={
                      isActive
                        ? "text-accent"
                        : "text-muted transition-colors group-hover:text-accent"
                    }
                  />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses(
                "secondary",
                "sm",
                "hidden sm:inline-flex min-h-[44px]",
              )}
            >
              <FileDown className="h-4 w-4 text-accent" aria-hidden="true" />
              Resume
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-hairline bg-surface text-secondary hover:text-primary md:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu
        open={mobileOpen}
        activeSection={activeSection}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}
