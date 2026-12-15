import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, Layers, ShieldCheck } from 'lucide-react';
import {
  EXPERIENCES,
  EARLIER_INTERNSHIP_PROGRAMS,
  type RoleId,
} from '../data/portfolioData';

interface ExperienceProps {
  activeRole: RoleId;
  experienceOrder: string[];
  roleLabel: string;
}

export default function Experience({ activeRole, experienceOrder, roleLabel }: ExperienceProps) {
  const orderedExperiences = [...EXPERIENCES].sort((a, b) => {
    const idxA = experienceOrder.indexOf(a.id);
    const idxB = experienceOrder.indexOf(b.id);
    return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
  });

  return (
    <section id="experience" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-400">
          Field Experience • {roleLabel} Priority
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Industry Internships &amp;{' '}
          <span className="font-editorial text-4xl font-normal italic text-sky-300 sm:text-5xl">
            Engineering Roles
          </span>
        </h2>
      </motion.div>

      <div className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-5 before:hidden before:w-px before:bg-gradient-to-b before:from-cyan-400/60 before:via-violet-500/40 before:to-transparent md:before:block">
        {orderedExperiences.map((exp, index) => {
          const bullets = exp.roleBullets?.[activeRole] ?? exp.bullets;

          return (
            <motion.div
              key={exp.id}
              layout
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative md:pl-14"
            >
              <div className="absolute top-6 left-2.5 hidden h-5 w-5 items-center justify-center rounded-full border border-cyan-400 bg-slate-950 shadow-[0_0_12px_rgba(34,211,238,0.5)] md:flex">
                <div className="h-2 w-2 rounded-full bg-cyan-400" />
              </div>

              <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 font-mono text-[11px] text-violet-300">
                        <Briefcase className="h-3 w-3" />
                        {exp.domain}
                      </span>
                      {index === 0 && (
                        <span className="rounded-full border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[10px] text-cyan-200">
                          Top Match for {roleLabel}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                      {exp.role}
                    </h3>
                    <p className="text-base font-medium text-cyan-300">{exp.company}</p>
                  </div>

                  <div className="flex flex-col items-start gap-1.5 text-xs text-slate-300 sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-950/60 px-3 py-1 font-mono">
                      <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                      {exp.mode}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-white/5 pt-4">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {exp.credentialNote && (
                  <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-2.5 font-mono text-[11px] text-emerald-200">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{exp.credentialNote}</span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="glass-panel mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5"
      >
        <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
          <Layers className="h-4 w-4 text-cyan-400" />
          Additional Virtual &amp; Technical Internship Programs:
        </div>
        <div className="flex flex-wrap gap-2">
          {EARLIER_INTERNSHIP_PROGRAMS.map((prog) => (
            <span
              key={prog}
              className="rounded-xl border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-200"
            >
              {prog}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
