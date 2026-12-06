import Link from "next/link";
import { StaticLens } from "@/components/scene/StaticLens";

export default function NotFound() {
  return (
    <section className="shell relative flex min-h-[90svh] flex-col justify-end pb-20 pt-40">
      <StaticLens className="pointer-events-none absolute right-[var(--gutter)] top-28 h-64 w-64 opacity-60 md:h-96 md:w-96" />
      <span className="caption text-muted">Error 404</span>
      <h1 className="display display-l mt-4 max-w-[14ch]">
        Out of <span className="italic">focus.</span>
      </h1>
      <p className="mt-6 max-w-[44ch] text-paper/75">This page doesn’t exist, or it has moved.</p>
      <Link href="/" className="press mt-10 inline-flex w-fit items-center gap-3 border border-line-strong px-6 py-4 transition-colors duration-300 hover:border-accent hover:text-accent">
        Return home
      </Link>
    </section>
  );
}
