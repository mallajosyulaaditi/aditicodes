import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { ProjectPlate } from "@/components/ui/ProjectPlate";
import { PendingLink } from "@/components/ui/PendingLink";
import { Reveal, TextReveal } from "@/components/ui/Reveal";
import { DfuResearchExtras } from "@/components/sections/DfuResearchExtras";
import { Workflow } from "@/components/ui/Workflow";
import { TINTS } from "@/components/ui/PhotoSlot";

type Params = { slug: string };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Project not found" };
  return { title: p.title, description: p.summary };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];
  const ink = TINTS[project.tint].ink;

  return (
    <article>
      <header className="shell pb-14 pt-36 md:pb-20 md:pt-48">
        <Link href="/#projects" className="press group inline-flex items-center gap-2 text-sm text-muted hover:text-paper">
          <ArrowLeft size={15} strokeWidth={1.5} className="transition-transform duration-300 group-hover:-translate-x-0.5" aria-hidden />
          All projects
        </Link>
        <p className="caption mt-10" style={{ color: ink }}>
          {String(idx + 1).padStart(2, "0")} — {project.discipline}
        </p>
        <TextReveal as="h1" immediate delay={0.4} text={project.title} className="display display-l mt-4 max-w-[16ch]" />
        <p className="lede mt-8 max-w-[52ch] text-paper/80">{project.summary}</p>

        <dl className="mt-14 grid grid-cols-2 gap-x-[var(--gutter)] gap-y-6 border-t border-line pt-6 text-sm md:grid-cols-5">
          <div>
            <dt className="caption text-muted">Status</dt>
            <dd className="mt-1.5">{project.status ?? "—"}</dd>
          </div>
          <div>
            <dt className="caption text-muted">Year</dt>
            <dd className="mt-1.5">{project.year === "—" ? "To be added" : project.year}</dd>
          </div>
          <div>
            <dt className="caption text-muted">Type</dt>
            <dd className="mt-1.5">{project.category}</dd>
          </div>
          <div>
            <dt className="caption text-muted">Code</dt>
            <dd className="mt-1.5">
              <PendingLink href={project.github} label="GitHub" pendingLabel="Not public" />
            </dd>
          </div>
          <div>
            <dt className="caption text-muted">Live</dt>
            <dd className="mt-1.5">
              <PendingLink href={project.demo} label="Demo" pendingLabel="No demo yet" />
            </dd>
          </div>
        </dl>
      </header>

      <Reveal className="shell" blur={false} y={30}>
        <figure>
          <ProjectPlate project={project} index={idx} priority sizes="100vw" className="aspect-[4/3] w-full md:aspect-[21/9]" />
          <figcaption className="caption mt-3 text-muted">
            {project.images[0] ? project.images[0].alt : "Illustrative figure, not a screenshot."}
          </figcaption>
        </figure>
      </Reveal>

      <div className="shell section grid grid-cols-4 gap-x-[var(--gutter)] gap-y-8 md:grid-cols-12 md:gap-y-24">
        <h2 className="display display-m col-span-4 md:col-span-4">
          The problem
        </h2>
        <Reveal className="col-span-4 mb-12 md:col-span-7 md:col-start-6 md:mb-0">
          <p className="lede measure text-paper/85">{project.problem}</p>
        </Reveal>

        <h2 className="display display-m col-span-4 md:col-span-4">My role</h2>
        <Reveal className="col-span-4 mb-12 md:col-span-7 md:col-start-6 md:mb-0">
          {project.role ? (
            <p className="lede measure text-paper/85">{project.role}</p>
          ) : (
            // TODO: set `role` for this project in src/content/projects.ts
            <p className="text-muted">Role and contribution to be added.</p>
          )}
        </Reveal>

        <h2 className="display display-m col-span-4 md:col-span-4">The approach</h2>
        <ol className="col-span-4 mb-12 border-t border-line md:col-span-7 md:col-start-6 md:mb-0">
          {project.approach.map((a, i) => (
            <Reveal as="li" key={i} delay={i * 0.04} className="grid grid-cols-[2.5rem_minmax(0,1fr)] border-b border-line py-6">
              <span className="caption pt-1 text-muted">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-paper/85">{a}</p>
            </Reveal>
          ))}
        </ol>

        <h2 className="display display-m col-span-4 md:col-span-4">How it flows</h2>
        <Reveal className="frost col-span-4 mb-12 border border-white/70 p-6 md:col-span-12 md:-mt-16 md:mb-0 md:p-10">
          <Workflow steps={project.workflow} ink={ink} />
        </Reveal>

        <h2 className="display display-m col-span-4 md:col-span-4">Built with</h2>
        <ul className="col-span-4 mb-12 grid grid-cols-2 content-start border-t border-line sm:grid-cols-3 md:col-span-7 md:col-start-6 md:mb-0">
          {project.stack.map((s) => (
            <li key={s} className="border-b border-line py-3 text-[0.98rem] text-paper/90">
              {s}
            </li>
          ))}
        </ul>

        {project.images.length <= 1 && (
          <>
            <h2 className="display display-m col-span-4 md:col-span-4">Screenshots</h2>
            {/* TODO: add screenshots to `images` in src/content/projects.ts */}
            <p className="col-span-4 text-muted md:col-span-7 md:col-start-6">
              Screenshots and a walkthrough will be added here.
            </p>
          </>
        )}

        {project.outcomes.length > 0 && (
          <>
            <h2 className="display display-m col-span-4 mt-12 md:col-span-4 md:mt-0">
              Outcomes
            </h2>
            <ul className="col-span-4 space-y-4 md:col-span-7 md:col-start-6">
              {project.outcomes.map((o) => (
                <li key={o} className="text-paper/85">{o}</li>
              ))}
            </ul>
          </>
        )}

        {project.images.length > 1 && (
          <div className="col-span-4 mt-12 grid gap-[var(--gutter)] md:col-span-12 md:mt-0 md:grid-cols-2">
            {project.images.slice(1).map((img) => (
              <figure key={img.src}>
                <div className="relative aspect-[4/3] overflow-hidden bg-ink-2">
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="caption mt-3 text-muted">{img.alt}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

      {project.extras === "dfu-research" && <DfuResearchExtras />}

      <Link href={`/projects/${next.slug}`} data-cursor="Next" className="group block border-t border-line">
        <div className="shell flex items-end justify-between gap-6 py-16 md:py-24">
          <div>
            <span className="caption text-muted">Next project</span>
            <span className="display display-l mt-3 block transition-transform duration-500 ease-[var(--ease-out)] md:group-hover:translate-x-3">
              {next.shortTitle ?? next.title}
            </span>
          </div>
          <ArrowRight size={36} strokeWidth={1} className="shrink-0 text-paper/60 transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-accent" aria-hidden />
        </div>
      </Link>
    </article>
  );
}
