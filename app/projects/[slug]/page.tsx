import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import SiteWindow from "@/components/SiteWindow";
import Reveal from "@/components/ui/Reveal";
import { ME, REVIEWS, WORK } from "@/lib/data";
import { OPEN_GRAPH, hostname } from "@/lib/site";
import { btn, riseIn, wrap } from "@/lib/styles";

type Props = { params: { slug: string } };

const H2 = "text-[clamp(28px,4vw,48px)] font-extrabold leading-[.95] tracking-tighter";

export function generateStaticParams() {
  return WORK.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = WORK.find((p) => p.slug === params.slug);
  if (!project) return { title: "Projects" };
  const title = `${project.title} case study`;
  const { description } = project;
  return {
    title,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { ...OPEN_GRAPH, url: `/projects/${project.slug}`, title: `${title} | ${ME.name}`, description, images: "/opengraph-image" },
    twitter: { card: "summary_large_image", title: `${title} | ${ME.name}`, description, images: "/opengraph-image" },
  };
}

/** A project's case study: the site itself, its goal, what it does, then the client's review when there is one. */
export default function CaseStudyPage({ params }: Props) {
  const index = WORK.findIndex((p) => p.slug === params.slug);
  if (index < 0) notFound();
  const project = WORK[index];
  const { study } = project;
  const next = WORK[(index + 1) % WORK.length];
  const review = REVIEWS.find((r) => r.name === study.review);

  const facts = [
    { label: "Type", value: project.kind },
    { label: "Location", value: study.location },
    ...(study.builtWith ? [{ label: "Built with", value: study.builtWith.join(", ") }] : []),
  ];

  return (
    <main>
      <article className={`${wrap} pb-20 pt-10 md:pb-28 md:pt-20`}>
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-semibold transition hover:text-vivid-pink">
          <svg aria-hidden className="size-4 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
          All projects
        </Link>

        <header className="rise-in mt-10 grid gap-10 md:mt-12 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-16" style={riseIn()}>
          <div>
            <h1 className="text-[clamp(40px,6.4vw,88px)] font-extrabold leading-[.92] tracking-tighter">{project.title}</h1>
            <p className="mt-6 max-w-[48ch] text-base leading-relaxed text-crimson/75 md:text-[19px]">{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer" className={`${btn} mt-8`}>
              Visit {hostname(project.link)}
            </a>
          </div>
          <dl className="divide-y divide-crimson/15 border-y border-crimson/15">
            {facts.map((fact) => (
              <div key={fact.label} className="flex justify-between gap-6 py-3.5">
                <dt className="font-semibold">{fact.label}</dt>
                <dd className="text-right text-crimson/75">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="group rise-in mt-12 md:mt-16" style={riseIn(0.15)}>
          <SiteWindow project={project} priority sizes="(min-width: 1200px) 1144px, 100vw" className="rounded-[20px] border shadow-[0_30px_60px_rgba(30,1,7,.14)] md:rounded-[28px]" />
        </div>

        <Reveal className="mt-16 md:mt-24">
          <h2 className="font-semibold text-vivid-pink">The goal</h2>
          <p className="mt-3 max-w-[26ch] text-[clamp(26px,4vw,48px)] font-bold leading-[1.08] tracking-tight">{study.goal}</p>
        </Reveal>

        <div className="mt-16 grid items-center gap-14 rounded-[28px] border border-crimson/10 bg-white p-7 md:mt-24 md:grid-cols-[1fr_auto] md:p-12 lg:gap-20 lg:p-16">
          <div>
            <h2 className={H2}>What the site does</h2>
            <ul className="mt-6 divide-y divide-crimson/10">
              {study.features.map((feature) => (
                <li key={feature} className="py-4 text-lg font-medium tracking-tight md:py-5 md:text-2xl">{feature}</li>
              ))}
            </ul>
          </div>
          {/* The site on a phone, in the same crimson bezel as the UGC videos */}
          <div className="mx-auto w-[240px] overflow-hidden rounded-[38px] border-[7px] border-crimson bg-crimson shadow-[0_24px_50px_rgba(30,1,7,.22)] lg:w-[290px]">
            <Image src={project.phone} alt={`${project.title} website on a phone`} width={780} height={1688} sizes="290px" className="h-auto w-full rounded-[31px]" />
          </div>
        </div>

        {study.result && (
          <Reveal className="mt-20 md:mt-28">
            <h2 className={H2}>The result</h2>
            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-crimson/80 md:text-lg">{study.result}</p>
          </Reveal>
        )}

        {review && (
          <Reveal className="mx-auto mt-20 max-w-[820px] text-center md:mt-28">
            <blockquote className="text-[clamp(20px,2.6vw,30px)] leading-snug tracking-tight">&ldquo;{review.quote}&rdquo;</blockquote>
            <p className="mt-6 font-semibold">{review.name}</p>
            {review.source && <p className="text-sm text-crimson/70">{review.source} review</p>}
          </Reveal>
        )}

        <Link href={`/projects/${next.slug}`} className="group mt-20 flex items-center justify-between gap-6 border-t border-crimson/15 pt-8 md:mt-28">
          <span>
            <span className="text-sm font-semibold text-crimson/70">Next project</span>
            <span className="mt-1 block text-[clamp(26px,4vw,48px)] font-extrabold leading-none tracking-tighter transition group-hover:text-vivid-pink">{next.title}</span>
          </span>
          <svg aria-hidden className="size-8 shrink-0 transition-transform group-hover:translate-x-1 md:size-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </article>
      <Cta />
      <Footer />
    </main>
  );
}
