"use client";

import { useState } from "react";
import { matchesTab, PROJECTS } from "@/data/projects";
import { TABS, type Tab } from "@/data/site";
import { ProjectGridCard } from "../ui/ProjectCard";

export function WorkGrid() {
  const [active, setActive] = useState<Tab>("All");
  let shown = 0;
  return (
    <>
      {/* biome-ignore lint/a11y/useSemanticElements: a fieldset would bring form semantics to plain filter toggles */}
      <div className="tabs wk-tabs" role="group" aria-label="Filter projects" id="pg-tabs">
        {TABS.map((f) => (
          <button
            key={f}
            className="tab"
            type="button"
            aria-pressed={f === active}
            onClick={() => setActive(f)}
          >
            {f}
            <sup>{PROJECTS.filter((p) => matchesTab(p, f)).length}</sup>
          </button>
        ))}
      </div>
      <div className="wk-grid" id="pg-grid">
        {PROJECTS.map((p) => {
          const hidden = !matchesTab(p, active);
          const low = !hidden && shown++ % 2 === 1;
          return <ProjectGridCard key={p.slug} p={p} hidden={hidden} low={low} />;
        })}
      </div>
    </>
  );
}
