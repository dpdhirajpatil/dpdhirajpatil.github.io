import type { ReactNode } from 'react';

type Tone = 'default' | 'accent' | 'indigo' | 'muted';

const toneClass: Record<Tone, string> = {
  default: 'fill-surface stroke-line',
  accent: 'fill-surface stroke-accent',
  indigo: 'fill-surface stroke-accent2',
  muted: 'fill-raised stroke-line',
};

/** A labelled box in an SVG diagram. (x, y) is the box centre. */
export function Node({
  x,
  y,
  w = 150,
  h = 52,
  label,
  sub,
  tone = 'default',
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  label: string;
  sub?: string;
  tone?: Tone;
}) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={10} className={toneClass[tone]} strokeWidth={1.5} />
      <text
        x={x}
        y={sub ? y - 4 : y + 5}
        textAnchor="middle"
        className="fill-ink font-display"
        style={{ fontSize: 14, fontWeight: 600 }}
      >
        {label}
      </text>
      {sub && (
        <text x={x} y={y + 14} textAnchor="middle" className="fill-muted font-mono" style={{ fontSize: 10.5 }}>
          {sub}
        </text>
      )}
    </g>
  );
}

/** A connector. `animated` adds the moving dash that suggests data flow. */
export function Edge({ d, animated = true, tone = 'accent' }: { d: string; animated?: boolean; tone?: 'accent' | 'line' | 'indigo' }) {
  const stroke = tone === 'accent' ? 'stroke-accent/70' : tone === 'indigo' ? 'stroke-accent2/70' : 'stroke-line';
  return (
    <g fill="none">
      <path d={d} className="stroke-line" strokeWidth={1.5} />
      {animated && <path d={d} className={`${stroke} flow`} strokeWidth={1.8} strokeLinecap="round" />}
    </g>
  );
}

export function EdgeLabel({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor="middle" className="fill-muted font-mono" style={{ fontSize: 10 }}>
      {children}
    </text>
  );
}

/** Responsive, horizontally scrollable wrapper so wide diagrams never widen the page. */
export function DiagramFrame({ viewBox, label, children, minWidth = 560 }: { viewBox: string; label: string; children: ReactNode; minWidth?: number }) {
  return (
    <div className="overflow-x-auto">
      {/* Below lg the diagram keeps a readable minimum width and scrolls inside its frame; from lg up it scales to fit. */}
      <svg
        viewBox={viewBox}
        role="img"
        aria-label={label}
        className="h-auto w-full min-w-[var(--dmin)] lg:min-w-0"
        style={{ ['--dmin' as string]: `${minWidth}px` }}
      >
        {children}
      </svg>
    </div>
  );
}
