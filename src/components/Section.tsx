import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
};

/** Shared section shell: consistent spacing, heading scale and a gentle rise-in. */
export function Section({ id, eyebrow, title, intro, children, className = '' }: Props) {
  return (
    <section id={id} className={`gutter py-20 sm:py-28 ${className}`} aria-labelledby={`${id}-title`}>
      <div className="mx-auto max-w-site">
        <header className="mb-10 max-w-3xl sm:mb-14">
          <p className="eyebrow mb-3">{eyebrow}</p>
          <h2 id={`${id}-title`} className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-4 max-w-[65ch] text-base text-muted sm:text-lg">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

/** Rise-in on scroll. Content is fully visible at rest; only position animates. */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ y: 18 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
