import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { aiTools, skills } from '../data/profile';
import { Section } from './Section';

export function Skills() {
  const [filter, setFilter] = useState<string>('All');
  const groups = filter === 'All' ? skills : skills.filter((s) => s.group === filter);

  return (
    <Section id="skills" eyebrow="Technical skills" title="The toolkit, by layer." intro="Grouped by where each tool sits in the stack. Pick a layer to focus on it.">
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter skills">
        {['All', ...skills.map((s) => s.group)].map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setFilter(g)}
            aria-pressed={filter === g}
            className={`rounded-full border px-3 py-1 text-sm transition-colors ${
              filter === g ? 'border-accent bg-accent/15 text-accent' : 'border-line text-muted hover:text-ink'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((g) => (
          <div key={g.group} className="rounded-xl border border-line/70 bg-surface/60 p-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{g.group}</h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {g.items.map((it) => (
                <li key={it} className="rounded-md bg-raised px-2 py-1 text-sm text-ink">
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-accent2/40 bg-gradient-to-br from-accent2/10 via-surface to-surface p-6 sm:p-8">
        <div className="flex items-center gap-2">
          <Sparkles size={18} className="text-accent2" />
          <h3 className="font-display text-xl font-semibold text-ink">AI-assisted engineering</h3>
        </div>
        <p className="mt-2 max-w-[65ch] text-muted">
          Part of my daily workflow, with every generated change reviewed and tested. At EY this contributed to roughly 30% faster feature delivery.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {aiTools.map((t) => (
            <li key={t.name} className="rounded-xl border border-line/70 bg-ground/50 p-4">
              <p className="font-display font-semibold text-ink">{t.name}</p>
              <p className="mt-1 text-sm text-muted">{t.use}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
