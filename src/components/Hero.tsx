import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { hero, profile } from '../data/profile';
import { HeroNetwork } from './HeroNetwork';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="gutter relative">
        <div className="mx-auto grid max-w-site items-center gap-12 pb-20 pt-12 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:pb-28">
          <div className="min-w-0">
            <p className="mb-6 inline-flex max-w-full items-center gap-2 overflow-hidden rounded-lg border border-line bg-surface/70 px-3 py-1.5 font-mono text-xs text-muted">
              <span className="h-2 w-2 shrink-0 rounded-full bg-ok" aria-hidden="true" />
              <span className="truncate">
                <span className="text-accent">$</span> whoami → {profile.role.toLowerCase()} · {profile.location}
              </span>
            </p>

            <motion.h1
              initial={{ y: 14 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]"
            >
              {hero.heading}
            </motion.h1>

            <p className="mt-6 max-w-[60ch] text-lg text-muted">{hero.intro}</p>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Specialisations">
              {hero.specializations.map((s) => (
                <li key={s} className="rounded-md border border-accent/30 bg-accent/10 px-2.5 py-1 text-sm text-accent">
                  {s}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary">
                Explore my work <ArrowRight size={16} />
              </a>
              <a href={profile.resume} target="_blank" rel="noopener" className="btn-ghost">
                <Download size={16} /> Download resume
              </a>
              <a href="#contact" className="btn-ghost">
                <Mail size={16} /> Contact me
              </a>
              <div className="ml-1 flex items-center gap-1">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="grid h-10 w-10 place-items-center rounded-lg text-muted hover:text-accent">
                  <Linkedin size={19} />
                </a>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="grid h-10 w-10 place-items-center rounded-lg text-muted hover:text-accent">
                  <Github size={19} />
                </a>
              </div>
            </div>
          </div>

          <div className="min-w-0">
            <div className="panel p-4 sm:p-6">
              <HeroNetwork />
            </div>
          </div>
        </div>

        <dl className="mx-auto grid max-w-site grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line/70 bg-line/70 lg:grid-cols-4">
          {hero.stats.map((s) => (
            <div key={s.label} className="bg-surface px-5 py-5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{s.label}</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-ink">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
