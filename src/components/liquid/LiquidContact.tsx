import { useState } from 'react';
import { Github, Linkedin, Send } from 'lucide-react';
import { Reveal } from '../Reveal';

type SubmitState = 'idle' | 'sending' | 'success' | 'error';

export function LiquidContact() {
  const [state, setState] = useState<SubmitState>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const website = String(fd.get('website') ?? '').trim();
    if (website) {
      setState('success');
      window.setTimeout(() => {
        form.reset();
        setState('idle');
      }, 2500);
      return;
    }

    const name = String(fd.get('name') ?? '').trim();
    const email = String(fd.get('email') ?? '').trim();
    const inquiryType = String(fd.get('inquiryType') ?? 'project');
    const message = String(fd.get('message') ?? '').trim();

    setErrorMessage(null);
    setState('sending');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, inquiryType, message }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };

      if (!res.ok) {
        setErrorMessage(data.error ?? 'Something went wrong. Please try again.');
        setState('error');
        return;
      }

      setState('success');
      form.reset();
      window.setTimeout(() => setState('idle'), 4000);
    } catch {
      setErrorMessage('Could not send. Check your connection or try again later.');
      setState('error');
    }
  };

  const showForm = state !== 'success';

  return (
    <section id="contact" className="relative w-full py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <Reveal>
          <p className="font-mono text-cyan-neon/80 text-sm tracking-widest uppercase mb-3">Get In Touch</p>
        </Reveal>
        <Reveal delay={50}>
          <h2 className="font-syne font-extrabold text-4xl sm:text-5xl mb-4">
            <span className="text-white">Let&apos;s </span>
            <span className="liquid-gradient">Connect</span>
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="text-white/40 font-mono text-sm mb-10">
            Whether you need a cross-platform engineer or a speaker for your event, I&apos;d love to hear from you.
          </p>
        </Reveal>

        <Reveal>
          <form onSubmit={onSubmit} className="relative glass-strong rounded-3xl p-8 text-left space-y-6">
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-website">Company</label>
              <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <div>
              <label htmlFor="contact-name" className="block font-mono text-xs text-white/40 mb-2">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-mono text-sm focus:outline-none focus:border-cyan-neon/50 transition"
                placeholder="Your name"
                required
                disabled={state === 'sending'}
              />
            </div>
            <div>
              <label htmlFor="contact-email-input" className="block font-mono text-xs text-white/40 mb-2">
                Email
              </label>
              <input
                id="contact-email-input"
                name="email"
                type="email"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-mono text-sm focus:outline-none focus:border-cyan-neon/50 transition"
                placeholder="your@email.com"
                required
                disabled={state === 'sending'}
              />
            </div>
            <div>
              <label htmlFor="contact-type" className="block font-mono text-xs text-white/40 mb-2">
                Inquiry Type
              </label>
              <select
                id="contact-type"
                name="inquiryType"
                className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white font-mono text-sm focus:outline-none focus:border-cyan-neon/50 transition"
                defaultValue="project"
                disabled={state === 'sending'}
              >
                <option value="project">Project Collaboration</option>
                <option value="speaking">Speaking Engagement</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="contact-msg" className="block font-mono text-xs text-white/40 mb-2">
                Message
              </label>
              <textarea
                id="contact-msg"
                name="message"
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-mono text-sm focus:outline-none focus:border-cyan-neon/50 transition resize-none"
                placeholder="Tell me about your project or event..."
                required
                maxLength={5000}
                disabled={state === 'sending'}
              />
            </div>
            {errorMessage && state === 'error' && (
              <p className="text-sm font-mono text-red-400/90" role="alert">
                {errorMessage}
              </p>
            )}
            {showForm ? (
              <button
                type="submit"
                disabled={state === 'sending'}
                className="btn-liquid glass-card rounded-2xl px-8 py-4 font-syne font-bold text-cyan-neon glow-cyan w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none"
              >
                <Send size={18} />
                {state === 'sending' ? 'Sending…' : 'Send Message'}
              </button>
            ) : (
              <div className="text-center py-4">
                <div className="text-3xl mb-2">✨</div>
                <p className="font-syne font-bold text-cyan-neon">Message sent!</p>
                <p className="text-white/40 font-mono text-xs mt-1">I&apos;ll get back to you soon.</p>
              </div>
            )}
          </form>
        </Reveal>

        <div className="flex justify-center gap-4 mt-10">
          <a
            href="https://github.com/violinapopova"
            target="_blank"
            rel="noopener noreferrer"
            className="glass rounded-full w-12 h-12 flex items-center justify-center hover:glow-cyan transition"
            aria-label="GitHub"
          >
            <Github size={20} className="text-cyan-neon" />
          </a>
          <a
            href="https://x.com/PopovaViolina"
            target="_blank"
            rel="noopener noreferrer"
            className="glass rounded-full w-12 h-12 flex items-center justify-center hover:glow-magenta transition"
            aria-label="Twitter"
          >
            <span className="text-cyan-neon font-mono text-xs">𝕏</span>
          </a>
          <a
            href="https://www.linkedin.com/in/violipopova/"
            target="_blank"
            rel="noopener noreferrer"
            className="glass rounded-full w-12 h-12 flex items-center justify-center hover:glow-cyan transition"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} className="text-cyan-neon" />
          </a>
        </div>
      </div>
    </section>
  );
}
