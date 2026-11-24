import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Architecture } from './components/Architecture';
import { Skills } from './components/Skills';
import { Credentials, Highlights, Philosophy } from './components/Credentials';
import { Contact, Footer } from './components/Contact';
import { useTheme } from './hooks/useTheme';

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!show) return null;
  return (
    <a
      href="#top"
      aria-label="Back to top"
      className="fixed z-40 grid h-11 w-11 place-items-center rounded-full border border-line bg-surface/90 text-accent shadow-lg backdrop-blur hover:border-accent"
      style={{
        right: 'calc(1.25rem + env(safe-area-inset-right, 0px))',
        bottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))',
      }}
    >
      <ArrowUp size={18} />
    </a>
  );
}

export default function App() {
  const { theme, toggle } = useTheme();
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-accent focus:px-3 focus:py-2 focus:text-ground">
        Skip to content
      </a>
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Architecture />
        <Highlights />
        <Skills />
        <Credentials />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
