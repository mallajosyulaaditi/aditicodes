"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { StaticLens } from "./StaticLens";
import { useMediaQuery, usePrefersReducedMotion } from "@/lib/useMediaQuery";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { usePathname } from "next/navigation";

const NeuralScene = dynamic(() => import("./NeuralScene"), { ssr: false, loading: () => null });

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err: unknown) {
    console.warn("[hero] 3D scene failed, showing static fallback.", err);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function supportsWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function HeroCanvas() {
  const mobile = useMediaQuery("(max-width: 767px)");
  const reduced = usePrefersReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(true);
  const [inHero, setInHero] = useState(true);
  const pathname = usePathname();
  const { scrollY } = useScroll();
  // the network is the hero's signature: it fades out as the opening screen scrolls away
  const veil = useTransform(scrollY, (y) => {
    const vh = typeof window !== "undefined" ? window.innerHeight : 800;
    return 1 - Math.min(Math.max((y - vh * 0.12) / (vh * 0.7), 0), 1);
  });
  // stop rendering entirely once it has faded out
  useMotionValueEvent(scrollY, "change", (y) => setInHero(y < window.innerHeight * 0.95));
  const active = visible && inHero;
  const [shown, setShown] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time capability probe on mount
    setWebgl(supportsWebGL());
    const t = setTimeout(() => setShown(true), 250);
    return () => clearTimeout(t);
  }, []);

  // Pause rendering while the tab is hidden.
  useEffect(() => {
    const onVis = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const fallback = (
    <div className="absolute inset-0 flex items-start justify-center pt-[12vh] md:pt-[8vh]">
      <StaticLens className="h-[62vw] w-[62vw] max-h-[560px] max-w-[560px] md:h-[40vw] md:w-[40vw]" />
    </div>
  );

  if (pathname !== "/") return null;

  return (
    <div ref={wrap} className="pointer-events-none fixed inset-0 -z-[5]" aria-hidden>
      {webgl === false ? (
        fallback
      ) : webgl ? (
        <SceneBoundary fallback={fallback}>
          <div
            className="absolute inset-0 transition-opacity duration-[1600ms] ease-[var(--ease-out)]"
            style={{ opacity: shown ? 1 : 0 }}
          >
            <motion.div className="absolute inset-0" style={{ opacity: veil }}>
              <NeuralScene mobile={mobile} reduced={reduced} active={active} />
            </motion.div>
          </div>
        </SceneBoundary>
      ) : null}
    </div>
  );
}
