import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Sparkles,
  GitFork,
  Star,
  RefreshCw,
  FolderGit2,
  Maximize2,
  X,
  CheckCircle2,
} from 'lucide-react';
import { PROJECTS, type GitHubRepo, type ProjectItem } from '../data/portfolioData';
import TiltCard from './TiltCard';

interface ProjectsProps {
  repos: GitHubRepo[];
  loadingRepos: boolean;
  isLiveGithub: boolean;
  projectOrder: string[];
  roleLabel: string;
}

const CATEGORIES = [
  'All',
  'Full Stack',
  'AI & ML',
  'Data Science',
  'Business Intelligence',
  'Backend & Cloud',
] as const;

const ACCENT_BORDER = {
  cyan: 'hover:border-cyan-400/50',
  violet: 'hover:border-violet-400/50',
  emerald: 'hover:border-emerald-400/50',
  amber: 'hover:border-amber-400/50',
};

const ACCENT_BADGE = {
  cyan: 'border-cyan-400/30 bg-cyan-500/10 text-cyan-300',
  violet: 'border-violet-400/30 bg-violet-500/10 text-violet-300',
  emerald: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300',
  amber: 'border-amber-400/30 bg-amber-500/10 text-amber-300',
};

export default function Projects({
  repos,
  loadingRepos,
  isLiveGithub,
  projectOrder,
  roleLabel,
}: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [showAllRepos, setShowAllRepos] = useState(false);
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);

  const orderedProjects = [...PROJECTS].sort((a, b) => {
    const idxA = projectOrder.indexOf(a.id);
    const idxB = projectOrder.indexOf(b.id);
    return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
  });

  const filteredProjects =
    selectedCategory === 'All'
      ? orderedProjects
      : orderedProjects.filter((p) => p.category === selectedCategory);

  const displayedRepos = showAllRepos ? repos.slice(0, 12) : repos.slice(0, 6);

  return (
    <section id="projects" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-400">
            Engineered Builds • {roleLabel} Priority
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Featured Projects &amp;{' '}
            <span className="font-editorial text-4xl font-normal italic text-sky-300 sm:text-5xl">
              Live Deployments
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-3.5 py-1.5 font-mono text-xs transition-all ${
                selectedCategory === cat
                  ? 'border border-cyan-400/50 bg-cyan-500/20 text-cyan-200 shadow-sm shadow-cyan-500/20'
                  : 'border border-white/10 bg-slate-900/50 text-slate-400 hover:border-white/20 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured & Curated Projects Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <TiltCard
              className={`glass-panel flex h-full flex-col justify-between rounded-3xl p-6 ${ACCENT_BORDER[project.accent]}`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] ${ACCENT_BADGE[project.accent]}`}
                  >
                    <Sparkles className="h-3 w-3" />
                    {project.category}
                  </span>
                  <button
                    onClick={() => setInspectedProject(project)}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                    title="Inspect Blueprint"
                  >
                    <Maximize2 className="h-3 w-3" />
                    Inspect
                  </button>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-white">{project.title}</h3>
                <p className="mt-1 text-xs font-medium text-cyan-300/90">{project.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.description}</p>

                <ul className="mt-4 space-y-1.5">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-400">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/5 pt-4">
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-white/10 bg-slate-950/60 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Source Code
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500/80 to-violet-600/80 px-3.5 py-2 text-xs font-semibold text-white transition-all hover:brightness-110"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      {/* Cosmic Blueprint Modal */}
      <AnimatePresence>
        {inspectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel w-full max-w-xl rounded-3xl border border-cyan-400/35 p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] ${ACCENT_BADGE[inspectedProject.accent]}`}
                  >
                    <Sparkles className="h-3 w-3" />
                    {inspectedProject.category} • {inspectedProject.origin}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white">
                    {inspectedProject.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-cyan-300">
                    {inspectedProject.subtitle}
                  </p>
                </div>
                <button
                  onClick={() => setInspectedProject(null)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {inspectedProject.description}
              </p>

              <div className="mt-5 space-y-2 rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                  Architecture &amp; Key Highlights
                </div>
                {inspectedProject.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {inspectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-4">
                <a
                  href={inspectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-white hover:border-cyan-400/50"
                >
                  <Github className="h-4 w-4" />
                  Open Repository
                </a>
                {inspectedProject.liveUrl && (
                  <a
                    href={inspectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white hover:brightness-110"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Launch Live Deployment
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live GitHub Repository Feed */}
      <div className="mt-16">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
              <FolderGit2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Live GitHub Repository Stream
              </h3>
              <p className="flex items-center gap-2 font-mono text-xs text-slate-400">
                {loadingRepos ? (
                  <>
                    <RefreshCw className="h-3 w-3 animate-spin text-cyan-400" />
                    Syncing with api.github.com/users/Yash-1407...
                  </>
                ) : (
                  <>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isLiveGithub ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-amber-400'
                      }`}
                    />
                    {isLiveGithub
                      ? `Live synced from GitHub (${repos.length} public repos)`
                      : 'Snapshot synced from GitHub Yash-1407'}
                  </>
                )}
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowAllRepos((v) => !v)}
            className="rounded-xl border border-white/10 bg-slate-900/70 px-4 py-2 font-mono text-xs text-cyan-300 transition-colors hover:border-cyan-400/40"
          >
            {showAllRepos ? 'Show Top 6' : `View More (${Math.min(12, repos.length)})`}
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {displayedRepos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-sm font-semibold text-cyan-300 group-hover:text-cyan-200">
                    {repo.name}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-colors group-hover:text-cyan-300" />
                </div>
                <p className="mt-2 line-clamp-2 text-xs text-slate-400">
                  {repo.description || 'Repository under Yash-1407 engineering workspace.'}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3 font-mono text-[11px] text-slate-400">
                <span className="text-violet-300">{repo.language || 'Multi-Stack'}</span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3 w-3 text-amber-400" />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="h-3 w-3 text-cyan-400" />
                    {repo.forks_count}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
