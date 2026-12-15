import { motion } from 'framer-motion';
import { GraduationCap, Compass, Code2, Layers } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolioData';

export default function AboutEducation() {
  return (
    <section id="about" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-400">
          Identity &amp; Academics
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Engineering at the Intersection of{' '}
          <span className="font-editorial text-4xl font-normal italic text-sky-300 sm:text-5xl">
            Full-Stack &amp; AI
          </span>
        </h2>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Narrative Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="glass-panel rounded-3xl p-7 lg:col-span-5"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-xl bg-violet-500/15 px-3 py-1.5 text-xs font-medium text-violet-300">
            <Compass className="h-4 w-4" />
            Developer Philosophy
          </div>
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            I&apos;m a Computer Science &amp; Engineering undergraduate at{' '}
            <span className="font-semibold text-white">{PROFILE.college}</span> with an{' '}
            <span className="font-semibold text-cyan-300">8.51 GPA</span>. My work bridges
            production web applications, backend systems, machine learning pipelines, and
            cloud-native DevOps automation.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Whether orchestrating multi-agent AI workflows in <strong className="text-slate-200">AI Avengers</strong>,
            tracking emissions in <strong className="text-slate-200">CarbonMeterAI</strong>, or building
            Spring Boot APIs and CI/CD pipelines during my internships in Pune, I focus on shipping
            reliable, user-centric software.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-3.5">
              <Code2 className="mb-2 h-4 w-4 text-cyan-400" />
              <div className="text-xs font-semibold text-white">Full-Stack Craft</div>
              <div className="mt-0.5 text-[11px] text-slate-400">React, Next.js, Java &amp; Node</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-3.5">
              <Layers className="mb-2 h-4 w-4 text-emerald-400" />
              <div className="text-xs font-semibold text-white">AI &amp; MLOps</div>
              <div className="mt-0.5 text-[11px] text-slate-400">Python, Agents, Docker &amp; Azure</div>
            </div>
          </div>
        </motion.div>

        {/* Education Timeline */}
        <div className="space-y-4 lg:col-span-7">
          {EDUCATION.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="glass-panel glass-panel-hover relative rounded-2xl p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">{edu.degree}</h3>
                    <p className="text-sm text-slate-300">{edu.institution}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{edu.location}</p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1">
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
                    {edu.score}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{edu.period}</span>
                </div>
              </div>
              {edu.highlight && (
                <div className="mt-3 border-t border-white/5 pt-3 font-mono text-xs text-cyan-300/90">
                  {edu.highlight}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
