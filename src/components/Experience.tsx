import { ArrowUpRight, MapPin } from 'lucide-react';
import { experience } from '../data/profile';
import { Reveal, Section } from './Section';

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Six years in payments and banking."
      intro="From building banking operations tools to engineering Mastercard’s cross-border remittance platform."
    >
      <ol className="relative space-y-6 border-l border-line pl-6 sm:pl-10">
        {experience.map((job, i) => (
          <li key={job.company} className="relative">
            <span
              className={`absolute -left-[31px] top-7 h-3.5 w-3.5 rounded-full border-2 sm:-left-[47px] ${
                job.featured ? 'border-accent bg-accent' : 'border-line bg-ground'
              }`}
              aria-hidden="true"
            />
            <Reveal delay={i * 0.05}>
              <article className={`panel p-6 sm:p-8 ${job.featured ? 'border-accent/40' : ''}`}>
                <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">{job.company}</h3>
                    <p className="mt-0.5 text-accent">{job.role}</p>
                  </div>
                  <div className="text-right font-mono text-xs text-muted">
                    <p className="tabular-nums">{job.period}</p>
                    <p className="mt-1 inline-flex items-center gap-1">
                      <MapPin size={12} /> {job.location}
                    </p>
                  </div>
                </div>

                {job.client && (
                  <p className="mt-4 rounded-lg border border-line/70 bg-raised/50 px-3 py-2 text-sm text-muted">
                    <span className="font-mono text-xs uppercase tracking-wider text-ink">Client</span> · {job.client}
                  </p>
                )}

                {job.promotions && (
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-muted">Promotions</span>
                    {job.promotions.map((p) => (
                      <span key={p.title} className="inline-flex items-center gap-1 rounded-md border border-ok/40 bg-ok/10 px-2 py-0.5 text-xs text-ok">
                        <ArrowUpRight size={12} /> {p.title} · {p.date}
                      </span>
                    ))}
                  </div>
                )}

                <ul className="mt-5 grid gap-2.5 text-[15px] text-muted md:grid-cols-2 md:gap-x-8">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {job.stack.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
