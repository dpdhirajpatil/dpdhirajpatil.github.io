import { Award, BadgeCheck, GraduationCap, Medal } from 'lucide-react';
import { certifications, education, highlights, philosophy } from '../data/profile';
import { Reveal, Section } from './Section';

export function Highlights() {
  return (
    <Section id="highlights" eyebrow="Career highlights" title="By the numbers.">
      <dl className="grid gap-px overflow-hidden rounded-2xl border border-line/70 bg-line/70 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((h) => (
          <div key={h.label} className="bg-surface p-6">
            <dt className="sr-only">{h.label}</dt>
            <dd className="font-display text-3xl font-semibold text-ink tabular-nums">
              {h.value} <span className="text-base font-medium text-accent">{h.unit}</span>
            </dd>
            <dd className="mt-2 text-sm text-muted">{h.label}</dd>
          </div>
        ))}
        <div className="bg-surface p-6">
          <dt className="sr-only">Award</dt>
          <dd className="font-display text-3xl font-semibold text-ink">EY award</dd>
          <dd className="mt-2 text-sm text-muted">Client Extraordinaire Award, June 2026</dd>
        </div>
      </dl>
    </Section>
  );
}

const certIcon = { award: Award, cert: BadgeCheck, badge: Medal };

export function Credentials() {
  return (
    <Section id="credentials" eyebrow="Certifications, awards & education" title="Recognition and foundations.">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <ul className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {certifications.map((c, i) => {
            const Icon = certIcon[c.kind];
            return (
              <li key={c.title}>
                <Reveal delay={i * 0.05}>
                  <div className="panel flex h-full items-start gap-4 p-5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                      <Icon size={20} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-ink">{c.title}</p>
                      <p className="mt-1 font-mono text-xs text-muted">
                        {c.issuer} · {c.date}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
        <div className="min-w-0">
          <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-ink">
            <GraduationCap size={19} className="text-accent" /> Education
          </h3>
          <ol className="space-y-5 border-l border-line pl-5">
            {education.map((e) => (
              <li key={e.degree} className="relative">
                <span className="absolute -left-[25px] top-2 h-2.5 w-2.5 rounded-full border-2 border-accent bg-ground" aria-hidden="true" />
                <p className="font-medium text-ink">{e.degree}</p>
                <p className="text-sm text-muted">
                  {e.school} · <span className="tabular-nums">{e.year}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}

export function Philosophy() {
  return (
    <Section id="philosophy" eyebrow="Principles" title="How I think about engineering.">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {philosophy.map((p, i) => (
          <li key={p.title} className={`rounded-xl border border-line/70 bg-surface/60 p-5 ${i === 0 ? 'sm:col-span-2' : ''}`}>
            <h3 className="font-display font-semibold text-ink">{p.title}</h3>
            <p className="mt-2 text-sm text-muted">{p.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
