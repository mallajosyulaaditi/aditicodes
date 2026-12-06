import { TextReveal } from "./Reveal";

/** Shared opening for inner pages: a large title and a short standfirst. */
export function PageHeader({
  title,
  italicWords = [],
  intro,
  meta,
}: {
  title: string;
  italicWords?: string[];
  intro?: string;
  meta?: React.ReactNode;
}) {
  return (
    <header className="shell pb-16 pt-36 md:pb-24 md:pt-48">
      <TextReveal as="h1" immediate delay={0.4} text={title} italicWords={italicWords} className="display display-l max-w-[16ch]" />
      {intro && <p className="lede mt-8 max-w-[54ch] text-paper/80">{intro}</p>}
      {meta && <div className="mt-12 border-t border-line pt-6">{meta}</div>}
    </header>
  );
}
