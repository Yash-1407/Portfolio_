import * as THREE from 'three';

// Fast deterministic 2D/3D value noise for procedural planetary maps
function hash2(x: number, y: number, seed: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function noise2(x: number, y: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash2(ix, iy, seed);
  const b = hash2(ix + 1, iy, seed);
  const c = hash2(ix, iy + 1, seed);
  const d = hash2(ix + 1, iy + 1, seed);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm2(x: number, y: number, seed: number, octaves = 5): number {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    value += amp * noise2(x * freq, y * freq, seed + i * 17);
    freq *= 2.05;
    amp *= 0.5;
  }
  return value;
}

export type PlanetStyle =
  | 'terran'
  | 'gas-violet'
  | 'aurora-emerald'
  | 'obsidian-ai'
  | 'titan-gold'
  | 'cobalt-ice'
  | 'jade-storm';

export interface PlanetTextures {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  cloudMap?: THREE.CanvasTexture;
  ringMap?: THREE.CanvasTexture;
}

function lerpColor(c1: [number, number, number], c2: [number, number, number], t: number): [number, number, number] {
  const k = Math.max(0, Math.min(1, t));
  return [
    Math.round(c1[0] + (c2[0] - c1[0]) * k),
    Math.round(c1[1] + (c2[1] - c1[1]) * k),
    Math.round(c1[2] + (c2[2] - c1[2]) * k),
  ];
}

export function generatePlanetTextures(style: PlanetStyle, seed: number): PlanetTextures {
  const w = 512;
  const h = 256;

  const diffCanvas = document.createElement('canvas');
  diffCanvas.width = w;
  diffCanvas.height = h;
  const diffCtx = diffCanvas.getContext('2d')!;
  const diffImg = diffCtx.createImageData(w, h);

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bumpCtx = bumpCanvas.getContext('2d')!;
  const bumpImg = bumpCtx.createImageData(w, h);

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = w;
  roughCanvas.height = h;
  const roughCtx = roughCanvas.getContext('2d')!;
  const roughImg = roughCtx.createImageData(w, h);

  for (let y = 0; y < h; y++) {
    const v = y / h;
    const lat = (v - 0.5) * Math.PI;
    const polar = Math.abs(v - 0.5) * 2;

    for (let x = 0; x < w; x++) {
      const u = x / w;
      const idx = (y * w + x) * 4;

      // Seamless horizontal wrapping via cylindrical coordinates
      const angle = u * Math.PI * 2;
      const nx = Math.cos(angle) * 2.2 + 4.0;
      const nz = Math.sin(angle) * 2.2 + 4.0;
      const ny = Math.sin(lat) * 2.6 + 4.0;

      const baseNoise = fbm2(nx + ny * 0.4, nz + ny * 0.8, seed, 5);
      const detailNoise = fbm2(nx * 2.4, nz * 2.4 + ny * 1.5, seed + 41, 4);

      let rgb: [number, number, number] = [30, 80, 160];
      let bumpVal = 128;
      let roughVal = 180;

      if (style === 'terran') {
        const elev = baseNoise * 0.78 + detailNoise * 0.22;
        if (polar > 0.84 + detailNoise * 0.08) {
          rgb = [235, 244, 255];
          bumpVal = 160;
          roughVal = 190;
        } else if (elev < 0.51) {
          // Deep ocean to shallow turquoise shelf
          const depth = elev / 0.51;
          rgb = lerpColor([7, 24, 58], [22, 108, 168], Math.pow(depth, 2));
          bumpVal = 60;
          roughVal = 45; // Specular ocean!
        } else if (elev < 0.62) {
          rgb = lerpColor([38, 118, 72], [86, 146, 82], (elev - 0.51) / 0.11);
          bumpVal = 150 + detailNoise * 40;
          roughVal = 210;
        } else {
          rgb = lerpColor([118, 108, 86], [210, 215, 224], (elev - 0.62) / 0.35);
          bumpVal = 210 + detailNoise * 45;
          roughVal = 230;
        }
      } else if (style === 'gas-violet') {
        const swirl = fbm2(nx * 1.5, v * 12 + baseNoise * 2.2, seed, 5);
        const band = Math.sin(v * 28 + baseNoise * 5.5) * 0.5 + 0.5;
        rgb = lerpColor([36, 16, 68], [186, 112, 248], band * 0.65 + swirl * 0.35);
        if (band > 0.72) rgb = lerpColor(rgb, [248, 222, 255], 0.45);
        bumpVal = 110 + band * 35;
        roughVal = 150;
      } else if (style === 'aurora-emerald') {
        const elev = baseNoise * 0.7 + detailNoise * 0.3;
        if (polar > 0.78) {
          rgb = lerpColor([16, 185, 129], [167, 243, 208], detailNoise);
          roughVal = 90;
        } else if (elev < 0.48) {
          rgb = lerpColor([4, 34, 42], [14, 116, 112], elev / 0.48);
          bumpVal = 70;
          roughVal = 55;
        } else {
          rgb = lerpColor([16, 88, 74], [52, 211, 153], (elev - 0.48) / 0.52);
          bumpVal = 175 + detailNoise * 60;
          roughVal = 185;
        }
      } else if (style === 'obsidian-ai') {
        const ridge = 1 - Math.abs(detailNoise * 2 - 1);
        const glowVein = Math.pow(ridge, 5);
        rgb = lerpColor([14, 16, 30], [34, 24, 62], baseNoise);
        rgb = lerpColor(rgb, [236, 72, 153], glowVein * 0.95);
        bumpVal = 80 + baseNoise * 140;
        roughVal = glowVein > 0.3 ? 60 : 210;
      } else if (style === 'titan-gold') {
        const band = Math.sin(v * 24 + baseNoise * 4.2) * 0.5 + 0.5;
        const storm = fbm2(nx * 2.0, v * 9 + detailNoise * 2.0, seed + 9, 4);
        rgb = lerpColor([88, 52, 24], [245, 194, 108], band * 0.7 + storm * 0.3);
        if (band > 0.76) rgb = lerpColor(rgb, [255, 242, 204], 0.5);
        bumpVal = 120 + band * 30;
        roughVal = 155;
      } else if (style === 'cobalt-ice') {
        const swirl = fbm2(nx * 1.4, v * 14 + baseNoise * 3.0, seed, 5);
        rgb = lerpColor([14, 30, 88], [96, 165, 250], swirl);
        if (swirl > 0.68) rgb = lerpColor(rgb, [224, 242, 254], 0.65);
        bumpVal = 120 + swirl * 40;
        roughVal = 110;
      } else {
        // jade-storm
        const swirl = fbm2(nx * 1.8, v * 10 + baseNoise * 3.4, seed, 5);
        rgb = lerpColor([8, 48, 56], [45, 212, 191], swirl);
        if (swirl > 0.7) rgb = lerpColor(rgb, [204, 251, 241], 0.55);
        bumpVal = 115 + swirl * 45;
        roughVal = 120;
      }

      diffImg.data[idx] = rgb[0];
      diffImg.data[idx + 1] = rgb[1];
      diffImg.data[idx + 2] = rgb[2];
      diffImg.data[idx + 3] = 255;

      bumpImg.data[idx] = bumpVal;
      bumpImg.data[idx + 1] = bumpVal;
      bumpImg.data[idx + 2] = bumpVal;
      bumpImg.data[idx + 3] = 255;

      roughImg.data[idx] = roughVal;
      roughImg.data[idx + 1] = roughVal;
      roughImg.data[idx + 2] = roughVal;
      roughImg.data[idx + 3] = 255;
    }
  }

  diffCtx.putImageData(diffImg, 0, 0);
  bumpCtx.putImageData(bumpImg, 0, 0);
  roughCtx.putImageData(roughImg, 0, 0);

  const map = new THREE.CanvasTexture(diffCanvas);
  map.wrapS = THREE.RepeatWrapping;
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;

  let cloudMap: THREE.CanvasTexture | undefined;
  if (style === 'terran' || style === 'aurora-emerald') {
    const cloudCanvas = document.createElement('canvas');
    cloudCanvas.width = w;
    cloudCanvas.height = h;
    const cCtx = cloudCanvas.getContext('2d')!;
    const cImg = cCtx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const v = y / h;
        const angle = u * Math.PI * 2;
        const n = fbm2(Math.cos(angle) * 3 + 6, Math.sin(angle) * 3 + v * 6, seed + 99, 5);
        const alpha = Math.max(0, (n - 0.48) * 2.2) * 210;
        const idx = (y * w + x) * 4;
        cImg.data[idx] = 245;
        cImg.data[idx + 1] = 250;
        cImg.data[idx + 2] = 255;
        cImg.data[idx + 3] = Math.min(220, Math.round(alpha));
      }
    }
    cCtx.putImageData(cImg, 0, 0);
    cloudMap = new THREE.CanvasTexture(cloudCanvas);
    cloudMap.wrapS = THREE.RepeatWrapping;
  }

  let ringMap: THREE.CanvasTexture | undefined;
  if (style === 'gas-violet' || style === 'titan-gold' || style === 'obsidian-ai') {
    const rw = 256;
    const rCanvas = document.createElement('canvas');
    rCanvas.width = rw;
    rCanvas.height = 16;
    const rCtx = rCanvas.getContext('2d')!;
    for (let x = 0; x < rw; x++) {
      const t = x / rw;
      const band = Math.sin(t * 48) * 0.5 + 0.5;
      const cassiniGap = t > 0.56 && t < 0.63 ? 0.08 : 1.0;
      const fade = Math.sin(t * Math.PI);
      const alpha = fade * (0.28 + band * 0.52) * cassiniGap;
      rCtx.fillStyle =
        style === 'titan-gold'
          ? `rgba(253, 224, 158, ${alpha})`
          : style === 'gas-violet'
            ? `rgba(233, 196, 255, ${alpha})`
            : `rgba(244, 114, 182, ${alpha})`;
      rCtx.fillRect(x, 0, 1, 16);
    }
    ringMap = new THREE.CanvasTexture(rCanvas);
  }

  return { map, bumpMap, roughnessMap, cloudMap, ringMap };
}

// Custom GLSL Atmospheric Fresnel Glow Shader
export function createAtmosphereMaterial(colorHex: string, intensity = 1.05): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uIntensity: { value: intensity },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPosition = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uIntensity;
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        vec3 viewDir = normalize(vViewPosition);
        float fresnel = pow(1.0 - max(0.0, dot(vNormal, viewDir)), 3.2);
        gl_FragColor = vec4(uColor, fresnel * uIntensity);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
    depthWrite: false,
  });
}

// Custom GLSL Gargantua Accretion Disk Shader (turbulent FBM plasma + Doppler beaming)
export function createAccretionDiskShader(
  innerColor: string,
  outerColor: string,
  coreColor: string,
  innerRadius = 3.15,
  outerRadius = 14.5
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uInnerColor: { value: new THREE.Color(innerColor) },
      uOuterColor: { value: new THREE.Color(outerColor) },
      uCoreColor: { value: new THREE.Color(coreColor) },
      uInnerRadius: { value: innerRadius },
      uOuterRadius: { value: outerRadius },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vPos;
      void main() {
        vUv = uv;
        vPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uInnerColor;
      uniform vec3 uOuterColor;
      uniform vec3 uCoreColor;
      uniform float uInnerRadius;
      uniform float uOuterRadius;
      varying vec2 vUv;
      varying vec3 vPos;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 5; i++) {
          v += a * noise(p);
          p *= 2.04;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        float r = length(vPos.xy);
        if (r < uInnerRadius || r > uOuterRadius) discard;
        float normR = clamp((r - uInnerRadius) / (uOuterRadius - uInnerRadius), 0.0, 1.0);

        float angle = atan(vPos.y, vPos.x);
        // Differential Keplerian shear: inner orbits spin much faster
        float spin = angle + uTime * (1.75 / (0.32 + normR)) - normR * 5.6;

        float streaks = fbm(vec2(normR * 12.0, spin * 2.5));
        float fineFilaments = fbm(vec2(normR * 26.0 - uTime * 0.25, spin * 5.0));
        float rings = 0.58 + 0.42 * sin(normR * 44.0 + streaks * 4.2);

        float density = smoothstep(0.0, 0.12, normR) * (1.0 - smoothstep(0.38, 1.0, normR));
        density *= (0.45 + 0.85 * streaks * fineFilaments) * rings;

        // Innermost Stable Circular Orbit (ISCO) intense photon edge
        float iscoGlow = exp(-normR * 9.0) * 1.4;

        // Relativistic Doppler beaming: approaching side burns brighter
        float doppler = 0.72 + 0.48 * cos(angle + 0.35);

        vec3 col = mix(uCoreColor, uInnerColor, smoothstep(0.0, 0.24, normR));
        col = mix(col, uOuterColor, smoothstep(0.2, 0.88, normR));
        col *= (1.15 + 1.35 * (1.0 - normR) + iscoGlow) * doppler;

        gl_FragColor = vec4(col, clamp((density + iscoGlow * 0.35) * 1.35, 0.0, 0.96));
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
}

// Custom GLSL Animated Solar Plasma Shader for the Orrery Star
export function createSolarShader(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vPos;
      varying vec3 vViewDir;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vPos = position;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vPos;
      varying vec3 vViewDir;

      float hash(vec3 p) {
        return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453);
      }

      float noise(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float n000 = hash(i + vec3(0,0,0));
        float n100 = hash(i + vec3(1,0,0));
        float n010 = hash(i + vec3(0,1,0));
        float n110 = hash(i + vec3(1,1,0));
        float n001 = hash(i + vec3(0,0,1));
        float n101 = hash(i + vec3(1,0,1));
        float n011 = hash(i + vec3(0,1,1));
        float n111 = hash(i + vec3(1,1,1));
        return mix(
          mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
          mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
          f.z
        );
      }

      void main() {
        vec3 p = normalize(vPos) * 4.2 + vec3(uTime * 0.14, -uTime * 0.08, uTime * 0.1);
        float n = noise(p) * 0.55 + noise(p * 2.1) * 0.3 + noise(p * 4.4) * 0.15;
        float fresnel = pow(1.0 - max(0.0, dot(vNormal, vViewDir)), 2.4);

        vec3 hot = vec3(1.0, 0.98, 0.92);
        vec3 warm = vec3(0.55, 0.85, 1.0);
        vec3 deep = vec3(0.18, 0.45, 0.95);

        vec3 col = mix(deep, warm, smoothstep(0.25, 0.65, n));
        col = mix(col, hot, smoothstep(0.55, 0.9, n));
        col += vec3(0.45, 0.8, 1.0) * fresnel * 0.9;

        gl_FragColor = vec4(col * 1.45, 1.0);
      }
    `,
  });
}

// Custom GLSL JWST-inspired Volumetric Deep-Space Nebula Sky Dome Shader
export function createNebulaSkyShader(primaryHex: string, secondaryHex: string): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPrimary: { value: new THREE.Color(primaryHex) },
      uSecondary: { value: new THREE.Color(secondaryHex) },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uPrimary;
      uniform vec3 uSecondary;
      varying vec3 vDir;

      float hash(vec3 p) {
        return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453123);
      }

      float noise(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float n000 = hash(i + vec3(0,0,0));
        float n100 = hash(i + vec3(1,0,0));
        float n010 = hash(i + vec3(0,1,0));
        float n110 = hash(i + vec3(1,1,0));
        float n001 = hash(i + vec3(0,0,1));
        float n101 = hash(i + vec3(1,0,1));
        float n011 = hash(i + vec3(0,1,1));
        float n111 = hash(i + vec3(1,1,1));
        return mix(
          mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
          mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
          f.z
        );
      }

      float fbm(vec3 p) {
        float v = 0.0;
        float a = 0.52;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = p * 2.08 + vec3(1.7, -1.2, 0.9);
          a *= 0.48;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        float drift = uTime * 0.012;
        float n1 = fbm(d * 2.4 + vec3(drift, -drift * 0.6, 0.0));
        float n2 = fbm(d * 4.5 - vec3(0.0, drift, drift * 0.5) + n1 * 0.9);

        // Galactic plane band tilted diagonally
        float band = exp(-pow((d.y * 0.85 - d.x * 0.42) * 3.1, 2.0));
        float cloud = smoothstep(0.32, 0.88, n1 * 0.65 + n2 * 0.45) * (0.35 + 0.75 * band);

        // Dark cosmic dust lanes slicing through nebula
        float dustLane = smoothstep(0.45, 0.72, fbm(d * 5.2 + vec3(2.3)));

        vec3 baseSpace = vec3(0.008, 0.015, 0.038);
        vec3 nebColor = mix(uSecondary * 0.35, uPrimary * 0.42, n2);
        vec3 col = baseSpace + nebColor * cloud * (1.0 - dustLane * 0.65);

        gl_FragColor = vec4(col, 1.0);
      }
    `,
    side: THREE.BackSide,
    depthWrite: false,
  });
}
