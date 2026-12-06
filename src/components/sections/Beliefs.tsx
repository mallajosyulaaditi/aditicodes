"use client";

import { useRef, useState } from "react";
import {
  motion,
  motionValue,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useInView,
  useTransform,
  type MotionValue,
} from "motion/react";

/**
 * "A few things I believe in." One continuous, scroll-driven piece: a tall section with a sticky
 * stage. Scroll progress choreographs five scenes, each with its own composition:
 *   title → "meaningful" (giant type through a glass lens) → "curiosity" (floating words at depth,
 *   glass orbs) → "coexist" (two typefaces sliding into one another) → "never stop" (endless rings).
 * The glass is real CSS backdrop blur, so the type behind it genuinely refracts.
 * Reduced motion: the same scenes, stacked and still.
 * To change the wording, edit BELIEFS (screen readers) and the matching scene below.
 */

const BELIEFS = [
  "Technology should solve meaningful problems.",
  "Good engineering requires curiosity.",
  "Functionality and aesthetics should coexist.",
  "Learning should never stop.",
];

const INK = "#1f1b29";

type MV = MotionValue<number>;
type SceneProps = { t: MV; mx: MV; my: MV };

/* ─────────────── shared pieces ─────────────── */

/** A translucent glass body. Blurs and brightens whatever is behind it. */
function Glass({ className = "", style, round = true }: { className?: string; style?: React.ComponentProps<typeof motion.div>["style"]; round?: boolean }) {
  return (
    <motion.div
      aria-hidden
      className={`glass pointer-events-none absolute ${round ? "rounded-full" : "rounded-[999px]"} ${className}`}
      style={style}
    />
  );
}

/** Scene wrapper: fades and focuses in, holds, then softens out over its slice of the scroll. */
function Scene({ p, range, children, last = false }: { p: MV; range: [number, number]; children: React.ReactNode; last?: boolean }) {
  const [a, b] = range;
  const f = 0.04;
  const first = a === 0; // the opening scene is already in place when the section arrives
  const stops = last ? [a, a + f] : first ? [b - f, b] : [a, a + f, b - f, b];
  const opacity = useTransform(p, stops, last ? [0, 1] : first ? [1, 0] : [0, 1, 1, 0]);
  const blur = useTransform(p, stops, last ? [10, 0] : first ? [0, 10] : [10, 0, 0, 10]);
  const filter = useMotionTemplate`blur(${blur}px)`;
  const visibility = useTransform(opacity, (o) => (o < 0.01 ? "hidden" : "visible"));
  return (
    <motion.div className="absolute inset-0" style={{ opacity, filter, visibility }}>
      {children}
    </motion.div>
  );
}

/* ─────────────── 0 · title ─────────────── */

function Title({ t }: { t: MV }) {
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, amount: 0.3 });
  const scale = useTransform(t, [0, 1], [1, 1.18]);
  const y = useTransform(t, [0, 1], ["0%", "-8%"]);
  const lines = [
    { text: "A few things", italic: false },
    { text: "I believe in.", italic: true },
  ];
  let k = 0;
  return (
    <motion.div ref={box} className="absolute inset-0 flex flex-col items-center justify-center px-[4vw] text-center" style={{ scale, y }}>
      {lines.map((l) => (
        <span key={l.text} className={`display block overflow-hidden pb-[0.12em] text-[clamp(3.4rem,12vw,13rem)] leading-[0.95] ${l.italic ? "italic" : ""}`}>
          {l.text.split("").map((ch) => {
            const i = k++;
            return (
              <motion.span
                key={i}
                className="inline-block whitespace-pre"
                initial={reduced ? false : { y: "105%", rotate: 6, opacity: 0 }}
                animate={seen || reduced ? { y: "0%", rotate: 0, opacity: 1 } : undefined}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.1 + i * 0.03 }}
              >
                {ch}
              </motion.span>
            );
          })}
        </span>
      ))}
      <motion.span
        className="caption mt-10 text-paper/55"
        initial={reduced ? false : { opacity: 0 }}
        animate={seen || reduced ? { opacity: 1 } : undefined}
        transition={{ delay: 1, duration: 0.8 }}
      >
        Four of them · keep scrolling
      </motion.span>
    </motion.div>
  );
}

/* ─────────────── 1 · meaningful ─────────────── */

function Meaningful({ t, mx, my }: SceneProps) {
  // the giant word travels through the frame, wider than the viewport
  const x = useTransform(t, [0, 1], ["18vw", "-118vw"]);
  const leadY = useTransform(t, [0, 0.35], [60, 0]);
  const tailY = useTransform(t, [0.15, 0.6], ["70%", "0%"]);
  const lensX = useTransform(mx, [-1, 1], [-24, 24]);
  const lensY = useTransform(my, [-1, 1], [-14, 14]);
  return (
    <div className="absolute inset-0">
      <motion.p style={{ y: leadY }} className="display absolute left-[6vw] top-[17%] text-[clamp(1.9rem,5.2vw,5.6rem)] italic leading-none">
        Technology should solve
      </motion.p>

      <motion.p
        style={{ x }}
        className="display absolute left-0 top-[27%] whitespace-nowrap text-[clamp(9rem,31vw,34rem)] leading-[0.9] tracking-[-0.045em]"
      >
        meaningful
      </motion.p>

      {/* the lens: everything that passes behind it comes into soft focus */}
      <Glass round={false} className="left-1/2 top-[46%] h-[22vw] max-h-[260px] min-h-[120px] w-[46vw] max-w-[620px] min-w-[240px] -translate-x-1/2 -translate-y-1/2" style={{ x: lensX, y: lensY }} />

      <motion.p
        style={{ y: tailY }}
        className="display outline-type absolute bottom-[11%] right-[5vw] text-[clamp(3.6rem,13vw,14rem)] italic leading-none"
      >
        problems.
      </motion.p>
    </div>
  );
}

/* ─────────────── 2 · curiosity ─────────────── */

const QUESTIONS = [
  { w: "why?", x: "11%", y: "20%", d: 1, s: "clamp(1.6rem,3.6vw,3.6rem)" },
  { w: "what if…", x: "66%", y: "14%", d: 0.35, s: "clamp(1.2rem,2.4vw,2.4rem)" },
  { w: "how does it work?", x: "58%", y: "80%", d: 0.75, s: "clamp(1.1rem,2.2vw,2.2rem)" },
  { w: "once more", x: "6%", y: "76%", d: 0.3, s: "clamp(1rem,1.8vw,1.8rem)" },
  { w: "why not?", x: "79%", y: "66%", d: 0.9, s: "clamp(1.3rem,2.8vw,2.8rem)" },
  { w: "and then?", x: "30%", y: "8%", d: 0.5, s: "clamp(1rem,1.7vw,1.7rem)" },
];

function FloatWord({ q, t, mx, my }: { q: (typeof QUESTIONS)[number] } & SceneProps) {
  const drift = useTransform(t, [0, 1], [140 * q.d, -140 * q.d]);
  const px = useTransform(mx, [-1, 1], [-40 * q.d, 40 * q.d]);
  const py = useTransform(my, [-1, 1], [-26 * q.d, 26 * q.d]);
  const y = useTransform(() => drift.get() + py.get());
  const far = q.d < 0.5;
  return (
    <motion.span
      className="display absolute whitespace-nowrap italic"
      style={{
        left: q.x,
        top: q.y,
        x: px,
        y,
        fontSize: q.s,
        opacity: 0.35 + q.d * 0.6,
        filter: far ? "blur(1.5px)" : undefined,
        zIndex: far ? 0 : 3,
      }}
    >
      {q.w}
    </motion.span>
  );
}

function Curiosity({ t, mx, my }: SceneProps) {
  // kinetic tracking: the word gathers itself as you arrive
  const spacing = useTransform(t, [0, 0.45], [0.35, -0.03]);
  const letterSpacing = useMotionTemplate`${spacing}em`;
  const scale = useTransform(t, [0, 0.45, 1], [0.92, 1, 1.04]);
  const orbA = useTransform(t, [0, 1], [80, -120]);
  const orbB = useTransform(t, [0, 1], [-40, 90]);
  const ox = useTransform(mx, [-1, 1], [-30, 30]);
  const ox2 = useTransform(mx, [-1, 1], [18, -18]);
  return (
    <div className="absolute inset-0">
      {/* unexpected placement: the setup runs up the left edge */}
      <p className="display absolute bottom-[14%] left-[4.5vw] origin-bottom-left -rotate-90 whitespace-nowrap text-[clamp(1.2rem,2.6vw,2.6rem)] text-paper/80">
        Good engineering requires
      </p>

      {QUESTIONS.map((q) => (
        <FloatWord key={q.w} q={q} t={t} mx={mx} my={my} />
      ))}

      <motion.p
        style={{ letterSpacing, scale }}
        className="display absolute inset-x-0 top-1/2 z-[2] -translate-y-1/2 text-center text-[clamp(5rem,20vw,22rem)] italic leading-none"
      >
        curiosity
      </motion.p>

      {/* glass orbs float at different depths; one sits right over the word */}
      <Glass className="float-a left-[52%] top-[34%] z-[4] h-[18vw] max-h-[260px] min-h-[110px] w-[18vw] max-w-[260px] min-w-[110px]" style={{ y: orbA, x: ox }} />
      <Glass className="float-b left-[14%] top-[52%] z-[1] h-[9vw] min-h-[60px] w-[9vw] min-w-[60px] opacity-80" style={{ y: orbB, x: ox2 }} />
      <Glass className="float-c right-[12%] top-[22%] z-[4] h-[6vw] min-h-[40px] w-[6vw] min-w-[40px]" style={{ x: ox }} />
    </div>
  );
}

/* ─────────────── 3 · coexist ─────────────── */

function Coexist({ t }: SceneProps) {
  const [swapped, setSwapped] = useState(false);
  const fx = useTransform(t, [0, 0.5], ["-38vw", "-3vw"]);
  const ax = useTransform(t, [0, 0.5], ["38vw", "3vw"]);
  const andScale = useTransform(t, [0.35, 0.55], [0.6, 1]);
  const andOpacity = useTransform(t, [0.35, 0.55], [0, 1]);
  const tailY = useTransform(t, [0.3, 0.7], [40, 0]);
  const sans = "font-sans font-extrabold uppercase tracking-[-0.05em]";
  const serif = "font-display italic tracking-[-0.03em] normal-case font-normal";
  return (
    <div className="absolute inset-0">
      {/* two typefaces, two colours; where they overlap, they mix into something new */}
      <motion.p
        style={{ x: fx, color: "#5d86d4" }}
        onPointerEnter={(e) => e.pointerType === "mouse" && setSwapped(true)}
        onPointerLeave={() => setSwapped(false)}
        className={`absolute left-1/2 top-[25%] -translate-x-1/2 whitespace-nowrap text-[10.5vw] md:text-[clamp(3.6rem,13.5vw,15rem)] leading-[0.9] mix-blend-multiply transition-[font-family,letter-spacing] duration-700 ${swapped ? serif : sans}`}
      >
        Functionality
      </motion.p>
      <motion.p
        style={{ x: ax, color: "#e27ba8" }}
        onPointerEnter={(e) => e.pointerType === "mouse" && setSwapped(true)}
        onPointerLeave={() => setSwapped(false)}
        className={`absolute left-1/2 top-[33%] -translate-x-1/2 whitespace-nowrap text-[15vw] md:top-[41%] md:text-[clamp(4.4rem,17vw,19rem)] leading-[0.9] mix-blend-multiply transition-[letter-spacing] duration-700 ${swapped ? sans : serif}`}
      >
        aesthetics
      </motion.p>
      <motion.span
        style={{ scale: andScale, opacity: andOpacity }}
        className="display absolute left-1/2 top-[30.5%] z-10 md:top-[38%] -translate-x-1/2 text-[clamp(1.6rem,3.4vw,3.4rem)] italic"
      >
        &amp;
      </motion.span>
      <motion.p style={{ y: tailY }} className="absolute bottom-[13%] left-[6vw] max-w-[22ch]">
        <span className="display block text-[clamp(1.8rem,4.2vw,4.4rem)] leading-none">should coexist.</span>
        <span className="caption mt-4 hidden text-paper/55 md:block">Hover a word to let them trade places</span>
      </motion.p>
    </div>
  );
}

/* ─────────────── 4 · never stop ─────────────── */

function Ring({ r, text, size, rotate, reverse = false, className = "" }: { r: number; text: string; size: number; rotate: MV; reverse?: boolean; className?: string }) {
  const id = `ring-${r}`;
  return (
    <motion.svg
      aria-hidden
      viewBox="-500 -500 1000 1000"
      className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${className}`}
      style={{ rotate, width: `${size}vmax`, height: `${size}vmax` }}
    >
      <g className={reverse ? "spin-rev" : "spin"} style={{ transformOrigin: "0 0" }}>
        <defs>
          <path id={id} d={`M ${-r} 0 a ${r} ${r} 0 1 1 ${2 * r} 0 a ${r} ${r} 0 1 1 ${-2 * r} 0`} />
        </defs>
        <text fill={INK} style={{ fontFamily: "var(--font-display)", fontSize: r * 0.12, letterSpacing: "0.02em" }}>
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </g>
    </motion.svg>
  );
}

function NeverStop({ t, mx, my }: SceneProps) {
  const r1 = useTransform(t, [0, 1], [0, 120]);
  const r2 = useTransform(t, [0, 1], [0, -160]);
  const ringScale = useTransform(t, [0, 1], [0.85, 1.15]);
  const orbScale = useTransform(t, [0, 0.4, 1], [0.6, 1, 1.12]);
  const tx = useTransform(mx, [-1, 1], [-14, 14]);
  const ty = useTransform(my, [-1, 1], [-10, 10]);
  const glow = useTransform(t, [0.4, 1], [0, 0.7]);
  const outer = "learning should never stop · ".repeat(4);
  const inner = "never stop · ".repeat(11);
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* atmospheric bloom that builds as the piece resolves */}
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[90vmax] w-[90vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ opacity: glow, background: "radial-gradient(closest-side, rgb(255 255 255 / 0.9), rgb(255 255 255 / 0.35) 45%, transparent 70%)" }}
      />
      <motion.div className="absolute inset-0" style={{ scale: ringScale }}>
        <Ring r={440} size={150} text={outer} rotate={r1} className="opacity-40" />
        <Ring r={420} size={86} text={inner} rotate={r2} reverse className="opacity-70" />
      </motion.div>

      <motion.div
        className="absolute left-1/2 top-1/2 flex h-[min(62vmin,560px)] w-[min(62vmin,560px)] -translate-x-1/2 -translate-y-1/2 items-center justify-center"
        style={{ scale: orbScale, x: tx, y: ty }}
      >
        <Glass className="inset-0 h-full w-full" />
        <p className="display relative text-center text-[clamp(2.2rem,5.6vw,5.6rem)] leading-[0.95]">
          Learning
          <br />
          <span className="italic">should never</span>
          <br />
          stop.
        </p>
      </motion.div>
    </div>
  );
}

/* ─────────────── the piece ─────────────── */

const RANGES: [number, number][] = [
  [0, 0.15],
  [0.13, 0.36],
  [0.34, 0.58],
  [0.56, 0.8],
  [0.78, 1],
];

export function Beliefs() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  // pointer, normalised to -1…1, softened
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const mx = useSpring(rx, { stiffness: 60, damping: 20 });
  const my = useSpring(ry, { stiffness: 60, damping: 20 });
  const lx = useMotionValue(50);
  const ly = useMotionValue(40);
  const light = useMotionTemplate`radial-gradient(45vmax circle at ${lx}% ${ly}%, rgb(255 255 255 / 0.45), transparent 65%)`;
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const nx = e.clientX / window.innerWidth;
    const ny = e.clientY / window.innerHeight;
    rx.set(nx * 2 - 1);
    ry.set(ny * 2 - 1);
    lx.set(nx * 100);
    ly.set(ny * 100);
  };

  const local = (i: number) => RANGES[i];
  const t0 = useTransform(p, local(0), [0, 1]);
  const t1 = useTransform(p, local(1), [0, 1]);
  const t2 = useTransform(p, local(2), [0, 1]);
  const t3 = useTransform(p, local(3), [0, 1]);
  const t4 = useTransform(p, local(4), [0, 1]);
  const counter = useTransform(p, (v) => {
    const n = v < 0.15 ? 0 : v < 0.36 ? 1 : v < 0.58 ? 2 : v < 0.8 ? 3 : 4;
    return n === 0 ? "" : `${String(n).padStart(2, "0")} / 04`;
  });

  const heading = (
    <>
      <h2 id="beliefs-title" className="sr-only">
        A few things I believe in
      </h2>
      <ol className="sr-only">
        {BELIEFS.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ol>
    </>
  );

  // Reduced motion: the same compositions, stacked and still.
  if (reduced) {
    const still = motionValue(0.5);
    const zero = motionValue(0);
    const scenes = [
      <Title key="t" t={zero} />,
      <Meaningful key="1" t={still} mx={zero} my={zero} />,
      <Curiosity key="2" t={motionValue(0.6)} mx={zero} my={zero} />,
      <Coexist key="3" t={motionValue(0.7)} mx={zero} my={zero} />,
      <NeverStop key="4" t={motionValue(0.5)} mx={zero} my={zero} />,
    ];
    return (
      <section id="beliefs" data-chapter aria-labelledby="beliefs-title" className="relative overflow-hidden">
        {heading}
        <div aria-hidden>
          {scenes.map((s, i) => (
            <div key={i} className="relative h-[100svh] min-h-[560px] overflow-hidden">
              {s}
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      id="beliefs"
      data-chapter
      aria-labelledby="beliefs-title"
      className="relative"
      style={{ height: "560svh" }}
      onPointerMove={onMove}
    >
      {heading}
      <div className="sticky top-0 h-[100svh] overflow-hidden" aria-hidden>
        {/* a soft light that follows the cursor across the whole piece */}
        <motion.div className="pointer-events-none absolute inset-0" style={{ background: light }} />

        <Scene p={p} range={RANGES[0]}>
          <Title t={t0} />
        </Scene>
        <Scene p={p} range={RANGES[1]}>
          <Meaningful t={t1} mx={mx} my={my} />
        </Scene>
        <Scene p={p} range={RANGES[2]}>
          <Curiosity t={t2} mx={mx} my={my} />
        </Scene>
        <Scene p={p} range={RANGES[3]}>
          <Coexist t={t3} mx={mx} my={my} />
        </Scene>
        <Scene p={p} range={RANGES[4]} last>
          <NeverStop t={t4} mx={mx} my={my} />
        </Scene>

        <motion.span className="caption absolute bottom-6 left-[var(--gutter)] text-paper/50 md:bottom-8">{counter}</motion.span>
      </div>
    </section>
  );
}
