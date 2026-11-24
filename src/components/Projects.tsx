import { lazy, Suspense, useState } from 'react';
import { ArrowRight, Banknote, Building2, Github, Smartphone, Wallet } from 'lucide-react';
import { projects, type ProjectId } from '../data/profile';
import { PoshanDiagram } from '../diagrams';
import { DashboardMockup, PhoneMockups } from './Mockups';
import { Reveal, Section } from './Section';

const ProjectDetail = lazy(() => import('./ProjectDetail'));

const payoutCards = [
  { code: 'CPU', name: 'Cash Pick-Up', Icon: Banknote },
  { code: 'BD', name: 'Bank Deposit', Icon: Building2 },
  { code: 'TBD', name: 'Third-Party Bank Deposit', Icon: Building2 },
  { code: 'MW', name: 'Mobile Wallet', Icon: Wallet },
];

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {items.map((t) => (
        <li key={t} className="chip">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="grid grid-cols-2 gap-2">
      {items.map((h) => (
        <li key={h} className="rounded-lg border border-line/70 bg-raised/50 px-3 py-2 text-sm text-ink">
          {h}
        </li>
      ))}
    </ul>
  );
}

export function Projects() {
  const [openId, setOpenId] = useState<ProjectId | null>(null);
  const [featured, ...rest] = projects;
  const mastercard = rest.find((p) => p.id === 'mastercard')!;
  const others = rest.filter((p) => p.id !== 'mastercard');

  return (
    <Section
      id="projects"
      eyebrow="Featured work"
      title="Products I built and platforms I engineered."
      intro="One independent product shipped end to end, alongside the enterprise payment and banking systems I have worked on."
    >
      {/* Featured independent project */}
      <Reveal>
        <article className="panel overflow-hidden border-accent/40">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.15fr]">
            <div className="flex min-w-0 flex-col">
              <span className="w-fit rounded-md border border-accent/40 bg-accent/10 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-accent">
                {featured.badge}
              </span>
              <h3 className="mt-4 font-display text-3xl font-semibold text-ink">{featured.title}</h3>
              <p className="mt-1 text-accent">{featured.subtitle}</p>
              <p className="mt-1 font-mono text-xs text-muted">{featured.period}</p>
              <p className="mt-4 text-muted">{featured.summary}</p>
              <div className="mt-5">
                <Highlights items={featured.highlights} />
              </div>
              <div className="mt-5">
                <Stack items={featured.stack} />
              </div>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <button type="button" className="btn-primary" onClick={() => setOpenId(featured.id)}>
                  Explore the build <ArrowRight size={16} />
                </button>
                {featured.link && (
                  <a href={featured.link.href} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    <Github size={16} /> {featured.link.label}
                  </a>
                )}
              </div>
            </div>
            <div className="min-w-0 space-y-5">
              <div className="rounded-xl border border-line/70 bg-ground/60 p-3">
                <PoshanDiagram />
              </div>
              <div className="grid gap-5 sm:grid-cols-[1.25fr_1fr]">
                <DashboardMockup />
                <PhoneMockups />
              </div>
            </div>
          </div>
        </article>
      </Reveal>

      {/* Mastercard */}
      <Reveal className="mt-6">
        <article className="panel p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 max-w-2xl">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">{mastercard.badge}</span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-ink">{mastercard.title}</h3>
              <p className="text-accent">{mastercard.subtitle}</p>
              <p className="mt-3 text-muted">{mastercard.summary}</p>
            </div>
            <p className="font-mono text-xs text-muted">{mastercard.period}</p>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Payout methods">
            {payoutCards.map(({ code, name, Icon }) => (
              <li key={code} className="rounded-xl border border-line/70 bg-raised/40 p-4">
                <div className="flex items-center justify-between">
                  <Icon size={20} className="text-accent" />
                  <span className="font-mono text-xs text-muted">{code}</span>
                </div>
                <p className="mt-3 font-display font-semibold text-ink">{name}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <Stack items={mastercard.stack} />
            <button type="button" className="btn-ghost" onClick={() => setOpenId(mastercard.id)}>
              View payment flow <ArrowRight size={16} />
            </button>
          </div>
        </article>
      </Reveal>

      {/* Other projects */}
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {others.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.05}>
            <article className="panel flex h-full flex-col p-6">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">{p.badge}</span>
              <h3 className="mt-2 font-display text-xl font-semibold text-ink">{p.title}</h3>
              <p className="text-sm text-accent">{p.subtitle}</p>
              <p className="mt-1 font-mono text-xs text-muted">{p.period}</p>
              <p className="mt-3 text-sm text-muted">{p.summary}</p>
              <div className="mt-4">
                <Stack items={p.stack} />
              </div>
              <button type="button" className="btn-ghost mt-auto w-fit !px-3 !py-2" onClick={() => setOpenId(p.id)} style={{ marginTop: 'auto' }}>
                Details <ArrowRight size={15} />
              </button>
            </article>
          </Reveal>
        ))}
      </div>

      <p className="mt-6 flex items-center gap-2 text-sm text-muted">
        <Smartphone size={15} className="text-accent" /> Mockups are original conceptual illustrations, not screenshots of the apps.
      </p>

      {openId && (
        <Suspense fallback={null}>
          <ProjectDetail project={projects.find((p) => p.id === openId)!} onClose={() => setOpenId(null)} />
        </Suspense>
      )}
    </Section>
  );
}
