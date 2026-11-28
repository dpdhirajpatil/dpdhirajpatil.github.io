import { DiagramFrame, Edge, EdgeLabel, Node } from './primitives';

/** Simplified conceptual cross-border payment flow (not Mastercard's internal architecture). */
export function PaymentFlowDiagram() {
  const ys = 80;
  const xs = [80, 262, 457, 645, 822];
  const ws = [140, 184, 160, 140, 140];
  const labels: [string, string][] = [
    ['Sender', 'initiates transfer'],
    ['Remittance platform', 'validation · FX · routing'],
    ['RSP / partner', 'integration APIs'],
    ['Payout network', 'by payout method'],
    ['Beneficiary', 'receives funds'],
  ];
  const payouts = ['Cash Pick-Up', 'Bank Deposit', 'Third-Party Bank Deposit', 'Mobile Wallet'];
  const payoutXs = [157, 352, 547, 742];
  return (
    <DiagramFrame viewBox="0 0 900 250" label="Conceptual cross-border payment flow from sender to beneficiary" minWidth={720}>
      {xs.slice(0, -1).map((x, i) => (
        <Edge key={x} d={`M ${x + ws[i] / 2} ${ys} L ${xs[i + 1] - ws[i + 1] / 2} ${ys}`} />
      ))}
      {labels.map(([l, s], i) => (
        <Node key={l} x={xs[i]} y={ys} w={ws[i]} label={l} sub={s} tone={i === 1 ? 'accent' : 'default'} />
      ))}
      <Edge d={`M 645 106 L 645 150`} tone="indigo" />
      {payouts.map((p, i) => {
        const x = payoutXs[i];
        return (
          <g key={p}>
            <rect x={x - 90} y={160} width={180} height={36} rx={8} className="fill-raised stroke-accent2/60" strokeWidth={1.2} />
            <text x={x} y={183} textAnchor="middle" className="fill-ink font-mono" style={{ fontSize: 11 }}>
              {p}
            </text>
          </g>
        );
      })}
      <path d="M 157 150 L 742 150" className="stroke-accent2/50" strokeWidth={1.2} fill="none" />
      <EdgeLabel x={450} y={232}>
        Simplified conceptual illustration — not an internal system design
      </EdgeLabel>
    </DiagramFrame>
  );
}

/** Conceptual microservices layout for the Fino Partner API Portal. */
export function PartnerPortalDiagram() {
  const services = [
    ['Interbank transactions', 'Fino → other banks'],
    ['Reporting', 'real-time · historical'],
    ['Partner onboarding', 'workflows'],
  ];
  return (
    <DiagramFrame viewBox="0 0 880 330" label="Conceptual microservices architecture of the Partner API Portal" minWidth={700}>
      {['Partner bank A', 'Partner bank B', 'Partner bank C'].map((b, i) => (
        <g key={b}>
          <Node x={90} y={75 + i * 90} w={140} h={46} label={b} tone="muted" />
          <Edge d={`M 160 ${75 + i * 90} C 210 ${75 + i * 90}, 210 165, 255 165`} />
        </g>
      ))}
      <Node x={330} y={165} w={150} h={64} label="API gateway" sub="auth · routing" tone="accent" />
      {services.map(([l, s], i) => (
        <g key={l}>
          <Edge d={`M 405 165 C 450 165, 450 ${75 + i * 90}, 495 ${75 + i * 90}`} />
          <Node x={580} y={75 + i * 90} w={170} label={l} sub={s} />
          <Edge d={`M 665 ${75 + i * 90} C 710 ${75 + i * 90}, 710 165, 740 165`} tone="indigo" />
        </g>
      ))}
      <Node x={800} y={165} w={110} h={64} label="SQL Server" sub="transactions" tone="indigo" />
      <EdgeLabel x={440} y={318}>
        Conceptual illustration
      </EdgeLabel>
    </DiagramFrame>
  );
}

/** Before and after of the WCF to ASP.NET Core migration. */
export function MigrationDiagram() {
  return (
    <DiagramFrame viewBox="0 0 880 300" label="Before and after: .NET 4.0 WCF services migrated to .NET Core 5 Web API" minWidth={700}>
      <text x={200} y={30} textAnchor="middle" className="fill-muted font-mono" style={{ fontSize: 11, letterSpacing: 2 }}>
        BEFORE
      </text>
      <text x={680} y={30} textAnchor="middle" className="fill-accent font-mono" style={{ fontSize: 11, letterSpacing: 2 }}>
        AFTER
      </text>
      <rect x={60} y={50} width={280} height={190} rx={14} className="fill-raised/40 stroke-line" strokeDasharray="4 4" />
      <Node x={200} y={95} w={220} label="Clients" sub="SOAP / XML contracts" tone="muted" />
      <Edge d="M 200 121 L 200 160" animated={false} tone="line" />
      <Node x={200} y={190} w={220} h={62} label=".NET 4.0 WCF" sub="tightly coupled services" tone="muted" />

      <path d="M 370 145 L 500 145" className="stroke-accent" strokeWidth={2} fill="none" markerEnd="url(#arrow)" />
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" className="fill-accent" />
        </marker>
      </defs>
      <EdgeLabel x={435} y={135}>
        phased migration
      </EdgeLabel>

      <rect x={540} y={50} width={280} height={190} rx={14} className="fill-surface stroke-accent/50" />
      <Node x={680} y={95} w={220} label="Clients" sub="REST / JSON contracts" />
      <Edge d="M 680 121 L 680 160" />
      <Node x={680} y={190} w={220} h={62} label=".NET Core 5 Web API" sub="modular · cloud-ready" tone="accent" />
      <EdgeLabel x={440} y={280}>
        Maintainability, scalability and cloud readiness improved
      </EdgeLabel>
    </DiagramFrame>
  );
}

/** Poshan for Life: one API, four platforms. */
export function PoshanDiagram() {
  return (
    <DiagramFrame viewBox="0 0 880 360" label="Poshan for Life architecture: Spring Boot API with PostgreSQL serving Angular, Android and iOS apps" minWidth={680}>
      <Node x={440} y={50} w={200} h={46} label="Poshan for Life" tone="muted" />
      <Edge d="M 440 73 L 440 112" animated={false} tone="line" />
      <Node x={440} y={145} w={250} h={64} label="Spring Boot 3.4 REST API" sub="Java 25 · 22 controllers · JWT + RBAC" tone="accent" />
      <Edge d="M 565 145 L 690 145" tone="indigo" />
      <Node x={770} y={145} w={150} h={64} label="PostgreSQL" sub="Supabase · Flyway" tone="indigo" />
      <Edge d="M 315 145 L 190 145" tone="indigo" />
      <Node x={110} y={145} w={150} h={64} label="Services" sub="FCM · PDFBox" />
      {[
        [190, 'Angular web portal', 'Angular 18 · admin & doctor'],
        [440, 'Android app', 'Kotlin · Jetpack Compose'],
        [690, 'iOS app', 'SwiftUI · MVVM'],
      ].map(([x, l, s]) => (
        <g key={l as string}>
          <Edge d={`M 440 177 C 440 230, ${x} 230, ${x} 280`} />
          <Node x={x as number} y={300} w={190} label={l as string} sub={s as string} />
        </g>
      ))}
    </DiagramFrame>
  );
}

/** JWT access/refresh tokens with role-based access control. */
export function JwtDiagram() {
  const cols = [110, 330, 550, 770];
  const heads = ['Client app', 'Auth endpoint', 'Security filter', 'Controller'];
  const steps: { from: number; to: number; y: number; label: string; tone?: 'indigo' }[] = [
    { from: 0, to: 1, y: 105, label: 'POST /auth/login' },
    { from: 1, to: 0, y: 145, label: 'access + refresh tokens', tone: 'indigo' },
    { from: 0, to: 2, y: 190, label: 'Authorization: Bearer <access>' },
    { from: 2, to: 3, y: 230, label: 'role ∈ {Admin, Doctor, Patient}' },
    { from: 0, to: 1, y: 275, label: 'expired → POST /auth/refresh' },
  ];
  return (
    <DiagramFrame viewBox="0 0 880 320" label="Sequence: JWT login, authenticated request with role check, and token refresh" minWidth={700}>
      {cols.map((x, i) => (
        <g key={x}>
          <Node x={x} y={45} w={160} h={44} label={heads[i]} tone={i === 2 ? 'accent' : 'default'} />
          <line x1={x} y1={67} x2={x} y2={300} className="stroke-line" strokeDasharray="3 5" />
        </g>
      ))}
      {steps.map((s) => {
        const x1 = cols[s.from];
        const x2 = cols[s.to];
        const dir = x2 > x1 ? -8 : 8;
        return (
          <g key={s.label}>
            <Edge d={`M ${x1} ${s.y} L ${x2 + dir} ${s.y}`} tone={s.tone ?? 'accent'} />
            <path d={`M ${x2 + dir} ${s.y - 4} L ${x2} ${s.y} L ${x2 + dir} ${s.y + 4}`} className={s.tone ? 'stroke-accent2' : 'stroke-accent'} fill="none" strokeWidth={1.5} />
            <rect x={(x1 + x2) / 2 - 105} y={s.y - 20} width={210} height={15} rx={4} className="fill-ground" />
            <text x={(x1 + x2) / 2} y={s.y - 9} textAnchor="middle" className="fill-muted font-mono" style={{ fontSize: 10.5 }}>
              {s.label}
            </text>
          </g>
        );
      })}
    </DiagramFrame>
  );
}
