import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  Orbit,
  Zap,
  MousePointerClick,
  Sparkles,
  Focus,
  Globe2,
} from 'lucide-react';
import { ROLE_ORDER, ROLE_PROFILES, type RoleId } from '../data/portfolioData';
import type { DimensionId } from './NeuralBackground';
import {
  createAtmosphereMaterial,
  createNebulaSkyShader,
  createSolarShader,
  generatePlanetTextures,
  type PlanetStyle,
} from '../utils/cosmicShaders';

interface MultiverseNexusProps {
  activeRole: RoleId;
  onSelectRole: (roleId: RoleId) => void;
  dimension: DimensionId;
  onChangeDimension: (dim: DimensionId) => void;
  superSpace: boolean;
  onToggleSuperSpace: () => void;
}

interface PlanetConfig {
  roleId: RoleId;
  style: PlanetStyle;
  seed: number;
  orbitRadius: number;
  speed: number;
  size: number;
  tilt: number;
  phase: number;
  atmoColor: string;
  highlightProject: string;
  highlightExp: string;
}

const PLANET_CONFIGS: PlanetConfig[] = [
  {
    roleId: 'sde',
    style: 'terran',
    seed: 12,
    orbitRadius: 7.5,
    speed: 0.24,
    size: 0.92,
    tilt: 0.2,
    phase: 0.3,
    atmoColor: '#38bdf8',
    highlightProject: 'CarbonMeterAI (Next.js, Groq Llama 3, IRJMETS Paper)',
    highlightExp: 'Full-Stack & Systems Engineering',
  },
  {
    roleId: 'ds',
    style: 'gas-violet',
    seed: 27,
    orbitRadius: 10.6,
    speed: 0.19,
    size: 1.15,
    tilt: 0.32,
    phase: 1.5,
    atmoColor: '#c084fc',
    highlightProject: 'Credit Card Fraud Detection (ROC-AUC 0.98+, SHAP)',
    highlightExp: 'Mavix Technologies — Data Science Intern',
  },
  {
    roleId: 'da',
    style: 'aurora-emerald',
    seed: 44,
    orbitRadius: 13.6,
    speed: 0.15,
    size: 0.88,
    tilt: -0.18,
    phase: 2.7,
    atmoColor: '#34d399',
    highlightProject: 'Sales & Market Trend BI Dashboard (Power BI / DAX)',
    highlightExp: 'Access Million — Data Analyst Intern (Pune)',
  },
  {
    roleId: 'ai',
    style: 'obsidian-ai',
    seed: 61,
    orbitRadius: 16.8,
    speed: 0.12,
    size: 1.04,
    tilt: 0.25,
    phase: 3.8,
    atmoColor: '#f472b6',
    highlightProject: 'AI Avengers (Multi-Agent LLM Orchestration — MIT Honor)',
    highlightExp: 'Edunet Microsoft Azure — AI & Cloud Intern',
  },
  {
    roleId: 'devops',
    style: 'titan-gold',
    seed: 78,
    orbitRadius: 20.2,
    speed: 0.095,
    size: 1.18,
    tilt: 0.38,
    phase: 4.9,
    atmoColor: '#fbbf24',
    highlightProject: 'Cloud-Deployed Multi-Agent & Vercel/Render Pipelines',
    highlightExp: 'MSSQUARE — DevOps Intern & 3x Azure Certified',
  },
  {
    roleId: 'java',
    style: 'cobalt-ice',
    seed: 95,
    orbitRadius: 23.4,
    speed: 0.075,
    size: 0.96,
    tilt: -0.24,
    phase: 5.8,
    atmoColor: '#818cf8',
    highlightProject: 'Spring Boot, REST APIs & MySQL Query Optimization',
    highlightExp: 'Kiran Academy — FullStack Java Intern',
  },
  {
    roleId: 'python',
    style: 'jade-storm',
    seed: 112,
    orbitRadius: 26.4,
    speed: 0.06,
    size: 0.9,
    tilt: 0.15,
    phase: 1.1,
    atmoColor: '#2dd4bf',
    highlightProject: 'Bynry Backend Case Study & Python ML Pipelines',
    highlightExp: 'Python Automation, ETL & APIs',
  },
];

interface LabelCoord {
  roleId: RoleId;
  x: number;
  y: number;
  visible: boolean;
}

export default function MultiverseNexus({
  activeRole,
  onSelectRole,
  dimension,
  onChangeDimension,
  superSpace,
  onToggleSuperSpace,
}: MultiverseNexusProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeRoleRef = useRef(activeRole);
  const superSpaceRef = useRef(superSpace);
  const onSelectRoleRef = useRef(onSelectRole);

  activeRoleRef.current = activeRole;
  superSpaceRef.current = superSpace;
  onSelectRoleRef.current = onSelectRole;

  const [hoveredRole, setHoveredRole] = useState<RoleId | null>(null);
  const [labels, setLabels] = useState<LabelCoord[]>([]);
  const [focusMode, setFocusMode] = useState<'system' | 'planet'>('system');
  const focusModeRef = useRef<'system' | 'planet'>('system');
  focusModeRef.current = focusMode;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#030611');
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 200);
    const isNarrow = width < 640;
    camera.position.set(0, isNarrow ? 22 : 17, isNarrow ? 45 : 36);

    const renderer = new THREE.WebGLRenderer({
      alpha: false,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setClearColor(0x030611, 1);
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    container.appendChild(renderer.domElement);

    // HDR Bloom Post-Processing
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.65, 0.45, 0.35);
    composer.addPass(bloomPass);

    // Real 3D OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 14;
    controls.maxDistance = 54;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.minPolarAngle = 0.25;

    // Physical Starlight + Nebula Hemisphere Bounce Fill
    const sunLight = new THREE.PointLight('#fffbeb', 4.2, 160, 0.25);
    sunLight.position.set(0, 0, 0);
    scene.add(sunLight);

    const hemiLight = new THREE.HemisphereLight('#bae6fd', '#0f172a', 0.75);
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight('#60a5fa', 0.55);
    rimLight.position.set(-18, 12, -20);
    scene.add(rimLight);

    // Central Solar Plasma Star
    const sunGeo = new THREE.SphereGeometry(2.4, 64, 64);
    const sunMat = createSolarShader();
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    scene.add(sunMesh);

    const sunCoronaGeo = new THREE.SphereGeometry(2.85, 64, 64);
    const sunCoronaMat = createAtmosphereMaterial('#38bdf8', 1.25);
    const sunCorona = new THREE.Mesh(sunCoronaGeo, sunCoronaMat);
    scene.add(sunCorona);

    // Subtle Nebula Sky Dome inside Orrery
    const orrerySkyGeo = new THREE.SphereGeometry(120, 24, 24);
    const orrerySkyMat = createNebulaSkyShader('#38bdf8', '#6366f1');
    scene.add(new THREE.Mesh(orrerySkyGeo, orrerySkyMat));

    // 3D Asteroid & Kuiper Dust Belt (1100 sparkling micro-particles)
    const BELT_COUNT = 1100;
    const beltPos = new Float32Array(BELT_COUNT * 3);
    for (let i = 0; i < BELT_COUNT; i++) {
      const a = Math.random() * Math.PI * 2;
      const rad = 14.6 + Math.random() * 1.4;
      beltPos[i * 3] = Math.cos(a) * rad;
      beltPos[i * 3 + 1] = (Math.random() - 0.5) * 0.45;
      beltPos[i * 3 + 2] = Math.sin(a) * rad;
    }
    const beltGeo = new THREE.BufferGeometry();
    beltGeo.setAttribute('position', new THREE.BufferAttribute(beltPos, 3));
    const beltMat = new THREE.PointsMaterial({
      color: '#cbd5e1',
      size: 0.08,
      transparent: true,
      opacity: 0.55,
    });
    const asteroidBelt = new THREE.Points(beltGeo, beltMat);
    scene.add(asteroidBelt);

    // Build all 7 Photorealistic 3D Planets
    const disposables: { dispose: () => void }[] = [
      sunGeo,
      sunMat,
      sunCoronaGeo,
      sunCoronaMat,
      orrerySkyGeo,
      orrerySkyMat,
      beltGeo,
      beltMat,
    ];

    const planetEntries = PLANET_CONFIGS.map((cfg) => {
      const tex = generatePlanetTextures(cfg.style, cfg.seed);
      disposables.push(tex.map, tex.bumpMap, tex.roughnessMap);
      if (tex.cloudMap) disposables.push(tex.cloudMap);
      if (tex.ringMap) disposables.push(tex.ringMap);

      const pivot = new THREE.Group();
      scene.add(pivot);

      const planetGroup = new THREE.Group();
      planetGroup.position.set(cfg.orbitRadius, 0, 0);
      pivot.add(planetGroup);

      // Orbital path line
      const orbitPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 128; i++) {
        const a = (i / 128) * Math.PI * 2;
        orbitPts.push(new THREE.Vector3(Math.cos(a) * cfg.orbitRadius, 0, Math.sin(a) * cfg.orbitRadius));
      }
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPts);
      const orbitMat = new THREE.LineBasicMaterial({
        color: '#ffffff',
        transparent: true,
        opacity: 0.08,
      });
      const orbitLine = new THREE.LineLoop(orbitGeo, orbitMat);
      scene.add(orbitLine);
      disposables.push(orbitGeo, orbitMat);

      // Main 3D PBR Planet Sphere
      const sphereGeo = new THREE.SphereGeometry(cfg.size, 64, 64);
      const sphereMat = new THREE.MeshStandardMaterial({
        map: tex.map,
        bumpMap: tex.bumpMap,
        bumpScale: 0.04,
        roughnessMap: tex.roughnessMap,
        roughness: 0.85,
        metalness: 0.08,
      });
      const sphere = new THREE.Mesh(sphereGeo, sphereMat);
      sphere.userData = { roleId: cfg.roleId };
      planetGroup.add(sphere);
      disposables.push(sphereGeo, sphereMat);

      // Atmospheric Rayleigh Scattering Halo
      const atmoGeo = new THREE.SphereGeometry(cfg.size * 1.12, 48, 48);
      const atmoMat = createAtmosphereMaterial(cfg.atmoColor, 0.95);
      const atmo = new THREE.Mesh(atmoGeo, atmoMat);
      planetGroup.add(atmo);
      disposables.push(atmoGeo, atmoMat);

      // Rotating 3D Cloud Layer (for Terran & Aurora worlds)
      let cloudMesh: THREE.Mesh | undefined;
      if (tex.cloudMap) {
        const cloudGeo = new THREE.SphereGeometry(cfg.size * 1.03, 48, 48);
        const cloudMat = new THREE.MeshStandardMaterial({
          map: tex.cloudMap,
          transparent: true,
          opacity: 0.82,
          depthWrite: false,
        });
        cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
        planetGroup.add(cloudMesh);
        disposables.push(cloudGeo, cloudMat);
      }

      // 3D Planetary Ring System (Saturn/Cassini style)
      if (tex.ringMap) {
        const ringGeo = new THREE.RingGeometry(cfg.size * 1.38, cfg.size * 2.35, 96);
        // Map radial UV cleanly so ring bands wrap concentrically
        const pos = ringGeo.attributes.position;
        const uv = ringGeo.attributes.uv;
        const v3 = new THREE.Vector3();
        for (let i = 0; i < pos.count; i++) {
          v3.fromBufferAttribute(pos, i);
          const dist = v3.length();
          const t = (dist - cfg.size * 1.38) / (cfg.size * (2.35 - 1.38));
          uv.setXY(i, t, 0.5);
        }
        const ringMat = new THREE.MeshBasicMaterial({
          map: tex.ringMap,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.9,
          depthWrite: false,
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI * 0.5 - cfg.tilt;
        planetGroup.add(ringMesh);
        disposables.push(ringGeo, ringMat);
      }

      // Selection Marker Ring around active planet
      const selGeo = new THREE.RingGeometry(cfg.size * 1.3, cfg.size * 1.37, 64);
      const selMat = new THREE.MeshBasicMaterial({
        color: '#ffffff',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0,
      });
      const selRing = new THREE.Mesh(selGeo, selMat);
      selRing.rotation.x = -Math.PI / 2;
      planetGroup.add(selRing);
      disposables.push(selGeo, selMat);

      // Orbiting Natural Moon for flagship worlds
      let moonPivot: THREE.Group | undefined;
      if (cfg.roleId === 'sde' || cfg.roleId === 'ds' || cfg.roleId === 'devops' || cfg.roleId === 'ai') {
        moonPivot = new THREE.Group();
        const moonGeo = new THREE.SphereGeometry(cfg.size * 0.22, 24, 24);
        const moonMat = new THREE.MeshStandardMaterial({
          color: '#cbd5e1',
          roughness: 0.9,
          metalness: 0.05,
        });
        const moonMesh = new THREE.Mesh(moonGeo, moonMat);
        moonMesh.position.set(cfg.size * 1.75, 0.12, 0);
        moonPivot.add(moonMesh);
        planetGroup.add(moonPivot);
        disposables.push(moonGeo, moonMat);
      }

      return { cfg, planetGroup, sphere, cloudMesh, moonPivot, orbitMat, selMat };
    });

    // Raycasting for 3D Planet Hover & Click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const downPos = { x: 0, y: 0 };

    const updatePointer = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      downPos.x = e.clientX;
      downPos.y = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(
        planetEntries.map((p) => p.sphere),
        false
      );
      setHoveredRole(hits.length > 0 ? (hits[0].object.userData.roleId as RoleId) : null);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return;
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(
        planetEntries.map((p) => p.sphere),
        false
      );
      if (hits.length > 0) {
        const roleId = hits[0].object.userData.roleId as RoleId;
        onSelectRoleRef.current(roleId);
        setFocusMode('planet');
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
      bloomPass.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;
    let simTime = 0;
    const tempV = new THREE.Vector3();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());
      simTime += dt * (superSpaceRef.current ? 3.2 : 1.0);

      sunMat.uniforms.uTime.value = simTime;
      orrerySkyMat.uniforms.uTime.value = simTime;
      sunMesh.rotation.y = simTime * 0.08;
      asteroidBelt.rotation.y = simTime * 0.035;

      const w = container.clientWidth;
      const h = container.clientHeight;
      const nextLabels: LabelCoord[] = [];
      let focusedPlanetPos: THREE.Vector3 | null = null;
      let focusedPlanetSize = 1;

      planetEntries.forEach((entry) => {
        const { cfg, planetGroup, sphere, cloudMesh, moonPivot, orbitMat, selMat } = entry;
        const angle = cfg.phase + simTime * cfg.speed;
        planetGroup.position.set(
          Math.cos(angle) * cfg.orbitRadius,
          Math.sin(angle * 2) * cfg.tilt * 0.9,
          Math.sin(angle) * cfg.orbitRadius
        );

        sphere.rotation.y += dt * 0.38;
        if (cloudMesh) cloudMesh.rotation.y += dt * 0.48;
        if (moonPivot) moonPivot.rotation.y += dt * 1.1;

        const isActive = cfg.roleId === activeRoleRef.current;
        if (isActive) {
          focusedPlanetPos = planetGroup.position.clone();
          focusedPlanetSize = cfg.size;
        }
        orbitMat.opacity = isActive ? 0.38 : 0.08;
        orbitMat.color.set(isActive ? cfg.atmoColor : '#ffffff');
        selMat.opacity = isActive ? 0.85 : 0;

        // Project 3D position to 2D screen badge coordinates
        tempV.copy(planetGroup.position);
        tempV.y += cfg.size + 0.65;
        tempV.project(camera);

        nextLabels.push({
          roleId: cfg.roleId,
          x: (tempV.x * 0.5 + 0.5) * w,
          y: (-tempV.y * 0.5 + 0.5) * h,
          visible: tempV.z < 1 && tempV.z > -1,
        });
      });

      // Smooth CGI Camera Fly-To Planet Close-Up vs System Overview
      if (focusModeRef.current === 'planet' && focusedPlanetPos) {
        const targetVec = focusedPlanetPos as THREE.Vector3;
        controls.target.lerp(targetVec, 0.08);
        const desiredCam = targetVec
          .clone()
          .add(new THREE.Vector3(focusedPlanetSize * 3.4, focusedPlanetSize * 1.6, focusedPlanetSize * 3.6));
        camera.position.lerp(desiredCam, 0.055);
      } else if (focusModeRef.current === 'system') {
        controls.target.lerp(new THREE.Vector3(0, 0, 0), 0.07);
      }

      setLabels(nextLabels);
      controls.update();
      composer.render();
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      disposables.forEach((d) => d.dispose());
      composer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const inspectedPlanet = PLANET_CONFIGS.find((p) => p.roleId === activeRole) ?? PLANET_CONFIGS[0];
  const inspectedProfile = ROLE_PROFILES[activeRole];

  return (
    <section id="multiverse" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"
      >
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-400">
            3D WebGL Planetary Orrery
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Seven Worlds,{' '}
            <span className="font-editorial text-4xl font-normal italic text-sky-300 sm:text-5xl">
              One Engineer
            </span>
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-400">
            Real-time 3D procedural planets lit by an animated solar core. Drag to orbit, scroll
            to zoom, and click any world to lock its career profile &amp; resume.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
          <button
            onClick={() => setFocusMode((m) => (m === 'system' ? 'planet' : 'system'))}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs transition-all ${
              focusMode === 'planet'
                ? 'border-sky-300 bg-sky-400/20 text-white shadow-[0_0_24px_rgba(56,189,248,0.3)]'
                : 'border-white/15 bg-white/5 text-slate-200 hover:border-white/30'
            }`}
          >
            {focusMode === 'planet' ? (
              <>
                <Globe2 className="h-3.5 w-3.5 text-sky-300" />
                System Overview
              </>
            ) : (
              <>
                <Focus className="h-3.5 w-3.5 text-sky-300" />
                Close-Up Planet Orbit
              </>
            )}
          </button>

          <button
            onClick={onToggleSuperSpace}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs transition-all ${
              superSpace
                ? 'border-fuchsia-400/70 bg-fuchsia-500/20 text-white shadow-[0_0_25px_rgba(232,121,249,0.35)]'
                : 'border-white/15 bg-white/5 text-slate-200 hover:border-white/30'
            }`}
          >
            <Zap className={`h-3.5 w-3.5 ${superSpace ? 'animate-pulse text-amber-300' : ''}`} />
            {superSpace ? 'Hyperdrive Active' : 'Engage Hyperdrive'}
          </button>
        </div>
      </motion.div>

      <div className="celestial-glass grid overflow-hidden rounded-[2rem] lg:grid-cols-12">
        {/* Real 3D WebGL Planetary System Viewport */}
        <div
          className={`relative h-[330px] border-b border-white/10 sm:h-[430px] lg:col-span-7 lg:h-[520px] lg:border-r lg:border-b-0 ${
            hoveredRole ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'
          }`}
        >
          <div ref={containerRef} className="h-full w-full" />

          {/* Crisp Floating 3D-Projected Labels */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {labels.map((lbl) => {
              if (!lbl.visible) return null;
              const isSelected = lbl.roleId === activeRole;
              const isHover = lbl.roleId === hoveredRole;
              return (
                <div
                  key={lbl.roleId}
                  style={{
                    transform: `translate(${lbl.x}px, ${lbl.y}px) translate(-50%, -100%)`,
                  }}
                  className={`absolute top-0 left-0 rounded-full px-2.5 py-0.5 font-mono text-[10px] transition-opacity duration-200 ${
                    isSelected
                      ? 'border border-white/50 bg-white/90 font-semibold text-slate-950 shadow-lg'
                      : isHover
                        ? 'border border-sky-300/60 bg-slate-950/90 text-white'
                        : 'border border-white/10 bg-slate-950/65 text-slate-300/85'
                  }`}
                >
                  {ROLE_PROFILES[lbl.roleId].shortName}
                </div>
              );
            })}
          </div>

          <div className="pointer-events-none absolute top-4 left-5 flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/65 px-3 py-1 font-mono text-[10px] text-slate-300 backdrop-blur-md">
            <MousePointerClick className="h-3 w-3 text-sky-300" />
            Drag to orbit • Scroll to zoom • Click any 3D planet
          </div>
        </div>

        {/* Frosted Telemetry Inspector */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky-300">
                {inspectedProfile.universeTag}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-300">
                <Sparkles className="h-3 w-3" />
                Active Track
              </span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold text-white">
              {inspectedProfile.title}
            </h3>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
              {inspectedProfile.objective}
            </p>

            {/* Quick World Selector Pills */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {ROLE_ORDER.map((rId) => {
                const prof = ROLE_PROFILES[rId];
                const isSel = rId === activeRole;
                return (
                  <button
                    key={rId}
                    onClick={() => {
                      onSelectRole(rId);
                      setFocusMode('planet');
                    }}
                    className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-all ${
                      isSel
                        ? 'border-white/50 bg-white text-slate-950'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {prof.shortName}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 space-y-2.5 rounded-2xl border border-white/10 bg-slate-950/55 p-4">
              <div>
                <div className="font-mono text-[10px] uppercase text-slate-400">
                  Signature Project
                </div>
                <div className="mt-0.5 text-xs font-semibold text-white">
                  {inspectedPlanet.highlightProject}
                </div>
              </div>
              <div className="border-t border-white/5 pt-2.5">
                <div className="font-mono text-[10px] uppercase text-slate-400">
                  Core Experience
                </div>
                <div className="mt-0.5 text-xs font-semibold text-sky-200">
                  {inspectedPlanet.highlightExp}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-slate-400">
                <Orbit className="h-3.5 w-3.5 text-sky-300" />
                Cosmic Atmosphere
              </span>
              <div className="flex gap-1.5">
                {(['prime', 'nebula', 'cybernova', 'supernova'] as DimensionId[]).map((dim) => (
                  <button
                    key={dim}
                    onClick={() => onChangeDimension(dim)}
                    className={`h-4 w-4 rounded-full border transition-transform ${
                      dimension === dim
                        ? 'scale-125 border-white'
                        : 'border-white/20 opacity-60 hover:opacity-100'
                    } ${
                      dim === 'prime'
                        ? 'bg-sky-400'
                        : dim === 'nebula'
                          ? 'bg-fuchsia-400'
                          : dim === 'cybernova'
                            ? 'bg-emerald-400'
                            : 'bg-amber-400'
                    }`}
                    title={`Atmosphere: ${dim}`}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={inspectedProfile.resumePath}
                download={inspectedProfile.resumeDownloadName}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-slate-950 transition-all hover:bg-sky-100"
              >
                <Download className="h-3.5 w-3.5" />
                Download {inspectedProfile.shortName} Resume
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-white hover:border-white/30"
              >
                Projects
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
