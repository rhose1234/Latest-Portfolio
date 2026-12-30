import Link from "next/link";
import ProjectShowcase from "@/components/ProjectShowcase";
import { WORK } from "@/lib/data";
import { wrap } from "@/lib/styles";

/** The first three projects, with a link to the rest beside the heading. */
export default function Work() {
  return (
    <section id="work" className="pb-12 pt-24 md:pb-16 md:pt-28">
      <div className={wrap}>
        <div className="mb-10 flex items-center justify-between gap-4 md:mb-14">
          <h2 className="text-[clamp(26px,7vw,40px)] font-extrabold leading-[.95] tracking-tighter md:text-[clamp(32px,5vw,72px)]">My Projects</h2>
          <Link
            href="/projects"
            className="shrink-0 rounded-full bg-crimson px-5 py-2.5 text-sm font-semibold text-light-red transition hover:-translate-y-0.5 hover:bg-vivid-pink hover:text-white md:px-7 md:py-3.5 md:text-base"
          >
            See all projects
          </Link>
        </div>
        <ProjectShowcase projects={WORK.slice(0, 3)} />
      </div>
    </section>
  );
}
