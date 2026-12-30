"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useInView } from "framer-motion";
import type { Project } from "@/lib/data";
import { hostname } from "@/lib/site";

type Props = { project: Project; sizes: string; className?: string; priority?: boolean; active?: boolean };

/** A project's site in a browser window. Hovering or focusing the nearest .group scrolls down the page; on touch screens it scrolls once the window is in view.
    Pass active to control it instead: it scrolls while active and in view, and goes back to the top when not. */
export default function SiteWindow({ project, sizes, className = "", priority = false, active }: Props) {
  const screen = useRef<HTMLDivElement>(null);
  const inView = useInView(screen, { amount: 0.9 });
  const touch = useIsTouch();

  return (
    <div className={`overflow-hidden border-crimson/10 bg-[#f4f2f3] ${className}`}>
      <div aria-hidden className="flex items-center gap-1.5 border-b border-crimson/10 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-crimson/20" />
        <span className="size-2.5 rounded-full bg-crimson/20" />
        <span className="size-2.5 rounded-full bg-crimson/20" />
        <span className="ml-3 truncate rounded-full bg-white px-3 py-0.5 text-xs text-crimson/70">{hostname(project.link)}</span>
      </div>
      {/* A size container, so 100cqh is the window's height and the page stops exactly at its last row */}
      <div ref={screen} data-playing={(active ?? touch) && inView} className="group/screen aspect-[16/10] overflow-hidden [container-type:size]">
        <Image
          src={project.image}
          alt={`${project.title} website`}
          width={1200}
          height={2800}
          sizes={sizes}
          priority={priority}
          className="h-auto w-full transition-transform duration-1000 ease-in-out motion-safe:group-hover:translate-y-[calc(100cqh-100%)] motion-safe:group-hover:duration-[7s] motion-safe:group-has-focus-visible:translate-y-[calc(100cqh-100%)] motion-safe:group-has-focus-visible:duration-[7s] motion-safe:group-data-[playing=true]/screen:translate-y-[calc(100cqh-100%)] motion-safe:group-data-[playing=true]/screen:duration-[9s]"
        />
      </div>
    </div>
  );
}

/** Whether the screen has no hover, as on phones and tablets. */
function useIsTouch() {
  const [touch, setTouch] = useState(false);
  useEffect(() => setTouch(window.matchMedia("(hover: none)").matches), []);
  return touch;
}
