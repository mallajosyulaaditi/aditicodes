"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { levelLabel, skillGroups, type Level } from "@/content/skills";
import { projects } from "@/content/projects";
import { Reveal } from "@/components/ui/Reveal";

const LEVELS: Level[] = ["working", "familiar", "exploring"];
const EASE = [0.16, 1, 0.3, 1] as const;

/** Which projects list a technology in their stack (matched by name, case-insensitive). */
function usedIn(skill: string) {
  const s = skill.toLowerCase();
  return projects.filter((p) => p.stack.some((t) => t.toLowerCase() === s));
}

function LevelMark({ level, className = "" }: { level: Level; className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={`h-3 w-3 shrink-0 ${className}`} aria-hidden>
      {level === "working" && <circle cx="6" cy="6" r="4.5" fill="currentColor" />}
      {level === "familiar" && <circle cx="6" cy="6" r="4" fill="none" stroke="currentColor" strokeWidth="1.3" />}
      {level === "exploring" && <circle cx="6" cy="6" r="4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeDasharray="2 2" />}
    </svg>
  );
}

/** Skill explorer: pick a category, see its technologies grouped by how well I know them. */
export function Stack() {
  const [active, setActive] = useState(skillGroups[0].id);
  const reduced = useReducedMotion();
  const group = skillGroups.find((g) => g.id === active) ?? skillGroups[0];

  return (
    <section id="skills" data-chapter aria-labelledby="stack-title" className="chapter relative flex min-h-[100svh] flex-col justify-center">
      <div className="shell w-full">
        <div className="grid grid-cols-4 items-end gap-x-[var(--gutter)] gap-y-6 md:grid-cols-12">
          <h2 id="stack-title" className="display display-l col-span-4 md:col-span-6">
            Toolkit
          </h2>
          <Reveal className="col-span-4 md:col-span-5 md:col-start-8">
            <p className="text-paper/80">
              What I’ve worked with, by where it gets used. The markers say how well I know each one, honestly, not as a score.
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper/85">
              {LEVELS.map((l) => (
                <li key={l} className="inline-flex items-center gap-2">
                  <LevelMark level={l} className="text-accent" />
                  {levelLabel[l]}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-4 gap-x-[var(--gutter)] gap-y-6 md:mt-16 md:grid-cols-12">
          {/* categories */}
          <div
            role="tablist"
            aria-label="Technology categories"
            className="col-span-4 -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-1 [scrollbar-width:none] md:mx-0 md:block md:overflow-visible md:border-t md:border-line md:px-0"
          >
            {skillGroups.map((g, i) => {
              const on = g.id === active;
              return (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  id={`tab-${g.id}`}
                  aria-selected={on}
                  aria-controls="skill-panel"
                  onClick={() => setActive(g.id)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(g.id)}
                  className={`group relative flex shrink-0 items-baseline gap-4 whitespace-nowrap rounded-full border px-4 py-2 text-left text-sm transition-colors duration-300 md:w-full md:rounded-none md:border-0 md:border-b md:border-line md:px-0 md:py-4 md:text-base ${
                    on ? "border-paper bg-paper text-white md:bg-transparent md:text-paper" : "border-line-strong bg-white/40 text-paper/70 md:bg-transparent"
                  }`}
                >
                  <span className={`caption hidden w-6 md:inline ${on ? "text-accent" : "text-muted"}`}>{String(i + 1).padStart(2, "0")}</span>
                  <span
                    className={`md:font-display md:tracking-[-0.02em] md:text-[1.55rem] md:leading-tight md:transition-[color,transform] md:duration-500 md:ease-[var(--ease-out)] ${
                      on ? "md:translate-x-1.5" : "md:text-paper/45 md:group-hover:text-paper/75"
                    }`}
                  >
                    {g.name}
                  </span>
                  {on && (
                    <motion.span layoutId="skill-bar" className="absolute bottom-[-1px] left-0 hidden h-px w-full bg-paper md:block" aria-hidden />
                  )}
                </button>
              );
            })}
          </div>

          {/* panel */}
          <div
            id="skill-panel"
            role="tabpanel"
            aria-labelledby={`tab-${group.id}`}
            className="frost col-span-4 min-h-[22rem] border border-white/70 p-6 md:col-span-7 md:col-start-6 md:p-10"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={group.id}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <p className="display text-[1.45rem] leading-snug md:text-[1.8rem]">{group.blurb}</p>
                <div className="mt-8 grid gap-8 sm:grid-cols-3">
                  {LEVELS.map((level, li) => {
                    const items = group.skills.filter((s) => s.level === level);
                    return (
                      <div key={level}>
                        <h3 className="caption flex items-center gap-2 border-b border-line pb-3 text-paper/70">
                          <LevelMark level={level} className="text-accent" />
                          {levelLabel[level]}
                        </h3>
                        {items.length === 0 ? (
                          <p className="mt-4 text-sm text-muted">Nothing here yet</p>
                        ) : (
                          <ul className="mt-4 space-y-3.5">
                            {items.map((s, i) => {
                              const ps = level === "working" ? usedIn(s.name) : [];
                              return (
                                <motion.li
                                  key={s.name}
                                  initial={reduced ? false : { opacity: 0, y: 8 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.45, ease: EASE, delay: 0.05 + li * 0.06 + i * 0.03 }}
                                >
                                  <span className="block text-[1.08rem] font-medium leading-snug text-paper">{s.name}</span>
                                  {ps.length > 0 && (
                                    <span className="caption mt-0.5 block text-[0.62rem] text-muted">
                                      {ps.map((p, pi) => (
                                        <span key={p.slug}>
                                          {pi > 0 && " · "}
                                          <Link href={`/projects/${p.slug}`} className="link-underline hover:text-paper">
                                            {p.shortTitle ?? p.title}
                                          </Link>
                                        </span>
                                      ))}
                                    </span>
                                  )}
                                </motion.li>
                              );
                            })}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
