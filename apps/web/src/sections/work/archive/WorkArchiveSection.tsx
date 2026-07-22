"use client";

import { useMemo, useState } from "react";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll/RevealOnScroll";
import { PROJECTS } from "@/constants/portfolio-content";
import { SelectedWorkSection } from "@/sections/home/selected-work/SelectedWorkSection";

const CATEGORIES = [
  "All",
  "Product Engineering",
  "AI & Automation",
  "Frontend",
  "Full-Stack",
  "Commerce",
  "Platforms",
] as const;

export function WorkArchiveSection() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered = useMemo(() => {
    if (category === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(category));
  }, [category]);

  return (
    <div>
      <RevealOnScroll>
        <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <fieldset
            className="m-0 flex min-w-0 flex-wrap gap-2 border-0 p-0"
            aria-label="Filter by category"
          >
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
                className={
                  category === item
                    ? "h-9 border border-foreground bg-foreground px-3 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-background"
                    : "h-9 border border-border px-3 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground hover:text-foreground"
                }
              >
                {item}
              </button>
            ))}
          </fieldset>
        </div>
      </RevealOnScroll>

      {filtered.length === 0 ? (
        <RevealOnScroll>
          <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
            <p className="text-lg">No projects match those filters yet.</p>
            <button
              type="button"
              className="mt-4 font-mono text-xs uppercase tracking-[0.14em] underline underline-offset-4"
              onClick={() => setCategory("All")}
            >
              Clear filters to view the full archive
            </button>
          </div>
        </RevealOnScroll>
      ) : (
        <SelectedWorkSection
          projects={filtered}
          showArchiveLink={false}
          heading="Project archive"
          eyebrow="Browse"
        />
      )}
    </div>
  );
}
