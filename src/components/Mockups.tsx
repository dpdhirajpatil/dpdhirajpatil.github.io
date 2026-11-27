/**
 * Poshan for Life visuals.
 * PortalScreenshots: real screenshots of the Angular web portal, rendered with fictional sample data.
 * DashboardMockup / PhoneMockups: original conceptual illustrations (mobile apps), clearly labelled.
 */
import { useState } from 'react';

const shots = [
  { src: './screenshots/poshan-dashboard.webp', label: 'Dashboard', alt: 'Poshan for Life admin dashboard with KPI cards, body-fat trend, BMI distribution and body-composition charts' },
  { src: './screenshots/poshan-patients.webp', label: 'Patients', alt: 'Poshan for Life patient list with search, stats cards, assigned doctor and status columns' },
  { src: './screenshots/poshan-patient-detail.webp', label: 'Patient profile', alt: 'Poshan for Life patient profile with weight, BMI, body fat and assigned doctor' },
];

export function PortalScreenshots() {
  const [i, setI] = useState(0);
  const s = shots[i];
  return (
    <figure className="m-0">
      <div className="overflow-hidden rounded-xl border border-line bg-ground">
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="ml-3 truncate font-mono text-[10.5px] text-muted">Poshan for Life · {s.label}</span>
        </div>
        <img src={s.src} alt={s.alt} width={1600} height={1000} loading="lazy" decoding="async" className="block h-auto w-full" />
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Portal screenshots">
        {shots.map((x, k) => (
          <button
            key={x.src}
            type="button"
            role="tab"
            aria-selected={k === i}
            onClick={() => setI(k)}
            className={`rounded-full border px-3 py-1 text-xs transition-colors ${k === i ? 'border-accent bg-accent/10 text-accent' : 'border-line text-muted hover:text-ink'}`}
          >
            {x.label}
          </button>
        ))}
      </div>
      <Caption>Real web portal UI (Angular) · fictional sample data</Caption>
    </figure>
  );
}

function Caption({ children }: { children: string }) {
  return <p className="mt-2 text-center font-mono text-[10.5px] text-muted">{children}</p>;
}

function Bar({ h, accent = false }: { h: number; accent?: boolean }) {
  return <div className={`w-full rounded-sm ${accent ? 'bg-accent/80' : 'bg-accent2/40'}`} style={{ height: `${h}%` }} />;
}

export function DashboardMockup() {
  const bars = [42, 58, 50, 71, 64, 80, 76];
  return (
    <figure className="m-0">
      <div className="overflow-hidden rounded-xl border border-line bg-ground" aria-hidden="true">
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="ml-3 h-3 w-40 rounded bg-raised" />
        </div>
        <div className="grid grid-cols-[72px_1fr]">
          <div className="space-y-2 border-r border-line p-3">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className={`h-2.5 rounded ${i === 1 ? 'bg-accent/70' : 'bg-raised'}`} />
            ))}
          </div>
          <div className="space-y-3 p-3">
            <div className="grid grid-cols-3 gap-2">
              {['Patients', 'Plans', 'Reports'].map((k) => (
                <div key={k} className="rounded-lg border border-line bg-surface p-2">
                  <div className="font-mono text-[9px] text-muted">{k}</div>
                  <div className="mt-1 h-3 w-10 rounded bg-raised" />
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-line bg-surface p-2">
              <div className="flex h-20 items-end gap-1.5">
                {bars.map((b, i) => (
                  <Bar key={i} h={b} accent={i === bars.length - 1} />
                ))}
              </div>
            </div>
            <div className="space-y-1.5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-2 rounded-md bg-surface px-2 py-1.5">
                  <span className="h-4 w-4 rounded-full bg-raised" />
                  <span className="h-2 flex-1 rounded bg-raised" />
                  <span className="h-2 w-8 rounded bg-ok/50" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Caption>Conceptual UI illustration · Angular admin & doctor portal</Caption>
    </figure>
  );
}

function Phone({ platform }: { platform: 'android' | 'ios' }) {
  const ring = [0.72, 0.55];
  return (
    <div className="mx-auto w-full max-w-[150px] rounded-[26px] border border-line bg-ground p-2" aria-hidden="true">
      <div className="overflow-hidden rounded-[20px] border border-line bg-surface">
        <div className="flex justify-center py-1.5">
          <span className={platform === 'ios' ? 'h-3 w-14 rounded-full bg-ground' : 'h-2 w-2 rounded-full bg-ground'} />
        </div>
        <div className="space-y-2.5 px-3 pb-4">
          <div className="h-2.5 w-20 rounded bg-raised" />
          <div className="flex justify-center py-1">
            <svg viewBox="0 0 80 80" className="h-auto w-full max-w-[80px]">
              <circle cx="40" cy="40" r="32" fill="none" className="stroke-raised" strokeWidth="8" />
              <circle cx="40" cy="40" r="32" fill="none" className="stroke-accent" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${ring[0] * 201} 201`} transform="rotate(-90 40 40)" />
              <circle cx="40" cy="40" r="20" fill="none" className="stroke-raised" strokeWidth="6" />
              <circle cx="40" cy="40" r="20" fill="none" className="stroke-ok" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${ring[1] * 126} 126`} transform="rotate(-90 40 40)" />
            </svg>
          </div>
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-2 rounded-lg bg-raised/70 p-2">
              <span className={`h-5 w-5 rounded-md ${i === 0 ? 'bg-accent/60' : 'bg-line'}`} />
              <span className="h-2 flex-1 rounded bg-line" />
            </div>
          ))}
          <div className="flex justify-around border-t border-line pt-2">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`h-3 w-3 rounded ${i === 0 ? 'bg-accent' : 'bg-line'}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PhoneMockups() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <figure className="m-0">
        <Phone platform="android" />
        <Caption>Conceptual · Android (Kotlin, Compose)</Caption>
      </figure>
      <figure className="m-0">
        <Phone platform="ios" />
        <Caption>Conceptual · iOS (SwiftUI)</Caption>
      </figure>
    </div>
  );
}
