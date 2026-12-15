import { useState, useEffect, useRef, type PointerEvent } from 'react';
import { motion } from 'framer-motion';
import { Code2, BrainCircuit, CloudCog, Sparkles, Orbit, LayoutGrid } from 'lucide-react';
import type { SkillCluster } from '../data/portfolioData';
import TiltCard from './TiltCard';

interface SkillsProps {
  skillClusters: SkillCluster[];
  roleLabel: string;
}

const ICONS = [Code2, BrainCircuit, CloudCog, Sparkles];

const ACCENT_MAP = {
  cyan: {
    border: 'border-cyan-400/30',
    bg: 'bg-cyan-500/10',
    text: 'text-cyan-300',
    pill: 'hover:border-cyan-400/50 hover:bg-cyan-500/15 hover:text-cyan-200',
    glow: 'rgba(56, 189, 248, 0.2)',
    hex: '#38bdf8',
  },
  violet: {
    border: 'border-violet-400/30',
    bg: 'bg-violet-500/10',
    text: 'text-violet-300',
    pill: 'hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-violet-200',
    glow: 'rgba(192, 132, 252, 0.2)',
    hex: '#c084fc',
  },
  emerald: {
    border: 'border-emerald-400/30',
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-300',
    pill: 'hover:border-emerald-400/50 hover:bg-emerald-500/15 hover:text-emerald-200',
    glow: 'rgba(52, 211, 153, 0.2)',
    hex: '#34d399',
  },
  amber: {
    border: 'border-amber-400/30',
    bg: 'bg-amber-500/10',
    text: 'text-amber-300',
    pill: 'hover:border-amber-400/50 hover:bg-amber-500/15 hover:text-amber-200',
    glow: 'rgba(251, 191, 36, 0.18)',
    hex: '#fbbf24',
  },
};

interface ProjectedNode {
  skill: string;
  clusterIdx: number;
  sx: number;
  sy: number;
  z: number;
  scale: number;
  color: string;
}

export default function Skills({ skillClusters, roleLabel }: SkillsProps) {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'matrix' | 'orbital'>('orbital');
  const [selectedPlanet, setSelectedPlanet] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [nodes3D, setNodes3D] = useState<ProjectedNode[]>([]);

  const rotRef = useRef({ yaw: 0.4, pitch: 0.25 });
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0,
  });

  useEffect(() => {
    setActiveFilter('All');
    setSelectedPlanet(0);
    setSelectedSkill(null);
  }, [skillClusters]);

  // Flatten all skills onto a 3D Fibonacci Sphere
  useEffect(() => {
    if (viewMode !== 'orbital') return;

    const allItems = skillClusters.flatMap((cluster, clusterIdx) =>
      cluster.skills.map((skill) => ({
        skill,
        clusterIdx,
        color: ACCENT_MAP[cluster.accent].hex,
      }))
    );

    const N = allItems.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const sphereRadius = window.innerWidth < 480 ? 96 : 135;
    const points3D = allItems.map((item, i) => {
      const y = 1 - (i / Math.max(1, N - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        ...item,
        x: Math.cos(theta) * radiusAtY * sphereRadius,
        y: y * sphereRadius,
        z: Math.sin(theta) * radiusAtY * sphereRadius,
      };
    });

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!dragRef.current.active) {
        rotRef.current.yaw += 0.0045;
      }

      const { yaw, pitch } = rotRef.current;
      const projected = points3D
        .map((p) => {
          const x1 = p.x * Math.cos(yaw) - p.z * Math.sin(yaw);
          const z1 = p.x * Math.sin(yaw) + p.z * Math.cos(yaw);
          const y2 = p.y * Math.cos(pitch) - z1 * Math.sin(pitch);
          const z2 = p.y * Math.sin(pitch) + z1 * Math.cos(pitch);
          const fov = 420;
          const scale = fov / (fov + z2 + 160);
          return {
            skill: p.skill,
            clusterIdx: p.clusterIdx,
            color: p.color,
            sx: x1 * scale,
            sy: y2 * scale,
            z: z2,
            scale,
          };
        })
        .sort((a, b) => b.z - a.z);

      setNodes3D(projected);
    };

    animate();
    return () => cancelAnimationFrame(rafId);
  }, [skillClusters, viewMode]);

  const handleSpherePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragRef.current = { active: true, x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleSpherePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    rotRef.current.yaw += dx * 0.009;
    rotRef.current.pitch = Math.max(-1.1, Math.min(1.1, rotRef.current.pitch + dy * 0.009));
    dragRef.current.x = e.clientX;
    dragRef.current.y = e.clientY;
  };

  const handleSpherePointerUp = () => {
    dragRef.current.active = false;
  };

  const visibleClusters =
    activeFilter === 'All'
      ? skillClusters
      : skillClusters.filter((c) => c.title === activeFilter);

  const activeCluster = skillClusters[selectedPlanet] ?? skillClusters[0];
  const ActiveIcon = ICONS[selectedPlanet % ICONS.length];
  const activeStyles = ACCENT_MAP[activeCluster.accent];

  return (
    <section id="skills" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-400">
            {roleLabel} Arsenal
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Tailored Capabilities &amp;{' '}
            <span className="font-editorial text-4xl font-normal italic text-sky-300 sm:text-5xl">
              Skill Galaxy
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="mr-1 flex rounded-full border border-white/10 bg-slate-900/70 p-1">
            <button
              onClick={() => setViewMode('orbital')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs transition-all ${
                viewMode === 'orbital'
                  ? 'bg-white text-slate-950 font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Orbit className="h-3.5 w-3.5" />
              3D Sphere
            </button>
            <button
              onClick={() => setViewMode('matrix')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs transition-all ${
                viewMode === 'matrix'
                  ? 'bg-white text-slate-950 font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Matrix
            </button>
          </div>

          {viewMode === 'matrix' &&
            ['All', ...skillClusters.map((c) => c.title)].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
                  activeFilter === tab
                    ? 'border border-white/40 bg-white/15 text-white'
                    : 'border border-white/10 bg-slate-900/50 text-slate-400 hover:border-white/20 hover:text-slate-200'
                }`}
              >
                {tab === 'All' ? 'All Systems' : tab.split(' & ')[0]}
              </button>
            ))}
        </div>
      </div>

      {viewMode === 'orbital' ? (
        <div className="celestial-glass grid items-center gap-8 rounded-[2rem] p-6 sm:p-10 lg:grid-cols-12">
          {/* Interactive 3D Fibonacci Hologram Sphere */}
          <div
            onPointerDown={handleSpherePointerDown}
            onPointerMove={handleSpherePointerMove}
            onPointerUp={handleSpherePointerUp}
            className="relative mx-auto flex h-[280px] w-full max-w-[360px] cursor-grab touch-none items-center justify-center overflow-hidden rounded-full border border-white/10 bg-radial from-sky-500/10 via-slate-950/50 to-transparent active:cursor-grabbing sm:h-[340px] lg:col-span-5"
          >
            <div className="pointer-events-none absolute inset-4 rounded-full border border-dashed border-white/10" />
            <div className="pointer-events-none absolute inset-12 rounded-full border border-white/5" />

            {nodes3D.map((node) => {
              const isHighlighted =
                selectedSkill === node.skill || selectedPlanet === node.clusterIdx;
              const opacity = Math.max(0.25, Math.min(1, (node.scale - 0.55) * 1.65));

              return (
                <button
                  key={node.skill}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPlanet(node.clusterIdx);
                    setSelectedSkill(node.skill);
                  }}
                  style={{
                    transform: `translate(${node.sx}px, ${node.sy}px) scale(${node.scale})`,
                    opacity: isHighlighted ? Math.max(0.75, opacity) : opacity * 0.78,
                    borderColor: isHighlighted ? node.color : 'rgba(255,255,255,0.12)',
                  }}
                  className="absolute rounded-full border bg-slate-950/85 px-2.5 py-1 font-mono text-[10px] whitespace-nowrap text-slate-100 shadow-lg backdrop-blur-sm transition-colors hover:border-white hover:text-white"
                >
                  <span
                    className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: node.color }}
                  />
                  {node.skill}
                </button>
              );
            })}

            <div className="pointer-events-none absolute bottom-3 font-mono text-[9px] uppercase tracking-widest text-slate-400">
              Drag 3D Sphere • Click Any Skill
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-3 flex flex-wrap gap-2">
              {skillClusters.map((c, idx) => {
                const Icon = ICONS[idx % ICONS.length];
                const active = selectedPlanet === idx;
                return (
                  <button
                    key={c.title}
                    onClick={() => setSelectedPlanet(idx)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] transition-all ${
                      active
                        ? 'border-white/50 bg-white text-slate-950 font-semibold'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {c.title.split(' & ')[0]}
                  </button>
                );
              })}
            </div>

            <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-sky-300">
              <ActiveIcon className="h-4 w-4" />
              {roleLabel} Telemetry // Sector 0{selectedPlanet + 1}
            </div>
            <h3 className="font-display text-2xl font-bold text-white">{activeCluster.title}</h3>
            <p className="mt-1 text-xs text-slate-400">
              Rotate the 3D hologram sphere or select any skill below to trace its usage.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {activeCluster.skills.map((skill) => {
                const active = selectedSkill === skill;
                return (
                  <motion.button
                    key={skill}
                    onClick={() => setSelectedSkill(active ? null : skill)}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all ${
                      active
                        ? 'border-white bg-white text-slate-950 font-semibold'
                        : `border-white/15 bg-slate-950/70 text-slate-200 ${activeStyles.pill}`
                    }`}
                  >
                    {skill}
                  </motion.button>
                );
              })}
            </div>

            {selectedSkill && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 rounded-2xl border border-white/15 bg-white/[0.04] p-3.5 font-mono text-xs text-sky-200"
              >
                <span className="text-sky-300">RESONANCE LOCKED:</span>{' '}
                <strong>{selectedSkill}</strong> is prioritized in Yash&apos;s {roleLabel} track.{' '}
                <a href="#projects" className="underline hover:text-white">
                  Jump to Builds →
                </a>
              </motion.div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {visibleClusters.map((cluster, idx) => {
            const Icon =
              ICONS[skillClusters.findIndex((c) => c.title === cluster.title) % ICONS.length];
            const styles = ACCENT_MAP[cluster.accent];

            return (
              <motion.div
                key={cluster.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <TiltCard glowColor={styles.glow} className="celestial-glass rounded-3xl p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${styles.border} ${styles.bg} ${styles.text}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {cluster.title}
                      </h3>
                      <p className="font-mono text-[11px] text-slate-400">
                        {cluster.skills.length} core competencies
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cluster.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`cursor-default rounded-full border border-white/10 bg-slate-950/60 px-3 py-1.5 font-mono text-xs text-slate-300 transition-all ${styles.pill}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}
