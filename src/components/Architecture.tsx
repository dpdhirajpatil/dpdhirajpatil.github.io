import { useState } from 'react';
import { JwtDiagram, MigrationDiagram, PartnerPortalDiagram, PaymentFlowDiagram, PoshanDiagram } from '../diagrams';
import { Section } from './Section';

const tabs = [
  {
    id: 'payments',
    label: 'Cross-border payment flow',
    Diagram: PaymentFlowDiagram,
    body: 'A remittance moves from the sender through the platform, where it is validated and routed, to a Remittance Service Provider integration and then to the payout network for the chosen method. Each partner integration has its own contract, credentials and failure modes, so the integration layer has to normalise them without leaking that complexity upstream.',
  },
  {
    id: 'partner',
    label: 'Microservices API portal',
    Diagram: PartnerPortalDiagram,
    body: 'Partner banks call a single gateway that handles authentication and routing. Behind it, independent services own interbank transactions, reporting and onboarding, so each can change and scale on its own while sharing one data store for transaction history.',
  },
  {
    id: 'migration',
    label: 'WCF → ASP.NET Core',
    Diagram: MigrationDiagram,
    body: 'Tightly coupled WCF services with SOAP contracts were moved to ASP.NET Core Web API with REST contracts. Doing it in phases kept the bank running throughout and left a modular codebase that is easier to test and ready for the cloud.',
  },
  {
    id: 'poshan',
    label: 'Multi-platform product',
    Diagram: PoshanDiagram,
    body: 'One Spring Boot API serves three clients: an Angular portal for admins and doctors and native Android and iOS apps for patients. Schema changes go through versioned Flyway migrations, and notifications and PDF reports run as supporting services.',
  },
  {
    id: 'jwt',
    label: 'JWT + role-based access',
    Diagram: JwtDiagram,
    body: 'Login returns a short-lived access token and a longer-lived refresh token. Every request passes a security filter that validates the token and checks the caller’s role before the controller runs. When the access token expires, the client refreshes it; on iOS that refresh is concurrency-safe so parallel requests never race.',
  },
];

export function Architecture() {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === active)!;
  const { Diagram } = current;

  return (
    <Section
      id="architecture"
      eyebrow="Engineering showcase"
      title="How the systems fit together."
      intro="Conceptual diagrams of patterns from my own work. They explain the ideas, not any company’s confidential internals."
    >
      <div className="panel p-4 sm:p-6">
        <div role="tablist" aria-label="Architecture diagrams" className="-mx-1 flex gap-1 overflow-x-auto pb-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              id={`tab-${t.id}`}
              aria-selected={active === t.id}
              aria-controls={`panel-${t.id}`}
              onClick={() => setActive(t.id)}
              className={`shrink-0 rounded-lg px-3 py-2 text-sm transition-colors ${
                active === t.id ? 'bg-accent/15 text-accent' : 'text-muted hover:bg-raised hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div id={`panel-${current.id}`} role="tabpanel" aria-labelledby={`tab-${current.id}`} className="mt-4 grid gap-6 lg:grid-cols-[1.7fr_1fr]">
          <div className="min-w-0 rounded-xl border border-line/70 bg-ground/60 p-3">
            <Diagram />
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-xl font-semibold text-ink">{current.label}</h3>
            <p className="mt-3 text-muted">{current.body}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
