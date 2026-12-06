import Image from "next/image";
import type { Project } from "@/content/projects";
import { TINTS } from "./PhotoSlot";

const LABELS: Record<Project["plate"], [string, string]> = {
  lens: ["Region of interest · attention", "Pathology · Wagner 0–4"],
  graph: ["Skill graph · learning path", "Current → target role"],
  seats: ["Seat map · row D", "3 seats selected"],
  grid: ["", ""],
};

/**
 * Project visual. Uses the first real screenshot when one is listed in src/content/projects.ts;
 * otherwise draws an illustrative technical figure in the project's own colour (labelled as illustrative).
 * Hovering the surrounding `group` plays a small, project-specific interaction.
 */
export function ProjectPlate({
  project,
  className = "",
  priority = false,
  sizes = "(min-width: 768px) 55vw, 92vw",
  index,
}: {
  project: Project;
  className?: string;
  priority?: boolean;
  sizes?: string;
  index?: number;
}) {
  const img = project.images[0];
  if (img) {
    return (
      <div className={`relative overflow-hidden bg-white/40 ${className}`}>
        <Image src={img.src} alt={img.alt} fill sizes={sizes} className="object-cover" priority={priority} />
      </div>
    );
  }
  const { wash, ink } = TINTS[project.tint];
  const [top, bottom] = LABELS[project.plate];
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: wash, color: ink }}
      role="img"
      aria-label={`Illustrative figure for ${project.title}`}
    >
      <span aria-hidden className="absolute inset-2.5 border border-white/70" />
      <svg viewBox="0 0 400 300" className="absolute inset-[12%] h-[76%] w-[76%]" preserveAspectRatio="xMidYMid meet" aria-hidden>
        {project.plate === "lens" && <LensPlate />}
        {project.plate === "graph" && <GraphPlate />}
        {project.plate === "seats" && <SeatsPlate />}
      </svg>
      <span aria-hidden className="caption absolute left-5 top-5 text-paper/55">
        {index !== undefined && <span className="mr-2" style={{ color: ink }}>Fig. {String(index + 1).padStart(2, "0")}</span>}
        {top}
      </span>
      <span aria-hidden className="caption absolute bottom-5 left-5 text-paper/55">
        {bottom}
      </span>
      <span aria-hidden className="caption absolute bottom-5 right-5 text-paper/40">
        Illustrative
      </span>
    </div>
  );
}

/** DFU: contour lines of a segmented region inside an attention field. No wound imagery. */
function LensPlate() {
  const rings = [0, 1, 2, 3, 4, 5, 6];
  return (
    <g>
      <defs>
        <radialGradient id="pl-heat" cx="54%" cy="49%" r="34%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.5" />
          <stop offset="55%" stopColor="currentColor" stopOpacity="0.1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#pl-heat)" className="transition-opacity duration-700 group-hover:opacity-60" />
      <g
        className="transition-transform duration-[1400ms] ease-[var(--ease-out)] group-hover:scale-[1.07]"
        style={{ transformOrigin: "216px 150px" }}
      >
        {rings.map((r) => (
          <path
            key={r}
            d={`M ${216 - 18 - r * 14} 146 C ${216 - 22 - r * 14} ${110 - r * 12}, ${216 + 40 + r * 12} ${104 - r * 13}, ${216 + 34 + r * 15} ${148} S ${216 - 6 - r * 10} ${196 + r * 12}, ${216 - 18 - r * 14} 146 Z`}
            fill="none"
            stroke="#1f1b29"
            strokeOpacity={0.6 - r * 0.075}
            strokeWidth={r === 0 ? 1.5 : 1}
            strokeDasharray={r % 2 ? "2 4" : undefined}
          />
        ))}
      </g>
      <rect
        x="150"
        y="84"
        width="132"
        height="128"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeDasharray="6 4"
        className="plate-march"
      />
      <text x="150" y="77" fill="currentColor" fontSize="9" fontFamily="var(--font-mono), monospace" letterSpacing="1">
        ROI
      </text>
    </g>
  );
}

/** Skill gap: a learning path traced through a graph of skills. The path redraws on hover. */
function GraphPlate() {
  const nodes: [number, number][] = [
    [50, 230], [110, 160], [150, 240], [190, 120], [235, 200], [270, 90], [305, 180], [350, 60], [120, 70], [255, 265], [70, 120], [345, 245],
  ];
  const edges: [number, number][] = [
    [0, 1], [1, 3], [3, 5], [5, 7], [1, 2], [2, 4], [4, 6], [3, 4], [8, 1], [8, 3], [10, 1], [4, 9], [6, 11], [6, 7], [10, 8],
  ];
  const path = [0, 1, 3, 5, 7];
  return (
    <g>
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#1f1b29" strokeOpacity="0.2" />
      ))}
      <polyline
        points={path.map((i) => nodes[i].join(",")).join(" ")}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        pathLength={1}
        className="plate-draw"
      />
      {nodes.map(([x, y], i) => {
        const on = path.includes(i);
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={on ? 6 : 4}
            fill={on ? "currentColor" : "#ffffff"}
            stroke={on ? "currentColor" : "#1f1b29"}
            strokeOpacity={on ? 1 : 0.45}
          />
        );
      })}
      <circle cx={350} cy={60} r={12} fill="none" stroke="currentColor" strokeOpacity="0.5" />
    </g>
  );
}

/** Movie booking: a seat map; hovering selects one more seat. */
function SeatsPlate() {
  const seats = [];
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 14; c++) {
      if (c === 4 || c === 9) continue;
      const x = 52 + c * 22;
      const y = 96 + r * 24;
      const taken = (r * 7 + c * 3) % 5 === 0;
      const picked = r === 3 && c >= 5 && c <= 7;
      const next = r === 3 && c === 8;
      seats.push(
        <g key={`${r}-${c}`}>
          <rect
            x={x}
            y={y}
            width="15"
            height="13"
            rx="3"
            fill={picked ? "currentColor" : taken ? "#1f1b29" : "#ffffff"}
            fillOpacity={picked ? 1 : taken ? 0.22 : 0.7}
            stroke="#1f1b29"
            strokeOpacity={picked ? 0 : 0.3}
          />
          {next && (
            <rect x={x} y={y} width="15" height="13" rx="3" fill="currentColor" className="opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          )}
        </g>,
      );
    }
  }
  return (
    <g>
      <path d="M 70 52 Q 200 26 330 52" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <text x="200" y="74" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#1f1b29" fillOpacity="0.5" letterSpacing="3">
        SCREEN
      </text>
      {seats}
    </g>
  );
}
