import { useState, type FormEvent } from 'react';
import { ArrowUp, Check, Copy, Download, Github, Globe, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { Section } from './Section';

/**
 * Optional form backend. Set VITE_FORMSPREE_ID (e.g. "xyzabcd") in a .env file
 * to send messages through Formspree. Without it, the form opens a pre-filled
 * email in the visitor's mail app instead. See README → "Contact form".
 */
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID as string | undefined;

type Status = { kind: 'idle' | 'sending' | 'sent' | 'mailto' | 'error'; message?: string };

export function Contact() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const el = document.getElementById('contact-email-text');
      if (el) window.getSelection()?.selectAllChildren(el);
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!name || !email || !message) {
      setStatus({ kind: 'error', message: 'Please fill in your name, email and message.' });
      return;
    }

    if (FORMSPREE_ID) {
      setStatus({ kind: 'sending' });
      try {
        const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: data,
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setStatus({ kind: 'sent', message: 'Thanks — your message was sent. I’ll reply by email.' });
      } catch {
        setStatus({ kind: 'error', message: `The message couldn’t be sent. Please email me directly at ${profile.email}.` });
      }
      return;
    }

    const body = `${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject || 'Portfolio enquiry')}&body=${encodeURIComponent(body)}`;
    setStatus({
      kind: 'mailto',
      message: `Your mail app should open with this message ready to send. If it doesn’t, email ${profile.email} directly.`,
    });
  }

  const field =
    'w-full rounded-lg border border-line bg-raised/60 px-3 py-2.5 text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none';

  return (
    <Section id="contact" eyebrow="Contact" title="Let’s build something meaningful." intro="I’m always interested in connecting with engineering teams, exploring challenging opportunities and building impactful technology products.">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="panel p-5">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">Email</p>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span id="contact-email-text" className="break-all font-display text-lg text-ink">
                {profile.email}
              </span>
              <button type="button" onClick={copyEmail} className="inline-flex items-center gap-1 rounded-md border border-line px-2 py-1 text-xs text-muted hover:text-accent" aria-live="polite">
                {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="panel flex items-center gap-3 p-4 text-ink hover:border-accent/60">
              <Linkedin size={18} className="text-accent" /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="panel flex items-center gap-3 p-4 text-ink hover:border-accent/60">
              <Github size={18} className="text-accent" /> GitHub
            </a>
          </div>
          <div className="panel space-y-3 p-5 text-sm text-muted">
            <p className="flex items-center gap-2">
              <MapPin size={16} className="text-accent" /> {profile.location}
            </p>
            <p className="flex items-start gap-2">
              <Globe size={16} className="mt-0.5 shrink-0 text-accent" /> Open to relocation: {profile.relocation.join(', ')}
            </p>
            {profile.openToRemote && (
              <p className="flex items-center gap-2">
                <Check size={16} className="text-ok" /> Open to remote opportunities
              </p>
            )}
          </div>
          <a href={profile.resume} target="_blank" rel="noopener" className="btn-primary w-fit">
            <Download size={16} /> Download resume
          </a>
        </div>

        <form className="panel min-w-0 space-y-4 p-6" onSubmit={onSubmit} noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm text-muted" htmlFor="cf-name">
              Name
              <input id="cf-name" name="name" type="text" autoComplete="name" required className={`${field} mt-1`} placeholder="Your name" />
            </label>
            <label className="block text-sm text-muted" htmlFor="cf-email">
              Email
              <input id="cf-email" name="email" type="email" autoComplete="email" required className={`${field} mt-1`} placeholder="you@company.com" />
            </label>
          </div>
          <label className="block text-sm text-muted" htmlFor="cf-subject">
            Subject
            <input id="cf-subject" name="subject" type="text" className={`${field} mt-1`} placeholder="Senior .NET role in Dubai" />
          </label>
          <label className="block text-sm text-muted" htmlFor="cf-message">
            Message
            <textarea id="cf-message" name="message" rows={5} required className={`${field} mt-1 resize-y`} placeholder="Tell me about the role or project" />
          </label>
          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" className="btn-primary" disabled={status.kind === 'sending'}>
              <Mail size={16} /> {status.kind === 'sending' ? 'Sending…' : FORMSPREE_ID ? 'Send message' : 'Compose email'}
            </button>
            {status.message && (
              <p role="status" className={`text-sm ${status.kind === 'error' ? 'text-red-400' : status.kind === 'sent' ? 'text-ok' : 'text-muted'}`}>
                {status.message}
              </p>
            )}
          </div>
        </form>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="gutter border-t border-line/70 py-10" style={{ paddingBottom: 'max(2.5rem, env(safe-area-inset-bottom, 0px))' }}>
      <div className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-4 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.role}
        </p>
        <a href="#top" className="inline-flex items-center gap-1.5 hover:text-accent">
          Back to top <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  );
}
