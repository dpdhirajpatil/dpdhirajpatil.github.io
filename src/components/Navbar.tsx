import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { nav, profile } from '../data/profile';
import { useActiveSection, type Theme } from '../hooks/useTheme';

const ids = nav.map((n) => n.id);

export function Navbar({ theme, onToggleTheme }: { theme: Theme; onToggleTheme: () => void }) {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`gutter sticky z-50 border-b transition-colors ${
        scrolled ? 'border-line/70 bg-ground/80 backdrop-blur-md' : 'border-transparent bg-ground/0'
      }`}
      style={{ top: 'env(safe-area-inset-top, 0px)' }}
    >
      <nav className="mx-auto flex h-16 max-w-site items-center justify-between" aria-label="Main">
        <a href="#top" className="flex items-center gap-2.5 font-display font-semibold text-ink">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-surface font-mono text-sm text-accent">DP</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                  active === item.id ? 'text-accent' : 'text-muted hover:text-ink'
                }`}
                aria-current={active === item.id ? 'true' : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="grid h-9 w-9 place-items-center rounded-lg border border-line text-muted transition-colors hover:text-accent"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a href={profile.resume} target="_blank" rel="noopener" className="btn-primary hidden !py-2 sm:inline-flex">
            Resume
          </a>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line text-ink md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="mx-auto max-w-site pb-4 md:hidden">
          <ul className="panel flex flex-col p-2">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-ink hover:bg-raised"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href={profile.resume} target="_blank" rel="noopener" className="block rounded-lg px-3 py-2.5 text-accent hover:bg-raised">
                Download resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
