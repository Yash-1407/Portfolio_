import { useState, useEffect } from 'react';

const SECTORS = [
  { id: 'top', code: '00', name: 'Origin' },
  { id: 'multiverse', code: '01', name: 'Orrery' },
  { id: 'about', code: '02', name: 'Academics' },
  { id: 'skills', code: '03', name: 'Galaxy' },
  { id: 'experience', code: '04', name: 'Timeline' },
  { id: 'projects', code: '05', name: 'Builds' },
  { id: 'certifications', code: '06', name: 'Vault' },
  { id: 'achievements', code: '07', name: 'Honors' },
  { id: 'contact', code: '08', name: 'Contact' },
];

export default function StarMapNav() {
  const [activeId, setActiveId] = useState('top');

  useEffect(() => {
    const onScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (let i = SECTORS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTORS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(SECTORS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <aside
      aria-label="Cosmic Sector Star Map"
      className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
    >
      <div className="mb-1 font-mono text-[9px] uppercase tracking-[0.22em] text-cyan-400/70">
        STAR_MAP
      </div>
      {SECTORS.map((sec) => {
        const active = activeId === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className="group flex items-center gap-2.5"
          >
            <span
              className={`font-mono text-[10px] transition-all duration-200 ${
                active
                  ? 'translate-x-0 text-cyan-300 opacity-100'
                  : 'translate-x-2 text-slate-400 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
              }`}
            >
              {sec.code} {sec.name}
            </span>
            <span
              className={`relative flex h-2.5 w-2.5 items-center justify-center rounded-full border transition-all duration-300 ${
                active
                  ? 'scale-125 border-cyan-300 bg-cyan-400 shadow-[0_0_10px_#22d3ee]'
                  : 'border-slate-600 bg-slate-900 group-hover:border-cyan-400/60'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
