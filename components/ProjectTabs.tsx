"use client";

import { useState } from "react";
import ProjectGrid from "@/components/ProjectGrid";
import { WORK, type Project } from "@/lib/data";

type Category = Project["category"];

const LABELS: Record<Category, string> = { websites: "Website", java: "Java" };

/** Every project, filtered by kind. */
export default function ProjectTabs() {
  const [active, setActive] = useState<Category>("websites");
  const projects = WORK.filter((project) => project.category === active);

  return (
    <>
      <div className="mb-8 flex gap-3">
        {(Object.keys(LABELS) as Category[]).map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={active === category}
            onClick={() => setActive(category)}
            className={`rounded-full border border-crimson px-5 py-2 text-sm font-semibold transition ${
              active === category ? "bg-crimson text-light-red" : "hover:bg-crimson hover:text-light-red"
            }`}
          >
            {LABELS[category]}
          </button>
        ))}
      </div>
      {projects.length ? (
        <ProjectGrid projects={projects} />
      ) : (
        <p className="rounded-[28px] border-2 border-dashed border-crimson/30 px-6 py-16 text-center text-base">My {LABELS[active]} projects are on the way.</p>
      )}
    </>
  );
}
