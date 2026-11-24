import { Blocks, CreditCard, Layers } from 'lucide-react';
import { about } from '../data/profile';
import { Reveal, Section } from './Section';

const icons = [CreditCard, Layers, Blocks];

export function About() {
  return (
    <Section id="about" eyebrow="About" title={about.headline}>
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="min-w-0 space-y-5 text-[17px] leading-relaxed text-muted">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="max-w-[65ch]">
              {p}
            </p>
          ))}
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          {about.identities.map((id, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={id.title} delay={i * 0.06}>
                <div className="panel flex gap-4 p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">
                    <Icon size={19} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold text-ink">{id.title}</h3>
                    <p className="mt-1 text-sm text-muted">{id.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
