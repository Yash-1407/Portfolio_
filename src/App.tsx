import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Orbit, Zap } from 'lucide-react';
import NeuralBackground, { type DimensionId } from './components/NeuralBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MultiverseNexus from './components/MultiverseNexus';
import AboutEducation from './components/AboutEducation';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import CommandPalette from './components/CommandPalette';
import YashAI from './components/YashAI';
import StarMapNav from './components/StarMapNav';
import RolePortalModal from './components/RolePortalModal';
import CursorVFX from './components/CursorVFX';
import {
  FALLBACK_GITHUB_REPOS,
  ROLE_PROFILES,
  type GitHubRepo,
  type RoleId,
} from './data/portfolioData';

const DIMENSION_LABELS: Record<DimensionId, string> = {
  prime: 'Prime Singularity',
  nebula: 'Nebula Multiverse',
  cybernova: 'Quantum Aurora',
  supernova: 'Supernova Corona',
};

function getInitialRoleFromURL(): RoleId {
  if (typeof window === 'undefined') return 'sde';
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('role')?.toLowerCase() as RoleId | undefined;
  if (raw && raw in ROLE_PROFILES) {
    return raw;
  }
  return 'sde';
}

export default function App() {
  const initialRole = getInitialRoleFromURL();
  const [activeRole, setActiveRole] = useState<RoleId>(initialRole);
  // Never block first impression with a modal — visitors open straight into the 3D cosmos!
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [dimension, setDimension] = useState<DimensionId>(ROLE_PROFILES[initialRole].dimension);
  const [warping, setWarping] = useState(false);
  const [superSpace, setSuperSpace] = useState(false);
  const [dimensionToast, setDimensionToast] = useState<string | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>(FALLBACK_GITHUB_REPOS);
  const [repoCount, setRepoCount] = useState(27);
  const [loadingRepos, setLoadingRepos] = useState(true);
  const [isLiveGithub, setIsLiveGithub] = useState(false);

  const activeProfile = ROLE_PROFILES[activeRole];

  const triggerToast = (msg: string) => {
    setDimensionToast(msg);
    setTimeout(() => setDimensionToast(null), 2400);
  };

  const handleSelectRole = (nextRole: RoleId) => {
    const targetProfile = ROLE_PROFILES[nextRole];
    setActiveRole(nextRole);
    setWarping(true);
    setDimension(targetProfile.dimension);

    const url = new URL(window.location.href);
    url.searchParams.set('role', nextRole);
    window.history.replaceState({}, '', url.toString());

    triggerToast(`${targetProfile.title}`);
    setTimeout(() => setWarping(false), 900);
  };

  const handleDimensionChange = (nextDim: DimensionId) => {
    if (nextDim === dimension) return;
    setWarping(true);
    setDimension(nextDim);
    triggerToast(DIMENSION_LABELS[nextDim]);
    setTimeout(() => setWarping(false), 900);
  };

  const handleToggleSuperSpace = () => {
    setSuperSpace((prev) => {
      const next = !prev;
      triggerToast(next ? 'Hyperdrive Engaged' : 'Cruise Velocity');
      return next;
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    let active = true;

    async function syncGitHub() {
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch('https://api.github.com/users/Yash-1407'),
          fetch('https://api.github.com/users/Yash-1407/repos?per_page=100&sort=updated'),
        ]);

        if (!active) return;

        if (profileRes.ok) {
          const profileData = await profileRes.json();
          if (typeof profileData.public_repos === 'number') {
            setRepoCount(profileData.public_repos);
          }
        }

        if (reposRes.ok) {
          const repoData: GitHubRepo[] = await reposRes.json();
          if (Array.isArray(repoData) && repoData.length > 0) {
            setRepos(repoData);
            setIsLiveGithub(true);
          }
        }
      } catch {
        // Fallback snapshot already loaded
      } finally {
        if (active) setLoadingRepos(false);
      }
    }

    syncGitHub();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div data-dimension={dimension} className="relative min-h-screen bg-[#02040a] text-slate-100">
      <NeuralBackground dimension={dimension} warping={warping} superSpace={superSpace} />
      <CursorVFX />
      <Navbar
        onOpenCommand={() => setCommandOpen(true)}
        onOpenRoleModal={() => setRoleModalOpen(true)}
        activeProfile={activeProfile}
        dimension={dimension}
        onChangeDimension={handleDimensionChange}
        superSpace={superSpace}
        onToggleSuperSpace={handleToggleSuperSpace}
      />
      <StarMapNav />

      {/* Subtle Gravitational Rift Pulse on Reality Jump */}
      {warping && (
        <div className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center overflow-hidden">
          <div className="animate-dimensional-rift h-80 w-80 rounded-full border border-white/30 bg-radial from-white/15 via-sky-400/10 to-transparent" />
        </div>
      )}

      {/* Minimalist HUD Toast */}
      <AnimatePresence>
        {dimensionToast && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="celestial-glass fixed top-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs text-white"
          >
            {superSpace ? (
              <Zap className="h-3.5 w-3.5 text-amber-300" />
            ) : (
              <Orbit className="h-3.5 w-3.5 animate-spin text-sky-300" />
            )}
            <span>{dimensionToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <Hero
          repoCount={repoCount}
          activeProfile={activeProfile}
          onSelectRole={handleSelectRole}
          dimension={dimension}
        />
        <MultiverseNexus
          activeRole={activeRole}
          onSelectRole={handleSelectRole}
          dimension={dimension}
          onChangeDimension={handleDimensionChange}
          superSpace={superSpace}
          onToggleSuperSpace={handleToggleSuperSpace}
        />
        <AboutEducation />
        <Skills skillClusters={activeProfile.skillClusters} roleLabel={activeProfile.shortName} />
        <Experience
          activeRole={activeRole}
          experienceOrder={activeProfile.experienceOrder}
          roleLabel={activeProfile.shortName}
        />
        <Projects
          repos={repos}
          loadingRepos={loadingRepos}
          isLiveGithub={isLiveGithub}
          projectOrder={activeProfile.projectOrder}
          roleLabel={activeProfile.shortName}
        />
        <Certifications
          certOrder={activeProfile.certOrder}
          roleLabel={activeProfile.shortName}
        />
        <Achievements />
      </main>

      <Contact activeProfile={activeProfile} />
      <RolePortalModal
        open={roleModalOpen}
        activeRole={activeRole}
        onSelectRole={handleSelectRole}
        onClose={() => setRoleModalOpen(false)}
      />
      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
      <YashAI activeProfile={activeProfile} onSelectRole={handleSelectRole} />
    </div>
  );
}
