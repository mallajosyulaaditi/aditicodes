"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { site } from "@/content/site";
import { TextReveal } from "@/components/ui/Reveal";
import { useFinePointer } from "@/lib/useMediaQuery";

export function Contact() {
  const fine = useFinePointer();
  const [copied, setCopied] = useState(false);
  const area = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 180, damping: 18, mass: 0.4 });
  const y = useSpring(my, { stiffness: 180, damping: 18, mass: 0.4 });

  const onMove = (e: React.PointerEvent) => {
    const r = area.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 18);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 14);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.links.email}`;
    }
  };

  const rows: { label: string; href: string | null; text: string }[] = [
    { label: "GitHub", href: site.links.github, text: site.links.github?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") ?? "" },
    { label: "LinkedIn", href: site.links.linkedin, text: site.links.linkedin?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") ?? "" },
    { label: "Résumé", href: site.links.resume, text: "Download PDF" },
  ];

  return (
    <section id="contact" data-chapter aria-labelledby="contact-title" className="chapter relative z-10 flex min-h-[100svh] flex-col justify-center">
      <div className="shell relative w-full">
        <h2 id="contact-title" className="display display-xl">
          <TextReveal as="span" text="Let’s look closer." italicWords={["closer"]} className="block" />
        </h2>

        <div className="mt-14 grid grid-cols-4 gap-x-[var(--gutter)] gap-y-12 md:mt-20 md:grid-cols-12">
          <div ref={area} className="col-span-4 md:col-span-7" onPointerMove={fine ? onMove : undefined} onPointerLeave={reset}>
            <p className="caption text-muted">Email</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-4">
              <motion.a
                href={`mailto:${site.links.email}`}
                style={fine ? { x, y } : undefined}
                data-cursor="Write"
                className="display inline-block break-all text-[clamp(1.55rem,3vw,2.7rem)] leading-tight text-paper underline decoration-line-strong decoration-1 underline-offset-[0.22em] transition-colors duration-300 hover:decoration-paper"
              >
                {site.links.email}
              </motion.a>
              <button
                type="button"
                onClick={copy}
                className="press inline-flex h-10 items-center gap-2 rounded-full border border-line-strong bg-white/40 px-4 text-sm text-paper/85 transition-colors duration-200 hover:border-paper hover:text-paper"
                aria-live="polite"
              >
                {copied ? <Check size={14} strokeWidth={1.75} className="text-accent" aria-hidden /> : <Copy size={14} strokeWidth={1.5} aria-hidden />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <ul className="mt-12 border-t border-line">
              {rows.map((r) => (
                <li key={r.label} className="border-b border-line">
                  {r.href ? (
                    <a
                      href={r.href}
                      {...(/^https?:/.test(r.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-baseline justify-between gap-6 py-4"
                    >
                      <span className="caption w-24 shrink-0 text-muted">{r.label}</span>
                      <span className="flex-1 text-[1.05rem] text-paper transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1">
                        {r.text}
                      </span>
                      <ArrowUpRight size={16} strokeWidth={1.5} className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </a>
                  ) : (
                    <div className="flex items-baseline justify-between gap-6 py-4" aria-disabled="true">
                      <span className="caption w-24 shrink-0 text-muted">{r.label}</span>
                      <span className="flex-1 text-[1.05rem] text-muted">Link to be added</span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
