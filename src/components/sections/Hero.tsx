"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { site } from "@/content/site";

const EASE = [0.16, 1, 0.3, 1] as const;

function Letters({ word, delay, className = "" }: { word: string; delay: number; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <span className={`-mb-[0.14em] block overflow-hidden pb-[0.2em] ${className}`} aria-hidden>
      {word.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block will-change-transform"
          initial={reduced ? { opacity: 0 } : { y: "108%" }}
          animate={reduced ? { opacity: 1 } : { y: "0%" }}
          transition={{ duration: reduced ? 0.5 : 1.15, ease: EASE, delay: delay + i * 0.035 }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

function FadeUp({ children, delay, className = "" }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** The opening screen. The 3D network (HeroCanvas) floats in the upper half, framing the name. */
export function Hero() {
  return (
    <section id="home" data-chapter aria-label="Introduction" className="relative h-[100svh] min-h-[620px]">
      {/* depth of field: anything behind the name is softly out of focus, so lines never cut the letters */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-[14%] h-[46%] md:bottom-[12%]"
        style={{
          WebkitBackdropFilter: "blur(7px)",
          backdropFilter: "blur(7px)",
          WebkitMaskImage: "radial-gradient(60% 55% at 50% 55%, #000 35%, transparent 100%)",
          maskImage: "radial-gradient(60% 55% at 50% 55%, #000 35%, transparent 100%)",
        }}
      />

      <div className="shell pointer-events-none relative flex h-full flex-col justify-end pb-7 md:pb-9">
        <h1 className="display display-xl text-center text-paper" aria-label={site.name}>
          <Letters word={site.firstName} delay={0.45} />
          <Letters word={site.lastName} delay={0.6} className="italic" />
        </h1>

        <div className="mt-8 grid grid-cols-2 items-end gap-x-6 gap-y-7 border-t border-line pt-6 md:mt-10 md:grid-cols-3">
          <FadeUp delay={1.3} className="col-span-2 md:col-span-1">
            <p className="caption mb-3 text-paper/60">
              Computer Science <span aria-hidden>·</span> AI <span aria-hidden>·</span> Research
            </p>
            <p className="max-w-[36ch] text-[1.08rem] leading-[1.5] text-paper md:text-[1.15rem]">{site.positioning}</p>
          </FadeUp>

          {/* scroll invitation, centred under the name */}
          <FadeUp delay={1.6} className="hidden justify-center md:flex">
            <span className="flex flex-col items-center gap-3 text-muted" aria-hidden>
              <span className="relative block h-12 w-px overflow-hidden bg-line">
                <span className="scroll-cue absolute inset-0 bg-paper" />
              </span>
              <span className="caption">Scroll</span>
            </span>
          </FadeUp>

          <FadeUp delay={1.45} className="pointer-events-auto col-span-2 flex items-center justify-between gap-6 md:col-span-1 md:justify-end">
            <span className="caption text-muted md:hidden" aria-hidden>
              Scroll ↓
            </span>
            <Link href="/#about" data-cursor="Explore" className="press group inline-flex items-center gap-3 text-[0.98rem] text-paper">
              <span className="link-underline">Get to know me</span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-white/40 transition-colors duration-300 group-hover:border-paper group-hover:bg-paper group-hover:text-white">
                <ArrowDown size={16} strokeWidth={1.5} aria-hidden className="transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-y-0.5" />
              </span>
            </Link>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
