/** A project's end-to-end flow as numbered steps joined by a hairline: across on desktop, down on mobile. */
export function Workflow({ steps, ink }: { steps: string[]; ink: string }) {
  return (
    <ol className="relative grid gap-0 md:grid-flow-col md:auto-cols-fr">
      {steps.map((s, i) => (
        <li key={s} className="relative flex gap-4 pb-8 last:pb-0 md:block md:pb-0 md:pr-6">
          {/* connector */}
          {i < steps.length - 1 && (
            <span
              aria-hidden
              className="absolute left-[11px] top-7 h-[calc(100%-1.75rem)] w-px bg-line-strong md:left-7 md:top-[11px] md:h-px md:w-[calc(100%-1.75rem)]"
            />
          )}
          <span
            className="caption relative z-10 flex h-[23px] w-[23px] shrink-0 items-center justify-center rounded-full border bg-white text-[0.6rem]"
            style={{ borderColor: ink, color: ink }}
          >
            {i + 1}
          </span>
          <span className="block text-[0.98rem] leading-snug text-paper md:mt-4 md:max-w-[18ch]">{s}</span>
        </li>
      ))}
    </ol>
  );
}
