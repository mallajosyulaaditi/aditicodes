"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { nav, site } from "@/content/site";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const pathname = usePathname();

  // which chapter is in view (home page only)
  useEffect(() => {
    if (pathname !== "/") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reset when leaving the home page
      setCurrent(null);
      return;
    }
    const ids = nav.map((n) => n.href.split("#")[1]);
    const update = () => {
      const mid = window.scrollY + window.innerHeight * 0.45;
      let found: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= mid) found = id;
      }
      setCurrent(found);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // hide while reading downwards, reveal on any upward scroll
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 160);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change / escape; lock scroll while open.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- close the menu when navigating
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[var(--ease-out)] ${hidden && !open && pathname !== "/" ? "-translate-y-full" : ""}`}
    >
      {/* soft veil behind the bar once content scrolls under it */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 h-[150%] bg-gradient-to-b from-[#fbf8f4]/85 via-[#fbf8f4]/50 to-transparent transition-opacity duration-500 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        className={`shell relative flex items-center justify-between py-5 text-paper transition-[padding] duration-500 ease-[var(--ease-out)] md:py-7 ${scrolled ? "md:py-5" : ""}`}
      >
        <Link href="/" className="press group flex items-center gap-3" aria-label={`${site.name}, home`}>
          {/* monogram: serif A and italic m set inside a hairline ring */}
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-paper/25 bg-white/40 backdrop-blur-sm transition-colors duration-300 group-hover:border-paper/60">
            <span className="display translate-y-[1px] text-[1.15rem] leading-none tracking-[-0.04em]">
              A<span className="italic">m</span>
            </span>
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-[0.92rem] font-medium text-paper">Aditi Mallajosyula</span>
            <span className="caption text-[0.6rem] text-muted">CSE · KMIT</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-full border border-line bg-white/45 p-1 text-[0.9rem] backdrop-blur-md">
            {nav.map((item) => {
              const on = current === item.href.split("#")[1];
              return (
                <li key={item.href} className="relative">
                  {on && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-paper"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      aria-hidden
                    />
                  )}
                  <Link
                    href={item.href}
                    aria-current={on ? "location" : undefined}
                    className={`relative block rounded-full px-4 py-1.5 transition-colors duration-200 ${
                      on ? "text-white" : "text-paper/75 hover:text-paper"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className="press -mr-2 flex h-11 items-center gap-3 px-2 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span className="relative block h-[9px] w-5" aria-hidden>
            <span
              className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-300 ease-[var(--ease-out)] ${open ? "translate-y-[4px] rotate-45" : ""}`}
            />
            <span
              className={`absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-300 ease-[var(--ease-out)] ${open ? "-translate-y-[4px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 -z-10 flex flex-col justify-between bg-[#fbf8f4]/95 backdrop-blur-xl px-[var(--gutter)] pb-10 pt-28 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.35, ease: [0.77, 0, 0.175, 1] } }}
            transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1] }}
          >
            <nav aria-label="Mobile">
              <ul className="flex flex-col gap-1">
                {nav.map((item, i) => (
                  <li key={item.href} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{ delay: 0.18 + i * 0.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link href={item.href} onClick={() => setOpen(false)} className="display block py-1 text-[3.25rem]">
                        {item.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-end justify-between gap-6 text-sm text-muted">
              <a href={`mailto:${site.links.email}`} className="text-paper underline underline-offset-4">
                {site.links.email}
              </a>
              <span className="flex gap-5">
                {site.links.github && (
                  <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="text-paper">
                    GitHub
                  </a>
                )}
                {site.links.linkedin && (
                  <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-paper">
                    LinkedIn
                  </a>
                )}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
