import { useEffect, useRef } from 'react';

interface WaveRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  lineWidth: number;
  hue: 'primary' | 'secondary';
}

interface TrailDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  radius: number;
}

export default function CursorVFX() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const pos = { x: -200, y: -200 };
    const ring = { x: -200, y: -200 };
    const lastWavePos = { x: -999, y: -999 };
    let holding = false;

    const waves: WaveRing[] = [];
    const trail: TrailDot[] = [];

    const getPaletteRgb = () => {
      const dim = document.documentElement.querySelector('[data-dimension]')?.getAttribute('data-dimension') || 'prime';
      if (dim === 'nebula') return { p: '232, 121, 249', s: '168, 85, 247' };
      if (dim === 'cybernova') return { p: '52, 211, 153', s: '45, 212, 191' };
      if (dim === 'supernova') return { p: '251, 191, 36', s: '251, 113, 133' };
      return { p: '56, 189, 248', s: '129, 140, 248' };
    };

    const spawnWave = (x: number, y: number, maxRadius = 110, alpha = 0.42, lineWidth = 1.4, hue: 'primary' | 'secondary' = 'primary') => {
      waves.push({ x, y, radius: 6, maxRadius, alpha, lineWidth, hue });
      if (waves.length > 36) waves.shift();
    };

    const onPointerMove = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;

      const dist = Math.hypot(e.clientX - lastWavePos.x, e.clientY - lastWavePos.y);
      if (dist > 34) {
        lastWavePos.x = e.clientX;
        lastWavePos.y = e.clientY;
        spawnWave(e.clientX, e.clientY, isCoarse ? 85 : 115, 0.34, 1.25, waves.length % 2 === 0 ? 'primary' : 'secondary');

        for (let i = 0; i < 2; i++) {
          trail.push({
            x: e.clientX + (Math.random() - 0.5) * 8,
            y: e.clientY + (Math.random() - 0.5) * 8,
            vx: (Math.random() - 0.5) * 0.8,
            vy: (Math.random() - 0.5) * 0.8,
            life: 1,
            radius: Math.random() * 1.8 + 0.9,
          });
        }
        if (trail.length > 50) trail.splice(0, trail.length - 50);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('button, a, input, textarea, form')) return;
      holding = true;
      pos.x = e.clientX;
      pos.y = e.clientY;
      spawnWave(e.clientX, e.clientY, 150, 0.55, 1.6, 'primary');
    };

    const onPointerUp = (e: PointerEvent) => {
      if (holding) {
        spawnWave(e.clientX, e.clientY, 260, 0.78, 2.2, 'secondary');
        spawnWave(e.clientX, e.clientY, 180, 0.6, 1.4, 'primary');
      }
      holding = false;
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const loop = () => {
      rafId = requestAnimationFrame(loop);
      ctx.clearRect(0, 0, width, height);

      const pal = getPaletteRgb();

      // Update & draw expanding spacetime ripples
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        w.radius += (w.maxRadius - w.radius) * 0.065 + 1.1;
        w.alpha *= 0.945;

        const rgb = w.hue === 'primary' ? pal.p : pal.s;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${rgb}, ${w.alpha})`;
        ctx.lineWidth = w.lineWidth;
        ctx.stroke();

        if (w.radius >= w.maxRadius || w.alpha <= 0.015) {
          waves.splice(i, 1);
        }
      }

      // Update & draw luminous wake particles
      for (let i = trail.length - 1; i >= 0; i--) {
        const t = trail[i];
        t.x += t.vx;
        t.y += t.vy;
        t.life -= 0.028;

        if (t.life <= 0) {
          trail.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(t.x, t.y, t.radius * t.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${pal.p}, ${t.life * 0.65})`;
        ctx.fill();
      }

      if (!isCoarse) {
        ring.x += (pos.x - ring.x) * 0.18;
        ring.y += (pos.y - ring.y) * 0.18;

        if (glowRef.current) {
          glowRef.current.style.transform = `translate3d(${pos.x - 160}px, ${pos.y - 160}px, 0)`;
        }
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${ring.x - 16}px, ${ring.y - 16}px, 0)`;
        }
      }
    };

    loop();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <>
      {/* Interactive Mouse & Touch Moving Waves Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 h-full w-full"
      />

      {/* Subtle 70mm optical film grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 opacity-[0.025]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.45) 0.5px, transparent 0.5px)',
          backgroundSize: '3px 3px',
        }}
      />

      {/* Ambient luminous cursor aura (desktop) */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-10 hidden h-80 w-80 rounded-full opacity-50 blur-3xl transition-opacity duration-300 md:block"
        style={{
          background:
            'radial-gradient(circle, var(--aura-glow) 0%, rgba(0,0,0,0) 70%)',
        }}
      />

      {/* Precision celestial micro-ring (desktop) */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden h-8 w-8 rounded-full border border-white/25 mix-blend-screen md:block"
      />
    </>
  );
}
