import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

interface CertificationsProps {
  certOrder: string[];
  roleLabel: string;
}

const CERT_CATEGORIES = ['All', 'AI & ML', 'Cloud & Azure', 'Full Stack', 'IT & Systems'] as const;

export default function Certifications({ certOrder, roleLabel }: CertificationsProps) {
  const [filter, setFilter] = useState<(typeof CERT_CATEGORIES)[number]>('All');

  const orderedCerts = [...CERTIFICATIONS].sort((a, b) => {
    const idxA = certOrder.indexOf(a.id);
    const idxB = certOrder.indexOf(b.id);
    return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
  });

  const items =
    filter === 'All' ? orderedCerts : orderedCerts.filter((c) => c.category === filter);

  return (
    <section id="certifications" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-400">
            Verified Credentials • {roleLabel}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Certifications &amp;{' '}
            <span className="font-editorial text-4xl font-normal italic text-sky-300 sm:text-5xl">
              Cloud Badges
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {CERT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-xl px-3.5 py-1.5 font-mono text-xs transition-all ${
                filter === cat
                  ? 'border border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                  : 'border border-white/10 bg-slate-900/50 text-slate-400 hover:border-white/20 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((cert, index) => (
          <motion.div
            key={cert.id}
            layout
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
            className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
                  <Award className="h-5 w-5" />
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-[10px] text-cyan-300">
                  <ShieldCheck className="h-3 w-3" />
                  {cert.category}
                </span>
              </div>

              <h3 className="mt-4 font-display text-base font-bold leading-snug text-white">
                {cert.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-violet-300">{cert.issuer}</p>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">{cert.description}</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/5 pt-3">
              {cert.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-white/10 bg-slate-950/60 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
