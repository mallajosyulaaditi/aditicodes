/** Static SVG lens used while the 3D scene loads, or when WebGL is unavailable. */
export function StaticLens({ className = "" }: { className?: string }) {
  const ticks = Array.from({ length: 120 }, (_, i) => i);
  return (
    <svg viewBox="-260 -260 520 520" className={className} aria-hidden>
      <defs>
        <radialGradient id="sl-glass" cx="42%" cy="38%" r="70%">
          <stop offset="0%" stopColor="#1f1b29" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#b9a7d0" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#1f1b29" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle r="250" fill="none" stroke="#1f1b29" strokeOpacity="0.12" />
      <circle r="212" fill="none" stroke="#1f1b29" strokeOpacity="0.28" />
      {ticks.map((i) => {
        const a = (i / 120) * Math.PI * 2;
        const len = i % 10 === 0 ? 14 : i % 5 === 0 ? 9 : 5;
        return (
          <line
            key={i}
            x1={Math.cos(a) * 176}
            y1={Math.sin(a) * 176}
            x2={Math.cos(a) * (176 + len)}
            y2={Math.sin(a) * (176 + len)}
            stroke="#1f1b29"
            strokeOpacity={i % 10 === 0 ? 0.6 : 0.3}
          />
        );
      })}
      <circle r="132" fill="url(#sl-glass)" stroke="#1f1b29" strokeOpacity="0.5" />
      <ellipse cx="-38" cy="-52" rx="46" ry="18" fill="#1f1b29" fillOpacity="0.08" transform="rotate(-28)" />
      <rect x="-1.5" y="-206" width="3" height="18" fill="#7b55c7" />
    </svg>
  );
}
