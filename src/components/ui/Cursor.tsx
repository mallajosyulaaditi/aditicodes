"use client";

import { useEffect, useRef } from "react";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/useMediaQuery";

/**
 * A small pastel orb in place of the arrow. It trails the pointer a touch, stretches gently
 * in the direction of travel, and over links swells into a frosted lens you can read through.
 * Elements with data-cursor="Label" show that label inside it. Mouse only; touch keeps the native cursor.
 */
export function Cursor() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const orb = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLSpanElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!fine) return;
    const o = orb.current!;
    const b = body.current!;
    const l = label.current!;
    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let visible = false;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        visible = true;
        pos.x = target.x;
        pos.y = target.y;
        o.style.opacity = "1";
      }
    };

    const onOver = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("a, button, [data-cursor], [role='button'], [role='tab'], label");
      const text = el?.dataset.cursor;
      o.dataset.state = el ? (text ? "label" : "hover") : "idle";
      l.textContent = text ?? "";
    };

    const onLeave = () => {
      visible = false;
      o.style.opacity = "0";
    };
    const onDown = () => (b.style.scale = "0.85");
    const onUp = () => (b.style.scale = "1");

    const loop = () => {
      const ease = reduced ? 1 : 0.28;
      const dx = target.x - pos.x;
      const dy = target.y - pos.y;
      pos.x += dx * ease;
      pos.y += dy * ease;
      o.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      if (!reduced && o.dataset.state === "idle") {
        // stretch along the direction of travel, never more than 30 %
        const speed = Math.min(Math.hypot(dx, dy) / 60, 0.3);
        const angle = Math.atan2(dy, dx);
        b.style.transform = `rotate(${angle}rad) scale(${1 + speed}, ${1 - speed * 0.6})`;
      } else {
        b.style.transform = "none";
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.documentElement.classList.add("has-custom-cursor");
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [fine, reduced]);

  if (!fine) return null;

  return (
    <div className="cursor-layer pointer-events-none fixed inset-0 z-[90]" aria-hidden>
      <div ref={orb} data-state="idle" className="cursor-orb absolute left-0 top-0 opacity-0">
        <span ref={body} className="cursor-orb__body" />
        <span ref={label} className="cursor-orb__label caption" />
      </div>
    </div>
  );
}
