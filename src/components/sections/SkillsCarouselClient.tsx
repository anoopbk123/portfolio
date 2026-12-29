"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import type { SkillGroup } from "@/types/portfolio";
import { SkillCard } from "@/components/ui/SkillCard";

interface SkillEntry {
  name: string;
  domain: string;
}

interface SkillsCarouselClientProps {
  groups: SkillGroup[];
}

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function ensureLoopItems(items: SkillEntry[], minCount = 14): SkillEntry[] {
  if (items.length === 0) return [];
  const result: SkillEntry[] = [];
  while (result.length < minCount) {
    result.push(...items);
  }
  return result;
}

interface SkillCarouselTrackProps {
  items: SkillEntry[];
  direction: "forward" | "backward";
  reducedMotion: boolean;
  label: string;
}

function SkillCarouselTrack({
  items,
  direction,
  reducedMotion,
  label,
}: SkillCarouselTrackProps) {
  const slides = ensureLoopItems(items);
  const shouldAutoPlay = !reducedMotion;

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      dragFree: true,
      align: "start",
      containScroll: false,
    },
    [
      AutoScroll({
        speed: 0.85,
        direction,
        startDelay: 0,
        playOnInit: shouldAutoPlay,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        stopOnFocusIn: true,
      }),
    ],
  );

  useEffect(() => {
    const autoScroll = emblaApi?.plugins()?.autoScroll;
    if (!autoScroll) return;

    if (shouldAutoPlay) {
      autoScroll.play(0);
    } else {
      autoScroll.stop();
    }
  }, [emblaApi, shouldAutoPlay]);

  return (
    <div
      className="relative overflow-hidden py-2"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-canvas to-transparent sm:w-16"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-canvas to-transparent sm:w-16"
        aria-hidden="true"
      />

      <div
        ref={emblaRef}
        className="overflow-hidden cursor-grab active:cursor-grabbing"
      >
        <div className="flex touch-pan-y">
          {slides.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="mr-4 shrink-0"
            >
              <SkillCard name={item.name} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SkillsCarouselClient({ groups }: SkillsCarouselClientProps) {
  const [selectedDomain, setSelectedDomain] = useState<string>("All");
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const domains = ["All", ...groups.map((g) => g.domain)];

  const allEntries: SkillEntry[] = groups.flatMap((group) =>
    group.items.map((name) => ({ name, domain: group.domain })),
  );

  const activeGroup = groups.find((g) => g.domain === selectedDomain);

  const midpoint = Math.ceil(allEntries.length / 2);
  const firstTrack = allEntries.slice(0, midpoint);
  const secondTrack = allEntries.slice(midpoint);

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Filter skills by engineering domain"
        className="flex flex-wrap gap-2"
      >
        {domains.map((domain) => {
          const isSelected = selectedDomain === domain;
          return (
            <button
              key={domain}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedDomain(domain)}
              className={`min-h-[44px] rounded-lg px-4 font-mono text-xs font-medium transition-colors cursor-pointer ${
                isSelected
                  ? "bg-accent text-accent-contrast"
                  : "border border-hairline bg-surface text-secondary hover:border-hairline-strong hover:text-primary"
              }`}
            >
              {domain}
            </button>
          );
        })}
      </div>

      {activeGroup ? (
        <p className="max-w-prose text-sm text-secondary">
          {activeGroup.description}
        </p>
      ) : null}

      {selectedDomain === "All" ? (
        <div className="space-y-4">
          <SkillCarouselTrack
            key="all-track-1"
            items={firstTrack}
            direction="forward"
            reducedMotion={reducedMotion}
            label="Frontend and Backend skills"
          />
          <SkillCarouselTrack
            key="all-track-2"
            items={secondTrack}
            direction="backward"
            reducedMotion={reducedMotion}
            label="Databases and DevOps skills"
          />
        </div>
      ) : (
        <SkillCarouselTrack
          key={selectedDomain}
          items={(activeGroup?.items ?? []).map((name) => ({
            name,
            domain: selectedDomain,
          }))}
          direction="forward"
          reducedMotion={reducedMotion}
          label={`${selectedDomain} skills`}
        />
      )}
    </div>
  );
}
