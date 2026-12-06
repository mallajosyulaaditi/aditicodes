"use client";

import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";

export function Footer() {
  const links = [
    { label: "Email", href: `mailto:${site.links.email}` },
    { label: "GitHub", href: site.links.github },
    { label: "LinkedIn", href: site.links.linkedin },
    { label: "Résumé", href: site.links.resume },
  ].filter((l): l is { label: string; href: string } => Boolean(l.href));

  return (
    <footer className="relative z-10 border-t border-line">
      <div className="shell flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <p className="caption text-muted">
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(/^https?:/.test(l.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="link-underline text-paper/75 transition-colors hover:text-paper"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
          className="press group inline-flex items-center gap-2 self-start text-sm text-paper md:self-auto"
        >
          <span className="link-underline">Back to top</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-paper group-hover:bg-paper group-hover:text-white">
            <ArrowUp size={14} strokeWidth={1.5} aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          </span>
        </button>
      </div>
    </footer>
  );
}
