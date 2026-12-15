import { motion } from 'framer-motion';
import { Trophy, Users, Medal, Rocket } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

const ICON_MAP = {
  trophy: Trophy,
  users: Users,
  medal: Medal,
  rocket: Rocket,
};

const COLOR_MAP = {
  cyan: {
    icon: 'border-cyan-400/30 bg-cyan-500/10 text-cyan-300',
    badge: 'border-cyan-400/25 bg-cyan-500/10 text-cyan-300',
  },
  violet: {
    icon: 'border-violet-400/30 bg-violet-500/10 text-violet-300',
    badge: 'border-violet-400/25 bg-violet-500/10 text-violet-300',
  },
  emerald: {
    icon: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300',
    badge: 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300',
  },
  amber: {
    icon: 'border-amber-400/30 bg-amber-500/10 text-amber-300',
    badge: 'border-amber-400/25 bg-amber-500/10 text-amber-300',
  },
};

export default function Achievements() {
  return (
    <section id="achievements" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-400">
          Honors &amp; Leadership
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Awards, Leadership &amp;{' '}
          <span className="font-editorial text-4xl font-normal italic text-sky-300 sm:text-5xl">
            Impact
          </span>
        </h2>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2">
        {ACHIEVEMENTS.map((group, idx) => {
          const Icon = ICON_MAP[group.icon];
          const colors = COLOR_MAP[group.accent];

          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-panel glass-panel-hover rounded-3xl p-6"
            >
              <div className="mb-5 flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border ${colors.icon}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">{group.title}</h3>
              </div>

              <div className="space-y-3">
                {group.items.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/8 bg-slate-950/55 p-4 transition-colors hover:border-white/15"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-sm font-semibold text-slate-100">
                        {item.title}
                      </h4>
                      {item.badge && (
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${colors.badge}`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.detail}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
