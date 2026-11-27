import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Github, X } from 'lucide-react';
import type { Project } from '../data/profile';
import { MigrationDiagram, PartnerPortalDiagram, PaymentFlowDiagram, PoshanDiagram } from '../diagrams';
import { PhoneScreenshots, PortalScreenshots } from './Mockups';

const diagrams = {
  poshan: PoshanDiagram,
  mastercard: PaymentFlowDiagram,
  partner: PartnerPortalDiagram,
  migration: MigrationDiagram,
  cms: null,
} as const;

/** Detail view for one project, shown as an accessible dialog. */
export default function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const Diagram = diagrams[project.id];

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center" role="presentation">
      <button type="button" aria-label="Close project details" className="absolute inset-0 bg-ground/80 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-detail-title"
        initial={{ y: 24 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-2xl border border-line bg-surface p-6 sm:m-6 sm:rounded-2xl sm:p-8"
        style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom, 0px))' }}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-lg border border-line text-muted hover:text-ink"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <span className="font-mono text-[11px] uppercase tracking-wider text-accent">{project.badge}</span>
        <h3 id="project-detail-title" className="mt-2 pr-10 font-display text-2xl font-semibold text-ink sm:text-3xl">
          {project.title}
        </h3>
        <p className="text-accent">{project.subtitle}</p>
        <p className="mt-1 font-mono text-xs text-muted">{project.period}</p>
        <p className="mt-4 max-w-[70ch] text-muted">{project.summary}</p>

        {Diagram && (
          <div className="mt-6 rounded-xl border border-line/70 bg-ground/60 p-3">
            <Diagram />
          </div>
        )}
        {project.note && <p className="mt-2 font-mono text-[11px] text-muted">{project.note}</p>}

        {project.id === 'poshan' && (
          <div className="mt-6 space-y-6">
            <PortalScreenshots />
            <div className="mx-auto max-w-md">
              <PhoneScreenshots />
            </div>
          </div>
        )}

        {project.groups && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {project.groups.map((g) => (
              <section key={g.title} className="rounded-xl border border-line/70 bg-raised/30 p-4">
                <h4 className="font-display font-semibold text-ink">{g.title}</h4>
                <ul className="mt-2 space-y-1.5 text-sm text-muted">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {it}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        {!project.groups && (
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {project.highlights.map((h) => (
              <li key={h} className="rounded-lg border border-line/70 bg-raised/40 px-3 py-2 text-sm text-ink">
                {h}
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.stack.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>

        {project.link && (
          <a href={project.link.href} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">
            <Github size={16} /> {project.link.label}
          </a>
        )}
      </motion.div>
    </div>
  );
}
