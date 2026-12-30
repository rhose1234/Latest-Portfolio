import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import ProjectTabs from "@/components/ProjectTabs";
import { ME } from "@/lib/data";
import { OPEN_GRAPH } from "@/lib/site";
import { riseIn, wrap } from "@/lib/styles";

const DESCRIPTION = "Websites and online stores for real businesses.";

export const metadata: Metadata = {
  title: "Projects",
  description: DESCRIPTION,
  alternates: { canonical: "/projects" },
  openGraph: { ...OPEN_GRAPH, url: "/projects", title: `Projects | ${ME.name}`, description: DESCRIPTION, images: "/opengraph-image" },
  twitter: { card: "summary_large_image", title: `Projects | ${ME.name}`, description: DESCRIPTION, images: "/opengraph-image" },
};

export default function ProjectsPage() {
  return (
    <main>
      <div className={`${wrap} pb-20 pt-10 md:pt-20`}>
        <Link href="/#work" className="inline-flex items-center gap-2 text-sm font-semibold transition hover:text-vivid-pink">
          <svg aria-hidden className="size-4 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
          Back home
        </Link>
        <header className="rise-in mb-10 mt-10 md:mt-12" style={riseIn()}>
          <h1 className="text-[clamp(44px,7vw,100px)] font-extrabold leading-[.92] tracking-tighter">All projects</h1>
          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-crimson/75 md:text-[19px]">{DESCRIPTION}</p>
        </header>
        <ProjectTabs />
      </div>
      <Cta />
      <Footer />
    </main>
  );
}
