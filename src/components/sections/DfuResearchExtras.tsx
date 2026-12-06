import { research } from "@/content/research";
import { ArchitectureDiagram } from "@/components/ui/ArchitectureDiagram";
import { Reveal } from "@/components/ui/Reveal";
import { StageTrack } from "@/components/ui/StageTrack";

/** Extra research material for the DFU project page. */
export function DfuResearchExtras() {
  return (
    <section aria-labelledby="dfu-research-h" className="on-paper bg-white/55 text-paper backdrop-blur-sm">
      <div className="shell section">
        <h2 id="dfu-research-h" className="display display-m max-w-[22ch]">
          The research <span className="italic">question</span>
        </h2>
        <Reveal className="mt-8 border-y border-line-ink py-8">
          <p className="display text-[1.5rem] leading-snug md:text-[2rem]">{research.question}</p>
        </Reveal>

        <figure className="mt-20">
          <ArchitectureDiagram />
          <figcaption className="mt-6 grid gap-2 border-t border-line-ink pt-4 text-sm md:grid-cols-12">
            <span className="caption md:col-span-2">Fig. 1</span>
            <span className="text-muted-ink md:col-span-8">
              One shared embedding from a hybrid CNN–transformer backbone serves two task heads. Dashed elements are
              proposed or being explored, not finished work.
            </span>
          </figcaption>
        </figure>

        <div className="mt-20 grid gap-10 md:grid-cols-12">
          <h3 className="display display-m md:col-span-4">
            Showing its <span className="italic">work</span>
          </h3>
          <ul className="grid sm:grid-cols-3 md:col-span-8">
            {research.explainability.map((x) => (
              <li key={x.name} className="border-t border-line-ink py-6 first:border-t-0 first:pt-0 sm:border-l sm:border-t-0 sm:px-6 sm:py-0 sm:first:border-l-0 sm:first:pl-0">
                <span className="caption text-muted-ink">{x.kind}</span>
                <span className="mt-2 block text-xl font-semibold">{x.name}</span>
                <p className="mt-3 text-[0.95rem] text-muted-ink">{x.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-20 grid gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <h3 className="caption mb-6 text-muted-ink">Where it stands</h3>
            <StageTrack />
            <p className="mt-8 max-w-[56ch] text-[0.95rem] text-muted-ink">
              Ongoing work. No results are reported yet. They’ll appear here once experiments are complete and checked.
            </p>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <h3 className="caption mb-6 text-muted-ink">Publications</h3>
            {research.publications.length === 0 ? (
              <p className="text-[0.95rem] text-muted-ink">None yet. Papers and preprints will be listed here.</p>
            ) : (
              <ul className="space-y-3">
                {research.publications.map((p) => (
                  <li key={p.title}>
                    {p.title} <span className="text-muted-ink">· {p.venue}, {p.year}</span>
                  </li>
                ))}
              </ul>
            )}
            <h3 className="caption mb-4 mt-10 text-muted-ink">References</h3>
            <ul className="space-y-2 text-[0.95rem]">
              {research.references.map((r) => (
                <li key={r.label}>
                  <strong className="font-semibold">{r.label}</strong>: <span className="text-muted-ink">{r.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
