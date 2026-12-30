import Link from "next/link";
import SiteWindow from "@/components/SiteWindow";
import ArrowCircle from "@/components/ui/ArrowCircle";
import Reveal from "@/components/ui/Reveal";
import type { Project } from "@/lib/data";

/** Projects on white cards, the first one wide and the rest in pairs, with the last one wide too if it would be left alone. The sites themselves bring the colour. */
export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const isWide = (i: number) => i === 0 || (i === projects.length - 1 && projects.length % 2 === 0);

  return (
    <ul className="grid gap-5 md:grid-cols-2 md:gap-6">
      {projects.map((project, i) => (
        <li key={project.slug} className={isWide(i) ? "md:col-span-2" : ""}>
          <Reveal delay={isWide(i) ? 0 : ((i - 1) % 2) * 0.1} className="h-full">
            <ProjectCard project={project} wide={isWide(i)} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

/** The whole card opens the case study, which links to the live site. The wide card puts its text beside the window. */
function ProjectCard({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-crimson/10 bg-white shadow-[0_18px_40px_rgba(30,1,7,.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_rgba(30,1,7,.14)] ${
        wide ? "lg:grid lg:grid-cols-[1fr_1.7fr]" : ""
      }`}
    >
      <div className={`flex flex-1 flex-col p-6 md:p-8 ${wide ? "lg:p-10" : ""}`}>
        <div className="flex items-start justify-between gap-5">
          <p className="text-sm font-semibold text-vivid-pink">{project.kind}</p>
          <ArrowCircle />
        </div>
        <h3 className={`mt-3 font-extrabold leading-none tracking-tighter ${wide ? "text-[clamp(28px,3.6vw,46px)]" : "text-[clamp(26px,2.8vw,36px)]"}`}>
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:z-10 after:rounded-[28px]">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-crimson/75 md:text-base">{project.description}</p>
      </div>

      <div className={`pl-6 md:pl-8 ${wide ? "lg:pl-0 lg:pt-10" : ""}`}>
        <SiteWindow
          project={project}
          sizes={wide ? "(min-width: 1200px) 720px, 100vw" : "(min-width: 1200px) 560px, (min-width: 768px) 50vw, 100vw"}
          className="rounded-tl-2xl border-l border-t shadow-[0_-6px_30px_rgba(30,1,7,.08)]"
        />
      </div>
    </article>
  );
}
