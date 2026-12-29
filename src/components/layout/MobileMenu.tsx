"use client";

import { useEffect, useRef } from "react";
import { FileDown, X } from "lucide-react";
import { NAV_ITEMS } from "@/lib/constants";
import { SITE_CONFIG } from "@/data/site";
import { NavIcon } from "@/components/layout/NavIcon";
import { buttonClasses } from "@/components/ui/Button";

interface MobileMenuProps {
  open: boolean;
  activeSection: string;
  onClose: () => void;
}

export function MobileMenu({ open, activeSection, onClose }: MobileMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-black/65"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 z-10 flex w-full max-w-xs flex-col border-l border-hairline bg-canvas p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-hairline pb-4">
          <span className="font-mono text-sm font-semibold tracking-wider text-primary">
            {SITE_CONFIG.initials}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-hairline bg-surface text-secondary hover:text-primary cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile primary" className="mt-6 flex flex-col gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <a
                key={item.href}
                href={`/${item.href}`}
                onClick={onClose}
                className={`flex min-h-[44px] items-center gap-3 rounded-lg px-3.5 text-base font-medium transition-colors ${
                  isActive
                    ? "bg-accent-soft text-accent"
                    : "text-secondary hover:bg-surface hover:text-primary"
                }`}
              >
                <NavIcon
                  sectionId={item.sectionId}
                  className={isActive ? "text-accent" : "text-muted"}
                />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-hairline pt-5">
          <a
            href={SITE_CONFIG.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className={buttonClasses("primary", "md", "w-full")}
          >
            <FileDown className="h-4 w-4" aria-hidden="true" />
            Download Resume
          </a>
        </div>
      </div>
    </div>
  );
}
