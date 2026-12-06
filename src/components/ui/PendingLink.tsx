import { ArrowUpRight } from "lucide-react";

/** Renders a real link, or a clearly labelled pending state when the URL hasn't been added yet. */
export function PendingLink({
  href,
  label,
  pendingLabel = "Link coming soon",
  className = "",
}: {
  href: string | null;
  label: string;
  pendingLabel?: string;
  className?: string;
}) {
  if (!href) {
    return (
      <span className={`inline-flex items-center gap-2 text-muted ${className}`} aria-disabled="true">
        <span>{label}</span>
        <span className="caption whitespace-nowrap rounded-full border border-line px-2 py-0.5 text-[0.62rem]">{pendingLabel}</span>
      </span>
    );
  }
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-1.5 ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="link-underline">{label}</span>
      <ArrowUpRight
        size={15}
        strokeWidth={1.5}
        className="transition-transform duration-300 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden
      />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
