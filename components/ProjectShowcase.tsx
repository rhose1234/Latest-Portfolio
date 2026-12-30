"use client";

import { useState } from "react";
import Link from "next/link";
import SiteWindow from "@/components/SiteWindow";
import ArrowCircle from "@/components/ui/ArrowCircle";
import Reveal from "@/components/ui/Reveal";
import type { Project } from "@/lib/data";

/** The home page's projects. On wide screens, big names beside one window: pointing at a name brings up its site, which scrolls by itself. Below that, one window after another. */
export default function ProjectShowcase({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);

  return (
    <>
      <Reveal className="hidden grid-cols-[1fr_1.75fr] items-center gap-14 lg:grid">
        <ul className="border-t border-crimson/20">
          {projects.map((project, i) => (
            <li key={project.slug} className="border-b border-crimson/20">
              <Link
                href={`/projects/${project.slug}`}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`group flex items-center justify-between gap-5 py-7 transition duration-300 ${i === active ? "" : "opacity-50"}`}
              >
                <span>
                  <span className="block text-[clamp(30px,3.1vw,42px)] font-extrabold leading-[.95] tracking-tighter">{project.shortTitle ?? project.title}</span>
                  <span className="mt-2 block font-light">{project.kind}</span>
                </span>
                <ArrowCircle className={i === active ? "" : "scale-50 opacity-0"} />
              </Link>
            </li>
          ))}
        </ul>

        {/* The windows sit on top of each other and fade between them */}
        <div className="grid">
          {projects.map((project, i) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              tabIndex={-1}
              aria-hidden
              className={`col-start-1 row-start-1 transition-opacity duration-500 ${i === active ? "" : "pointer-events-none opacity-0"}`}
            >
              <SiteWindow project={project} active={i === active} sizes="700px" className="rounded-[22px] border shadow-[0_30px_60px_rgba(30,1,7,.16)]" />
            </Link>
          ))}
        </div>
      </Reveal>

      <ul className="space-y-14 lg:hidden">
        {projects.map((project) => (
          <li key={project.slug}>
            <Reveal>
              <Link href={`/projects/${project.slug}`} className="group block">
                <SiteWindow project={project} sizes="100vw" className="rounded-[18px] border shadow-[0_20px_40px_rgba(30,1,7,.14)] md:rounded-[24px]" />
                <span className="mt-6 flex items-center justify-between gap-5">
                  <span>
                    <span className="block text-[clamp(28px,8vw,56px)] font-extrabold leading-[.95] tracking-tighter">{project.shortTitle ?? project.title}</span>
                    <span className="mt-2 block font-light">{project.kind}</span>
                  </span>
                  <ArrowCircle />
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </>
  );
}
