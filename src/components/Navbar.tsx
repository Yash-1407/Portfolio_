import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Menu, X, Zap, Briefcase } from 'lucide-react';
import type { DimensionId } from './NeuralBackground';
import type { RoleProfile } from '../data/portfolioData';

interface NavbarProps {
  onOpenCommand: () => void;
  onOpenRoleModal: () => void;
  activeProfile: RoleProfile;
  dimension: DimensionId;
  onChangeDimension: (dim: DimensionId) => void;
  superSpace: boolean;
  onToggleSuperSpace: () => void;
}

const NAV_ITEMS = [
  { label: 'Orrery', href: '#multiverse' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Credentials', href: '#certifications' },
  { label: 'Honors', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

const DIMENSIONS: { id: DimensionId; label: string; dot: string }[] = [
  { id: 'prime', label: 'Prime', dot: 'bg-sky-400' },
  { id: 'nebula', label: 'Nebula', dot: 'bg-fuchsia-400' },
  { id: 'cybernova', label: 'Aurora', dot: 'bg-emerald-400' },
  { id: 'supernova', label: 'Nova', dot: 'bg-amber-400' },
];

export default function Navbar({
  onOpenCommand,
  onOpenRoleModal,
  activeProfile,
  dimension,
  onChangeDimension,
  superSpace,
  onToggleSuperSpace,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 sm:px-6">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2 transition-all duration-500 ${
          scrolled
            ? 'celestial-glass'
            : 'border border-white/10 bg-slate-950/35 backdrop-blur-xl'
        }`}
      >
        <a href="#top" className="group flex items-center gap-2.5 pl-1">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 font-display text-xs font-bold text-white transition-transform group-hover:scale-105">
            YW
          </div>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-white sm:inline">
            Yash Waghmare
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          {/* Active Role Pill */}
          <button
            onClick={onOpenRoleModal}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1.5 text-[11px] font-medium text-white transition-all hover:border-white/35 hover:bg-white/15"
            title="Switch Role Perspective"
          >
            <Briefcase className="h-3 w-3 text-sky-300" />
            <span>{activeProfile.shortName}</span>
          </button>

          {/* Minimalist Cosmic Dots */}
          <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-1.5 xl:flex">
            {DIMENSIONS.map((d) => (
              <button
                key={d.id}
                onClick={() => onChangeDimension(d.id)}
                className={`h-2.5 w-2.5 rounded-full transition-all ${d.dot} ${
                  dimension === d.id
                    ? 'scale-125 ring-2 ring-white/70'
                    : 'opacity-45 hover:opacity-90'
                }`}
                title={`${d.label} Atmosphere`}
              />
            ))}
          </div>

          <button
            onClick={onToggleSuperSpace}
            className={`hidden items-center gap-1 rounded-full border px-2.5 py-1.5 text-[11px] transition-all sm:flex ${
              superSpace
                ? 'border-fuchsia-400/70 bg-fuchsia-500/20 text-white'
                : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/30 hover:text-white'
            }`}
            title="Toggle Hyperdrive"
          >
            <Zap className={`h-3.5 w-3.5 ${superSpace ? 'animate-pulse text-amber-300' : ''}`} />
          </button>

          <button
            onClick={onOpenCommand}
            className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-[11px] text-slate-300 transition-colors hover:border-white/30 hover:text-white"
            title="Terminal HUD (Ctrl+K)"
          >
            <Terminal className="h-3.5 w-3.5" />
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-full border border-white/10 p-1.5 text-slate-300 hover:bg-white/10 lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="celestial-glass mx-auto mt-2 max-w-6xl rounded-3xl p-3 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-slate-400">Atmosphere:</span>
                {DIMENSIONS.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => onChangeDimension(d.id)}
                    className={`h-3.5 w-3.5 rounded-full ${d.dot} ${
                      dimension === d.id ? 'ring-2 ring-white' : 'opacity-50'
                    }`}
                    title={d.label}
                  />
                ))}
              </div>
              <button
                onClick={() => {
                  onToggleSuperSpace();
                  setMobileOpen(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-white"
              >
                <Zap className="h-3 w-3 text-amber-300" />
                {superSpace ? 'Hyperdrive ON' : 'Hyperdrive'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
