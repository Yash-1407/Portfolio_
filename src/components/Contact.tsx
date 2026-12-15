import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  Send,
  Copy,
  Check,
  Globe,
  MapPin,
  Download,
} from 'lucide-react';
import { PROFILE, type RoleProfile } from '../data/portfolioData';

interface ContactProps {
  activeProfile: RoleProfile;
}

export default function Contact({ activeProfile }: ContactProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `${activeProfile.title} Inquiry from ${name || 'Recruiter'}`
    );
    const body = encodeURIComponent(
      `Hi Yash,\n\nI viewed your ${activeProfile.title} profile.\n\n${message}\n\nBest regards,\n${name}\n${senderEmail}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer id="contact" className="relative z-10 mx-auto max-w-6xl px-4 pt-20 pb-12 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-400">
          Connect &amp; Collaborate
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Let&apos;s Build Something{' '}
          <span className="font-editorial text-4xl font-normal italic text-sky-300 sm:text-5xl">
            Extraordinary
          </span>
        </h2>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Direct Contact Channels */}
        <div className="space-y-4 lg:col-span-5">
          <div className="glass-panel rounded-3xl p-6">
            <h3 className="font-display text-lg font-bold text-white">Direct Channels</h3>
            <p className="mt-1 text-xs text-slate-400">
              Currently aligned to <strong className="text-cyan-300">{activeProfile.title}</strong>.
              Download your role-specific resume below.
            </p>

            <a
              href={activeProfile.resumePath}
              download={activeProfile.resumeDownloadName}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-cyan-400/40 bg-cyan-500/15 py-2.5 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/25"
            >
              <Download className="h-4 w-4" />
              Download {activeProfile.shortName} Resume (PDF)
            </a>

            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/60 p-3.5">
                <div className="flex items-center gap-3 overflow-hidden">
                  <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span className="truncate font-mono text-xs text-slate-200">{PROFILE.email}</span>
                </div>
                <button
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="ml-2 rounded-lg border border-white/10 p-1.5 text-slate-400 hover:border-cyan-400/40 hover:text-cyan-300"
                  title="Copy Email"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/60 p-3.5">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span className="font-mono text-xs text-slate-200">{PROFILE.phone}</span>
                </div>
                <button
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  className="ml-2 rounded-lg border border-white/10 p-1.5 text-slate-400 hover:border-emerald-400/40 hover:text-emerald-300"
                  title="Copy Phone"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-3.5 text-xs text-slate-300">
                <MapPin className="h-4 w-4 shrink-0 text-violet-400" />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-blue-400/40 hover:text-blue-300"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={PROFILE.legacyPortfolioUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-violet-400/40 hover:text-violet-300"
              >
                <Globe className="h-4 w-4" />
                Netlify
              </a>
            </div>
          </div>
        </div>

        {/* Message Composer */}
        <form onSubmit={handleSubmit} className="glass-panel rounded-3xl p-6 sm:p-7 lg:col-span-7">
          <h3 className="font-display text-lg font-bold text-white">Send a Quick Message</h3>
          <p className="mt-1 text-xs text-slate-400">
            Compose your message below — it opens directly in your email client pre-addressed to Yash.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-[11px] text-slate-400">Your Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400/50 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[11px] text-slate-400">Your Email</label>
              <input
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="alex@company.com"
                className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400/50 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block font-mono text-[11px] text-slate-400">Message</label>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Hi Yash, I'd love to connect regarding a software engineering / AI opportunity..."
              className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400/50 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:brightness-110"
          >
            <Send className="h-4 w-4" />
            Transmit Message
          </button>
        </form>
      </div>

      <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 font-mono text-xs text-slate-500 sm:flex-row">
        <span>© {new Date().getFullYear()} Yash Waghmare. Engineered with React, TypeScript &amp; Tailwind.</span>
        <span>Press Ctrl+K anytime to open Neural HUD</span>
      </div>
    </footer>
  );
}
