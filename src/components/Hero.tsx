import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Download,
  Share2,
  Check,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import {
  PROFILE,
  ROLE_ORDER,
  ROLE_PROFILES,
  type RoleId,
  type RoleProfile,
} from '../data/portfolioData';
import type { DimensionId } from './NeuralBackground';

interface HeroProps {
  repoCount: number;
  activeProfile: RoleProfile;
  onSelectRole: (roleId: RoleId) => void;
  dimension: DimensionId;
}

export default function Hero({
  repoCount,
  activeProfile,
  onSelectRole,
}: HeroProps) {
  const [copiedLink, setCopiedLink] = useState(false);

  const handleCopyShareLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}?role=${activeProfile.id}`;
    await navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <section
      id="top"
      className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-between px-4 pt-28 pb-10 sm:px-6"
    >
      <div className="my-auto grid items-center gap-10 lg:grid-cols-12">
        {/* Left Editorial Column — leaves right cosmos clear for Gargantua Black Hole VFX */}
        <motion.div
          key={activeProfile.id}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-slate-950/55 px-4 py-1.5 backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            <span className="font-mono text-[11px] tracking-wide text-slate-200">
              {activeProfile.universeTag}
            </span>
          </div>

          <h1 className="font-display text-3xl font-bold tracking-tight text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.9)] sm:text-5xl lg:text-[4.5rem] lg:leading-[1.04]">
            {PROFILE.name}
            <span className="mt-1 block font-editorial text-3xl font-normal italic tracking-normal text-sky-200 sm:text-5xl lg:text-[3.85rem]">
              {activeProfile.title}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200/90 drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)] sm:text-lg">
            {activeProfile.objective}
          </p>

          {/* Sleek Perspective Lens Bar */}
          <div className="mt-7">
            <div className="mb-2.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
              <Sparkles className="h-3 w-3 text-sky-300" />
              Select Role Perspective
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ROLE_ORDER.map((roleId) => {
                const prof = ROLE_PROFILES[roleId];
                const isActive = activeProfile.id === roleId;
                return (
                  <button
                    key={roleId}
                    onClick={() => onSelectRole(roleId)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium backdrop-blur-md transition-all duration-300 ${
                      isActive
                        ? 'border-white bg-white text-slate-950 shadow-[0_0_25px_rgba(255,255,255,0.28)]'
                        : 'border-white/15 bg-slate-950/50 text-slate-300 hover:border-white/35 hover:text-white'
                    }`}
                  >
                    {prof.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Role-Locked Resume & Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={activeProfile.resumePath}
              download={activeProfile.resumeDownloadName}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold text-slate-950 shadow-[0_0_32px_rgba(255,255,255,0.25)] transition-all hover:scale-[1.02] hover:bg-sky-100 sm:text-sm"
            >
              <Download className="h-4 w-4" />
              Download {activeProfile.shortName} Resume
            </a>

            <a
              href={activeProfile.resumePath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/55 px-5 py-3 text-xs font-medium text-white backdrop-blur-xl transition-colors hover:border-white/40"
            >
              Preview PDF
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/55 px-4 py-3 font-mono text-[11px] text-slate-300 backdrop-blur-xl transition-colors hover:border-white/35 hover:text-white"
              title="Copy direct shareable URL for this role"
            >
              {copiedLink ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Share2 className="h-3.5 w-3.5 text-sky-300" />
              )}
              {copiedLink ? 'Copied Link' : `?role=${activeProfile.id}`}
            </button>
          </div>

          {/* Minimalist Social Bar */}
          <div className="mt-7 flex flex-wrap items-center gap-5 text-xs text-slate-300/85">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Github className="h-4 w-4" />
              Yash-1407 ({repoCount}+ repos)
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4" />
              {PROFILE.email}
            </a>
          </div>
        </motion.div>

        {/* Right Side: Unobstructed on desktop top so Gargantua shines; compact telemetry card responsive on all devices */}
        <div className="flex flex-col items-stretch lg:col-span-5 lg:items-end lg:justify-end lg:self-end">
          <div className="celestial-glass w-full rounded-3xl p-5 lg:max-w-sm">
            <div className="flex items-center gap-3.5">
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                className="h-12 w-12 rounded-2xl border border-white/20 object-cover"
              />
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky-300">
                  {activeProfile.shortName} Telemetry
                </div>
                <div className="mt-0.5 truncate text-xs text-slate-300">{PROFILE.college}</div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-3.5 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {activeProfile.statHighlights.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-sm font-bold text-white">{stat.value}</div>
                  <div className="truncate font-mono text-[9px] uppercase text-slate-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <div className="mt-8 flex justify-center">
        <a
          href="#multiverse"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/55 px-4 py-1.5 font-mono text-[11px] text-slate-300 backdrop-blur-xl transition-colors hover:border-white/35 hover:text-white"
        >
          <span>Explore 3D Planetary Orrery</span>
          <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
