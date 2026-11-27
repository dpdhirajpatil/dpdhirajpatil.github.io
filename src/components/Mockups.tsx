/**
 * Poshan for Life visuals.
 * PortalScreenshots: real screenshots of the Angular web portal, rendered with fictional sample data.
 * PhoneScreenshots: real screenshots of the native Android (Compose) and iOS (SwiftUI) apps, same sample data.
 * DashboardMockup: original conceptual illustration, clearly labelled.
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

type Platform = 'android' | 'ios';

const appScreens: { key: string; label: string; alt: string }[] = [
  { key: 'home', label: 'Home', alt: 'patient home with InBody score, active programme and reminders' },
  { key: 'trends', label: 'Trends', alt: 'weight, body-fat and BMI trend charts' },
  { key: 'report', label: 'InBody report', alt: 'InBody report detail with body composition values' },
  { key: 'track', label: 'Track', alt: 'daily tracking for water, nutrition and sleep' },
  { key: 'programmes', label: 'Programmes', alt: 'assigned programmes with progress' },
];

const platformMeta: Record<Platform, { name: string; stack: string; w: number; h: number }> = {
  android: { name: 'Android', stack: 'Kotlin · Jetpack Compose', w: 540, h: 1200 },
  ios: { name: 'iOS', stack: 'Swift · SwiftUI', w: 540, h: 1174 },
};

function PhoneShot({ platform, screen }: { platform: Platform; screen: (typeof appScreens)[number] }) {
  const m = platformMeta[platform];
  return (
    <figure className="m-0">
      <div className={`mx-auto w-full max-w-[220px] border border-line bg-ground p-1.5 ${platform === 'ios' ? 'rounded-[30px]' : 'rounded-[22px]'}`}>
        <img
          src={`./screenshots/poshan-${platform}-${screen.key}.webp`}
          alt={`Poshan for Life ${m.name} app: ${screen.alt}`}
          width={m.w}
          height={m.h}
          loading="lazy"
          decoding="async"
          className={`block h-auto w-full ${platform === 'ios' ? 'rounded-[24px]' : 'rounded-[16px]'}`}
        />
      </div>
      <Caption>{`${m.name} · ${m.stack}`}</Caption>
    </figure>
  );
}

/** Real screenshots of the native Android and iOS apps, rendered with fictional sample data. */
export function PhoneScreenshots() {
  const [i, setI] = useState(0);
  const screen = appScreens[i];
  return (
    <div>
      <div className="grid grid-cols-2 gap-4">
        <PhoneShot platform="android" screen={screen} />
        <PhoneShot platform="ios" screen={screen} />
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Mobile app screenshots">
        {appScreens.map((x, k) => (
          <button
            key={x.key}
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
      <Caption>Real native mobile apps · fictional sample data</Caption>
    </div>
  );
}
