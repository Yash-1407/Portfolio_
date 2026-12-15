import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {
  createAccretionDiskShader,
  createAtmosphereMaterial,
  createNebulaSkyShader,
} from '../utils/cosmicShaders';

export type DimensionId = 'prime' | 'nebula' | 'cybernova' | 'supernova';

interface NeuralBackgroundProps {
  dimension: DimensionId;
  warping: boolean;
  superSpace: boolean;
}

const DIMENSION_COLORS: Record<
  DimensionId,
  {
    core: string;
    inner: string;
    outer: string;
    halo: string;
    nebula1: string;
    nebula2: string;
  }
> = {
  prime: {
    core: '#fff7ed',
    inner: '#38bdf8',
    outer: '#4338ca',
    halo: '#7dd3fc',
    nebula1: 'bg-sky-500/10',
    nebula2: 'bg-indigo-600/12',
  },
  nebula: {
    core: '#fdf4ff',
    inner: '#e879f9',
    outer: '#6d28d9',
    halo: '#f0abfc',
    nebula1: 'bg-fuchsia-500/12',
    nebula2: 'bg-purple-700/14',
  },
  cybernova: {
    core: '#ecfdf5',
    inner: '#34d399',
    outer: '#0f766e',
    halo: '#6ee7b7',
    nebula1: 'bg-emerald-500/12',
    nebula2: 'bg-teal-600/12',
  },
  supernova: {
    core: '#fffbeb',
    inner: '#fbbf24',
    outer: '#be123c',
    halo: '#fde68a',
    nebula1: 'bg-amber-500/12',
    nebula2: 'bg-rose-600/12',
  },
};

function createStarTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.2, 'rgba(255, 255, 255, 0.9)');
  grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.18)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function NeuralBackground({
  dimension,
  warping,
  superSpace,
}: NeuralBackgroundProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const warpingRef = useRef(warping);
  const superSpaceRef = useRef(superSpace);
  const dimensionRef = useRef(dimension);

  warpingRef.current = warping;
  superSpaceRef.current = superSpace;
  dimensionRef.current = dimension;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 350);
    camera.position.set(0, 2.2, 26);

    const renderer = new THREE.WebGLRenderer({
      alpha: false,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setClearColor(0x02040a, 1);
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Post-processing HDR Bloom for genuine optical VFX glow
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.72, // strength
      0.55, // radius
      0.22  // threshold
    );
    composer.addPass(bloomPass);

    const starTex = createStarTexture();

    // 0. JWST-style Volumetric GLSL Nebula Sky Dome
    const initialPal = DIMENSION_COLORS[dimensionRef.current];
    const skyGeo = new THREE.SphereGeometry(240, 32, 32);
    const skyMat = createNebulaSkyShader(initialPal.inner, initialPal.outer);
    const skyMesh = new THREE.Mesh(skyGeo, skyMat);
    scene.add(skyMesh);

    // 1. Deep-Space Multi-Temperature Starfield (adaptive count for mobile/PC)
    const isSmallScreen = width < 768;
    const STAR_COUNT = isSmallScreen ? 1600 : 3200;
    const starPositions = new Float32Array(STAR_COUNT * 3);
    const starColors = new Float32Array(STAR_COUNT * 3);
    const temps = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#bae6fd'),
      new THREE.Color('#fde68a'),
      new THREE.Color('#e9d5ff'),
    ];

    for (let i = 0; i < STAR_COUNT; i++) {
      const i3 = i * 3;
      starPositions[i3] = (Math.random() - 0.5) * 200;
      starPositions[i3 + 1] = (Math.random() - 0.5) * 130;
      starPositions[i3 + 2] = (Math.random() - 0.5) * 220 - 30;
      const c = temps[i % temps.length];
      starColors[i3] = c.r;
      starColors[i3 + 1] = c.g;
      starColors[i3 + 2] = c.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.65,
      map: starTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // 2. Photorealistic GLSL Gargantua Black Hole Assembly (responsive framing)
    const gargantua = new THREE.Group();
    const baseGx = isSmallScreen ? 1.8 : 8.2;
    const baseGy = isSmallScreen ? 3.8 : 0.8;
    const baseGz = isSmallScreen ? -14 : -8;
    gargantua.position.set(baseGx, baseGy, baseGz);
    if (isSmallScreen) {
      gargantua.scale.setScalar(0.62);
    }
    scene.add(gargantua);

    // 3. Interactive Shooting Comets spawned on click
    interface Comet {
      mesh: THREE.Mesh;
      vel: THREE.Vector3;
      life: number;
    }
    const comets: Comet[] = [];
    const cometGeo = new THREE.SphereGeometry(0.16, 12, 12);

    const onWindowClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('button, a, input, textarea, form')) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(DIMENSION_COLORS[dimensionRef.current].core),
        transparent: true,
        opacity: 1,
      });
      const mesh = new THREE.Mesh(cometGeo, mat);
      mesh.position.set(nx * 18, ny * 10, 4);
      scene.add(mesh);
      comets.push({
        mesh,
        vel: new THREE.Vector3((Math.random() - 0.5) * 0.45, (Math.random() - 0.5) * 0.3, -1.65),
        life: 1.0,
      });
    };
    window.addEventListener('click', onWindowClick);

    // Pitch-Black Event Horizon Shadow
    const horizonGeo = new THREE.SphereGeometry(2.95, 64, 64);
    const horizonMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const horizon = new THREE.Mesh(horizonGeo, horizonMat);
    gargantua.add(horizon);

    // Fresnel Photon Sphere (Bright relativistic rim around event horizon)
    const photonGeo = new THREE.SphereGeometry(3.12, 64, 64);
    const photonMat = createAtmosphereMaterial(initialPal.halo, 1.35);
    const photonSphere = new THREE.Mesh(photonGeo, photonMat);
    gargantua.add(photonSphere);

    // Primary Horizontal Relativistic FBM Accretion Disk
    const diskGeo = new THREE.PlaneGeometry(30, 30, 1, 1);
    const diskMat = createAccretionDiskShader(
      initialPal.inner,
      initialPal.outer,
      initialPal.core,
      3.15,
      14.5
    );
    const mainDisk = new THREE.Mesh(diskGeo, diskMat);
    mainDisk.rotation.x = -Math.PI * 0.43;
    mainDisk.rotation.y = 0.14;
    gargantua.add(mainDisk);

    // Vertical Gravitational Lensing Halo (light bent over & under the black hole)
    const lensDiskMat = createAccretionDiskShader(
      initialPal.inner,
      initialPal.outer,
      initialPal.core,
      3.05,
      7.6
    );
    const lensDisk = new THREE.Mesh(new THREE.PlaneGeometry(16, 16, 1, 1), lensDiskMat);
    lensDisk.rotation.y = 0.16;
    gargantua.add(lensDisk);

    // Mouse & Scroll tracking
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollY = window.scrollY;

    const onMouseMove = (e: MouseEvent) => {
      mouse.targetX = (e.clientX / width - 0.5) * 2;
      mouse.targetY = (e.clientY / height - 0.5) * 2;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
      bloomPass.setSize(w, h);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    let lastDim = dimensionRef.current;
    let rafId = 0;
    let warpSpeed = 0.05;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (lastDim !== dimensionRef.current) {
        lastDim = dimensionRef.current;
        const pal = DIMENSION_COLORS[lastDim];
        skyMat.uniforms.uPrimary.value.set(pal.inner);
        skyMat.uniforms.uSecondary.value.set(pal.outer);
        diskMat.uniforms.uInnerColor.value.set(pal.inner);
        diskMat.uniforms.uOuterColor.value.set(pal.outer);
        diskMat.uniforms.uCoreColor.value.set(pal.core);
        lensDiskMat.uniforms.uInnerColor.value.set(pal.inner);
        lensDiskMat.uniforms.uOuterColor.value.set(pal.outer);
        lensDiskMat.uniforms.uCoreColor.value.set(pal.core);
        photonMat.uniforms.uColor.value.set(pal.halo);
      }

      skyMat.uniforms.uTime.value = elapsed;

      for (let c = comets.length - 1; c >= 0; c--) {
        const cm = comets[c];
        cm.mesh.position.add(cm.vel);
        cm.life -= 0.022;
        (cm.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, cm.life);
        cm.mesh.scale.setScalar(Math.max(0.1, cm.life));
        if (cm.life <= 0) {
          scene.remove(cm.mesh);
          (cm.mesh.material as THREE.MeshBasicMaterial).dispose();
          comets.splice(c, 1);
        }
      }

      const isWarp = warpingRef.current || superSpaceRef.current;
      const speedMul = warpingRef.current ? 3.4 : superSpaceRef.current ? 2.0 : 1.0;

      diskMat.uniforms.uTime.value = elapsed * speedMul;
      lensDiskMat.uniforms.uTime.value = elapsed * speedMul * 0.7;

      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      const targetStarSpeed = warpingRef.current ? 2.6 : superSpaceRef.current ? 1.1 : 0.05;
      warpSpeed += (targetStarSpeed - warpSpeed) * 0.07;

      const targetFov = warpingRef.current ? 76 : superSpaceRef.current ? 64 : 52;
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov += (targetFov - camera.fov) * 0.07;
        camera.updateProjectionMatrix();
      }

      const starAttr = starGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < STAR_COUNT; i++) {
        let z = starAttr.getZ(i) + warpSpeed;
        if (z > 40) z = -180;
        starAttr.setZ(i, z);
      }
      starAttr.needsUpdate = true;

      const scrollProg = Math.min(1, scrollY / 3800);
      camera.position.x = mouse.x * 2.1;
      camera.position.y = 2.2 - mouse.y * 1.2 - scrollProg * 3.5;
      camera.lookAt(mouse.x * 0.5, -scrollProg * 2.0, -8);

      gargantua.position.x = baseGx - scrollProg * (isSmallScreen ? 2.5 : 9.0);
      gargantua.position.z = baseGz - scrollProg * 6;
      gargantua.rotation.y = mouse.x * 0.14;
      gargantua.rotation.x = mouse.y * 0.09;
      lensDisk.lookAt(camera.position);

      bloomPass.strength = isWarp ? 1.05 : 0.72;

      composer.render();
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('click', onWindowClick);
      skyGeo.dispose();
      skyMat.dispose();
      cometGeo.dispose();
      starGeo.dispose();
      starMat.dispose();
      horizonGeo.dispose();
      horizonMat.dispose();
      photonGeo.dispose();
      photonMat.dispose();
      diskGeo.dispose();
      diskMat.dispose();
      lensDisk.geometry.dispose();
      lensDiskMat.dispose();
      starTex.dispose();
      composer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const palette = DIMENSION_COLORS[dimension];

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#02040a]">
      <div ref={mountRef} className="absolute inset-0 h-full w-full" />
      <div
        className={`absolute -top-48 left-1/4 h-[580px] w-[580px] rounded-full mix-blend-screen blur-[190px] transition-colors duration-1000 ${palette.nebula1}`}
      />
      <div
        className={`absolute top-1/3 -right-40 h-[540px] w-[540px] rounded-full mix-blend-screen blur-[190px] transition-colors duration-1000 ${palette.nebula2}`}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#02040a]/15 to-[#02040a]/75" />
    </div>
  );
}
