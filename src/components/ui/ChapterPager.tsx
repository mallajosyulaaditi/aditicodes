"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Full-screen chapter paging for the home page.
 * A deliberate scroll (wheel, trackpad swipe, PageDown/arrow/space) glides to the next
 * [data-chapter] section. A chapter taller than the screen scrolls normally until its
 * edge, then pages. Touch devices use CSS scroll-snap instead (see globals.css).
 */
export function ChapterPager() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.add("chapter-snap");
    if (coarse) return () => document.documentElement.classList.remove("chapter-snap");

    let animating = false;
    let cooldownUntil = 0;
    let acc = 0;
    let accTimer = 0;

    const chapters = () => Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));
    const currentIndex = (list: HTMLElement[]) => {
      const mid = window.scrollY + window.innerHeight * 0.5;
      let idx = 0;
      list.forEach((el, i) => {
        if (el.offsetTop <= mid) idx = i;
      });
      return idx;
    };

    const glide = (to: number) => {
      const from = window.scrollY;
      const dist = to - from;
      if (Math.abs(dist) < 2) return;
      if (reduced) {
        window.scrollTo(0, to);
        return;
      }
      animating = true;
      const dur = Math.min(1300, 700 + Math.abs(dist) * 0.35);
      const start = performance.now();
      const ease = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - Math.pow(-2 * t + 2, 4) / 2);
      const step = (now: number) => {
        const t = Math.min((now - start) / dur, 1);
        window.scrollTo(0, from + dist * ease(t));
        if (t < 1) requestAnimationFrame(step);
        else {
          animating = false;
          cooldownUntil = performance.now() + 450; // swallow trackpad inertia
        }
      };
      requestAnimationFrame(step);
    };

    const go = (dir: 1 | -1) => {
      const list = chapters();
      const i = currentIndex(list);
      const el = list[i];
      const rect = el.getBoundingClientRect();
      // let tall chapters scroll natively until their edge
      if (dir > 0 && rect.bottom > window.innerHeight + 4) return false;
      if (dir < 0 && rect.top < -4) return false;
      const target = list[i + dir];
      if (!target) return dir > 0 ? false : true;
      const tall = target.offsetHeight > window.innerHeight + 4;
      glide(dir > 0 || !tall ? target.offsetTop : target.offsetTop + target.offsetHeight - window.innerHeight);
      return true;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      if (animating || performance.now() < cooldownUntil) {
        e.preventDefault();
        return;
      }
      const dir = e.deltaY > 0 ? 1 : -1;
      const list = chapters();
      const el = list[currentIndex(list)];
      const rect = el.getBoundingClientRect();
      const inside = dir > 0 ? rect.bottom > window.innerHeight + 4 : rect.top < -4;
      if (inside) {
        // normal scrolling within a tall chapter, clamped so it stops exactly at the edge
        const room = dir > 0 ? rect.bottom - window.innerHeight : -rect.top;
        if (Math.abs(e.deltaY) > room) {
          e.preventDefault();
          window.scrollTo({ top: window.scrollY + dir * room, behavior: "instant" });
          cooldownUntil = performance.now() + 350; // hold at the edge briefly
        }
        return;
      }
      const last = currentIndex(list) === list.length - 1 && dir > 0;
      if (last) return;
      e.preventDefault();
      acc += e.deltaY;
      clearTimeout(accTimer);
      accTimer = window.setTimeout(() => (acc = 0), 180);
      if (Math.abs(acc) < 40) return; // a deliberate scroll, not a nudge
      acc = 0;
      go(dir);
    };

    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const down = ["PageDown", "ArrowDown", " "].includes(e.key) && !e.shiftKey;
      const up = ["PageUp", "ArrowUp"].includes(e.key) || (e.key === " " && e.shiftKey);
      if (!down && !up) return;
      if (animating) {
        e.preventDefault();
        return;
      }
      if (go(down ? 1 : -1)) e.preventDefault();
    };

    // anchor links (#about etc.) glide too
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href*='#']");
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname !== "/" || !url.hash) return;
      const target = document.querySelector<HTMLElement>(url.hash);
      if (!target) return;
      e.preventDefault();
      history.replaceState(null, "", url.hash);
      glide(target.offsetTop);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      document.documentElement.classList.remove("chapter-snap");
    };
  }, [pathname]);

  return null;
}
