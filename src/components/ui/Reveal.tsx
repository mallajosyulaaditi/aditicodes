"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { Fragment, createElement, type ElementType, type ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  blur?: boolean;
  as?: "div" | "li" | "section" | "figure" | "p" | "span";
};

/** Fade/rise once on entering the viewport. Subtle by default. */
export function Reveal({ delay = 0, y = 20, blur = true, as = "div", children, ...rest }: RevealProps) {
  const reduced = useReducedMotion();
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      initial={reduced ? { opacity: 0 } : { opacity: 0, y, filter: blur ? "blur(6px)" : "blur(0px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: reduced ? 0.4 : 0.9, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

type TextRevealProps = {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  /** animate immediately on mount instead of on scroll */
  immediate?: boolean;
  id?: string;
  /** words to render in italic display */
  italicWords?: string[];
};

/** Words rise through a mask. Accessible: the full string is exposed once via aria-label. */
export function TextReveal({
  text,
  as = "p",
  className,
  delay = 0,
  stagger = 0.045,
  immediate = false,
  id,
  italicWords = [],
}: TextRevealProps) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  const anim = immediate ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } };

  const content: ReactNode = (
    <motion.span initial="hide" {...anim} aria-hidden className="block">
      {words.map((w, i) => {
        const clean = w.replace(/[.,:;!?’']/g, "");
        const italic = italicWords.includes(clean);
        return (
          <Fragment key={i}>
          <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className={`inline-block ${italic ? "italic" : ""}`}
              variants={{
                hide: reduced ? { opacity: 0 } : { y: "105%", opacity: 0 },
                show: {
                  y: "0%",
                  opacity: 1,
                  transition: { duration: reduced ? 0.4 : 1, ease: EASE, delay: delay + i * stagger },
                },
              }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </motion.span>
  );

  return createElement(as, { className, id, "aria-label": text }, content);
}
