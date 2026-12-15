import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  BrainCircuit,
  BarChart3,
  CloudCog,
  Code2,
  Coffee,
  Terminal,
  X,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { ROLE_ORDER, ROLE_PROFILES, type RoleId } from '../data/portfolioData';

interface RolePortalModalProps {
  open: boolean;
  activeRole: RoleId;
  onSelectRole: (roleId: RoleId) => void;
  onClose: () => void;
}

const ROLE_ICONS: Record<RoleId, typeof Briefcase> = {
  sde: Code2,
  ds: BrainCircuit,
  da: BarChart3,
  ai: Sparkles,
  devops: CloudCog,
  java: Coffee,
  python: Terminal,
};

export default function RolePortalModal({
  open,
  activeRole,
  onSelectRole,
  onClose,
}: RolePortalModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-lg"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 18 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-cyan-400/35 p-6 shadow-2xl shadow-cyan-950/60 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-cyan-300">
                  <Sparkles className="h-3 w-3" />
                  Multiverse Recruiter Gateway
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  Which Role Are You Exploring Today?
                </h2>
                <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                  Selecting a track tailors Yash&apos;s entire profile, skills, experience highlights,
                  and locks the Resume download strictly to that role&apos;s PDF.
                </p>
              </div>
              <button
                onClick={onClose}
                className="rounded-xl border border-white/10 p-2 text-slate-400 hover:bg-white/10 hover:text-white"
                aria-label="Close Role Gateway"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {ROLE_ORDER.map((id) => {
                const profile = ROLE_PROFILES[id];
                const Icon = ROLE_ICONS[id];
                const isSelected = activeRole === id;

                return (
                  <button
                    key={id}
                    onClick={() => {
                      onSelectRole(id);
                      onClose();
                    }}
                    className={`group flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-all ${
                      isSelected
                        ? 'border-cyan-400 bg-cyan-500/15 shadow-lg shadow-cyan-950/40'
                        : 'border-white/10 bg-slate-950/60 hover:border-cyan-400/45 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-mono text-[10px] text-cyan-300/80">
                          {profile.universeTag}
                        </div>
                        <div className="mt-0.5 font-display text-base font-bold text-white">
                          {profile.title}
                        </div>
                        <p className="mt-1 line-clamp-2 text-[11px] text-slate-400">
                          {profile.focusLine}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-cyan-300" />
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
