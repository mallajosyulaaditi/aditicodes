"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Fig. — the DFU framework as designed (solid) and as proposed / being explored (dashed).
 * Pure SVG; draws itself on scroll. Two layouts share one definition: wide and tall.
 */

type NodeId = "img" | "tab" | "cnn" | "vit" | "emb" | "path" | "sev" | "xai";
type Box = { x: number; y: number; w: number; h: number };

const NODES: Record<NodeId, { title: string; sub: string; dashed?: boolean; accent?: boolean }> = {
  img: { title: "RGB wound image", sub: "input" },
  tab: { title: "Clinical risk factors", sub: "tabular · exploring", dashed: true },
  cnn: { title: "EfficientNetV2-S", sub: "CNN · local texture" },
  vit: { title: "Swin Transformer (T)", sub: "attention · global" },
  emb: { title: "Shared embedding", sub: "2560-d", accent: true },
  path: { title: "Pathology head", sub: "None · Infection|Ischaemia · Both" },
  sev: { title: "Severity head", sub: "Wagner grade 0–4" },
  xai: { title: "Explanations", sub: "Grad-CAM · SHAP · exploring", dashed: true },
};

const EDGES: { from: NodeId; to: NodeId; dashed?: boolean }[] = [
  { from: "img", to: "cnn" },
  { from: "img", to: "vit" },
  { from: "cnn", to: "emb" },
  { from: "vit", to: "emb" },
  { from: "tab", to: "emb", dashed: true },
  { from: "emb", to: "path" },
  { from: "emb", to: "sev" },
  { from: "emb", to: "xai", dashed: true },
];

const WIDE: { view: [number, number]; boxes: Record<NodeId, Box>; align: Box; dir: "h" } = {
  view: [1000, 430],
  dir: "h",
  boxes: {
    img: { x: 10, y: 120, w: 170, h: 64 },
    tab: { x: 10, y: 300, w: 170, h: 64 },
    cnn: { x: 250, y: 60, w: 200, h: 64 },
    vit: { x: 250, y: 190, w: 200, h: 64 },
    emb: { x: 530, y: 150, w: 170, h: 84 },
    path: { x: 790, y: 40, w: 200, h: 84 },
    sev: { x: 790, y: 160, w: 200, h: 64 },
    xai: { x: 790, y: 300, w: 200, h: 64 },
  },
  align: { x: 510, y: 118, w: 210, h: 150 },
};

const TALL: { view: [number, number]; boxes: Record<NodeId, Box>; align: Box; dir: "v" } = {
  view: [400, 820],
  dir: "v",
  boxes: {
    img: { x: 20, y: 10, w: 170, h: 64 },
    tab: { x: 210, y: 10, w: 170, h: 64 },
    cnn: { x: 20, y: 160, w: 170, h: 64 },
    vit: { x: 210, y: 160, w: 170, h: 64 },
    emb: { x: 105, y: 330, w: 190, h: 84 },
    path: { x: 20, y: 560, w: 170, h: 84 },
    sev: { x: 210, y: 560, w: 170, h: 84 },
    xai: { x: 105, y: 720, w: 190, h: 64 },
  },
  align: { x: 80, y: 300, w: 240, h: 146 },
};

function edgePath(a: Box, b: Box, dir: "h" | "v") {
  if (dir === "h") {
    const x1 = a.x + a.w;
    const y1 = a.y + a.h / 2;
    const x2 = b.x;
    const y2 = b.y + b.h / 2;
    const mx = (x1 + x2) / 2;
    return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
  }
  const x1 = a.x + a.w / 2;
  const y1 = a.y + a.h;
  const x2 = b.x + b.w / 2;
  const y2 = b.y;
  const my = (y1 + y2) / 2;
  return `M ${x1} ${y1} C ${x1} ${my}, ${x2} ${my}, ${x2} ${y2}`;
}

function Layout({ layout, className }: { layout: typeof WIDE | typeof TALL; className: string }) {
  const reduced = useReducedMotion();
  const { boxes, view, dir, align } = layout;
  const draw = (i: number) => ({
    initial: reduced ? { opacity: 0 } : { pathLength: 0, opacity: 0 },
    whileInView: reduced ? { opacity: 1 } : { pathLength: 1, opacity: 1 },
    viewport: { once: true, margin: "0px 0px -15% 0px" },
    transition: { duration: 1.1, delay: 0.15 + i * 0.08, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <svg viewBox={`0 0 ${view[0]} ${view[1]}`} className={className} role="img" aria-labelledby="arch-title arch-desc">
      <title id="arch-title">Framework architecture</title>
      <desc id="arch-desc">
        An RGB wound image feeds two backbones, EfficientNetV2-S and Swin Transformer Tiny, whose features form a
        shared 2560-dimensional embedding. Two task heads read it: pathology (None, Infection, Ischaemia, Both) and
        severity (Wagner grade 0 to 4). Dashed elements are proposed or being explored: clinical risk factors as an
        additional input, cross-dataset representation alignment, and explanations with Grad-CAM and SHAP.
      </desc>

      {/* cross-dataset alignment — proposed */}
      <motion.rect
        x={align.x}
        y={align.y}
        width={align.w}
        height={align.h}
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeDasharray="3 5"
        {...draw(6)}
      />
      <text
        x={align.x + align.w / 2}
        y={align.y + align.h + 18}
        textAnchor="middle"
        className="fill-current"
        style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.06em", opacity: 0.7 }}
      >
        CROSS-DATASET ALIGNMENT · PROPOSED
      </text>

      {EDGES.map((e, i) => (
        <motion.path
          key={`${e.from}-${e.to}`}
          d={edgePath(boxes[e.from], boxes[e.to], dir)}
          fill="none"
          stroke="currentColor"
          strokeOpacity={e.dashed ? 0.5 : 0.85}
          strokeWidth={1.25}
          strokeDasharray={e.dashed ? "4 5" : undefined}
          {...draw(i)}
        />
      ))}

      {(Object.keys(NODES) as NodeId[]).map((id, i) => {
        const n = NODES[id];
        const b = boxes[id];
        return (
          <motion.g
            key={id}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.6, delay: i * 0.06 }}
          >
            <rect
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              fill={n.accent ? "#1f1b29" : "#ffffff"}
              stroke="currentColor"
              strokeWidth={1}
              strokeDasharray={n.dashed ? "4 4" : undefined}
              strokeOpacity={n.dashed ? 0.6 : 1}
            />
            <text
              x={b.x + 14}
              y={b.y + b.h / 2 - 4 - (n.sub.includes("|") ? 6 : 0)}
              style={{ fontFamily: "var(--font-sans)", fontSize: 15, fontWeight: 600 }}
              fill={n.accent ? "#ffffff" : "#1f1b29"}
            >
              {n.title}
            </text>
            {n.sub.split("|").map((line, li, arr) => (
              <text
                key={li}
                x={b.x + 14}
                y={b.y + b.h / 2 + 15 + li * 13 - (arr.length - 1) * 6}
                style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.04em" }}
                fill={n.accent ? "#d9c8ff" : "#5f5560"}
              >
                {line}
              </text>
            ))}
          </motion.g>
        );
      })}
    </svg>
  );
}

export function ArchitectureDiagram() {
  return (
    <div className="text-paper">
      <Layout layout={WIDE} className="hidden h-auto w-full md:block" />
      <Layout layout={TALL} className="mx-auto block h-auto w-full max-w-[420px] md:hidden" />
      <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted-ink">
        <span className="inline-flex items-center gap-2">
          <span className="block h-px w-7 bg-paper" aria-hidden /> Designed
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="block h-px w-7 border-t border-dashed border-paper" aria-hidden /> Proposed or exploring
        </span>
      </div>
    </div>
  );
}
