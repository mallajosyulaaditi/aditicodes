import { research } from "@/content/research";

/** Honest progress of the research — edit `research.stage`. */
export function StageTrack({ tone = "paper" }: { tone?: "paper" | "ink" }) {
  const onPaper = tone === "paper";
  return (
    <ol className="grid grid-cols-1 gap-px sm:grid-cols-5" aria-label="Research stage">
      {research.stage.map((s) => {
        const done = s.state === "done";
        const activeStage = s.state === "active";
        return (
          <li key={s.label} className="relative pt-4">
            <span
              aria-hidden
              className={`absolute left-0 right-0 top-0 h-[3px] ${
                done ? ("bg-paper") : activeStage ? "bg-accent" : onPaper ? "bg-line-ink" : "bg-line"
              }`}
            />
            <span className={`block text-sm text-paper ${s.state === "upcoming" ? "opacity-55" : ""}`}>
              {s.label}
            </span>
            <span className={`caption mt-1 block ${onPaper ? "text-muted-ink" : "text-muted"}`}>
              {done ? "Done" : activeStage ? "In progress" : "Upcoming"}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
