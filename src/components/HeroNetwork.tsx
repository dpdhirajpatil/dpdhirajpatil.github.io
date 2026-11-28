import { useReducedMotion } from 'framer-motion';

/**
 * Hero illustration: an engineering core wired to the systems a payments
 * engineer works with. Packets travel along the connectors.
 */
const satellites = [
  { x: 130, y: 70, label: 'Payment APIs', sub: 'payouts · routing' },
  { x: 410, y: 70, label: 'Banking systems', sub: 'partner banks' },
  { x: 458, y: 225, label: 'Cloud', sub: 'Azure · AWS' },
  { x: 410, y: 375, label: 'Mobile apps', sub: 'Android · iOS' },
  { x: 130, y: 375, label: 'Databases', sub: 'SQL Server · Postgres' },
  { x: 82, y: 225, label: 'Web portals', sub: 'Angular' },
];

// Satellite boxes are 132 wide; centres stay within 66 + margin of the 540-wide viewBox.
const core = { x: 270, y: 225 };

function curve(x: number, y: number) {
  const mx = (x + core.x) / 2;
  const my = (y + core.y) / 2 + (y < core.y ? -18 : 18);
  return `M ${core.x} ${core.y} Q ${mx} ${my} ${x} ${y}`;
}

export function HeroNetwork() {
  const reduce = useReducedMotion();

  return (
    <svg viewBox="0 0 540 440" role="img" aria-label="Diagram: an engineering core connected to payment APIs, banking systems, cloud, mobile apps, databases and web portals" className="h-auto w-full">
      <defs>
        <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" className="[stop-color:rgb(var(--accent))]" stopOpacity="0.35" />
          <stop offset="100%" className="[stop-color:rgb(var(--accent))]" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={core.x} cy={core.y} r={120} fill="url(#coreGlow)" />
      <circle cx={core.x} cy={core.y} r={150} fill="none" className="stroke-line" strokeDasharray="2 6" />

      {satellites.map((s) => {
        const d = curve(s.x, s.y);
        return (
          <g key={s.label} fill="none">
            <path d={d} className="stroke-line" strokeWidth={1.4} />
            <path d={d} className="stroke-accent/60 flow" strokeWidth={1.6} strokeLinecap="round" />
            {!reduce && (
              <circle r={3.2} className="fill-accent">
                <animateMotion dur={`${2.6 + (s.x % 7) / 5}s`} repeatCount="indefinite" path={d} />
              </circle>
            )}
          </g>
        );
      })}

      {satellites.map((s) => (
        <g key={`${s.label}-node`}>
          <rect x={s.x - 66} y={s.y - 24} width={132} height={48} rx={10} className="fill-surface stroke-line" strokeWidth={1.4} />
          <text x={s.x} y={s.y - 3} textAnchor="middle" className="fill-ink font-display" style={{ fontSize: 13, fontWeight: 600 }}>
            {s.label}
          </text>
          <text x={s.x} y={s.y + 13} textAnchor="middle" className="fill-muted font-mono" style={{ fontSize: 9.5 }}>
            {s.sub}
          </text>
        </g>
      ))}

      <g>
        <rect x={core.x - 78} y={core.y - 40} width={156} height={80} rx={16} className="fill-surface stroke-accent" strokeWidth={1.8} />
        <text x={core.x} y={core.y - 8} textAnchor="middle" className="fill-accent font-mono" style={{ fontSize: 10, letterSpacing: 2 }}>
          C# · JAVA · TS
        </text>
        <text x={core.x} y={core.y + 14} textAnchor="middle" className="fill-ink font-display" style={{ fontSize: 16, fontWeight: 700 }}>
          Platform Core
        </text>
      </g>
    </svg>
  );
}
