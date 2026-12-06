import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { ProjectPlate } from "./ProjectPlate";
import { TINTS } from "./PhotoSlot";

/**
 * One project row on the home page. Every project gets the same amount of space, but each row
 * has its own composition so the section reads like an editorial spread, not a card grid.
 * Layouts cycle: A (figure left), B (figure right, wide), C (portrait figure, inset).
 */
const LAYOUTS = [
  { plate: "md:col-span-7 aspect-[5/4]", text: "md:col-span-4 md:col-start-9 md:self-end" },
  { plate: "md:col-span-7 md:col-start-6 aspect-[16/11]", text: "md:col-span-4 md:col-start-1 md:row-start-1 md:self-center" },
  { plate: "md:col-span-5 md:col-start-2 aspect-[4/5] md:aspect-[5/6]", text: "md:col-span-5 md:col-start-8 md:self-center" },
];

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const l = LAYOUTS[index % LAYOUTS.length];
  const ink = TINTS[project.tint].ink;
  return (
    <Link
      href={`/projects/${project.slug}`}
      data-cursor="View"
      className="group grid grid-cols-1 items-start gap-x-[var(--gutter)] gap-y-6 md:grid-cols-12"
    >
      <div className={`relative overflow-hidden ${l.plate}`}>
        <div className="absolute inset-0 transition-transform duration-[900ms] ease-[var(--ease-out)] group-hover:scale-[1.025]">
          <ProjectPlate project={project} index={index} className="h-full w-full" />
        </div>
      </div>

      <div className={l.text}>
        <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
          <span className="caption" style={{ color: ink }}>
            {String(index + 1).padStart(2, "0")} — {project.discipline}
          </span>
          <span className="caption text-muted">{project.year === "—" ? project.status : project.year}</span>
        </div>
        <h3 className="display mt-6 text-[2.1rem] leading-[1.02] md:text-[clamp(2.2rem,3.1vw,3.2rem)]">
          {project.shortTitle ?? project.title}
        </h3>
        <p className="mt-4 max-w-[46ch] text-[1rem] leading-[1.6] text-paper/80">{project.summary}</p>
        <p className="caption mt-5 text-paper/60">{project.stack.slice(0, 4).join("  /  ")}</p>
        <span className="mt-7 inline-flex items-center gap-2 text-[0.95rem] text-paper">
          <span className="link-underline">Read the case study</span>
          <ArrowUpRight
            size={16}
            strokeWidth={1.5}
            className="transition-transform duration-300 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
        </span>
      </div>
    </Link>
  );
}
