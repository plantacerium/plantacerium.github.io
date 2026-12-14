import * as THREE from 'three';
import { detectWebGL } from '../utils/webgl';
import {
  getInitialEco,
  getInitialScale,
  isReadingMode,
  onCabinEvent,
  type CabinSignalDetail,
  type ScaleMode,
} from './cabin-bus';

const ATMOSPHERE_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const ATMOSPHERE_FRAG = /* glsl */ `
precision mediump float;
varying vec2 vUv;

uniform float uTime;
uniform float uMicro;
uniform float uMeso;
uniform float uMacro;
uniform float uPulse;
uniform vec2 uPointer;
uniform float uScroll;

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
  for (int i = 0; i < 3; i++) {
    v += a * noise(p);
    p *= 2.04;
    a *= 0.5;
  }
  return v;
}

float hexDist(vec2 p) {
  p = abs(p);
  float c = dot(p, normalize(vec2(1.0, 1.7320508)));
  return max(c, p.x);
}

void main() {
  vec2 uv = vUv;
  vec2 p = uv - 0.5;
  vec2 ptr = (uPointer - 0.5);
  p += ptr * 0.045;

  vec3 col = vec3(0.022, 0.041, 0.054);
  vec3 biolum = vec3(0.18, 0.90, 0.62);
  vec3 quantumCyan = vec3(0.22, 0.96, 0.82);
  vec3 quantumIndigo = vec3(0.22, 0.42, 0.95);
  vec3 canopy = vec3(0.067, 0.369, 0.286);
  vec3 amber = vec3(0.96, 0.69, 0.34);
  vec3 gold = vec3(0.847, 0.702, 0.416);

  // 1. MICRO-QUANTUM: Dual-slit wave interference + Planck hexagonal lattice
  vec2 p1 = p - vec2(-0.18, 0.06) - ptr * 0.08;
  vec2 p2 = p - vec2(0.18, -0.06) + ptr * 0.08;
  float waveA = sin(length(p1) * 44.0 - uTime * 1.45);
  float waveB = cos(length(p2) * 42.0 - uTime * 1.25);
  float interference = smoothstep(0.2, 1.85, abs(waveA + waveB));
  vec2 hexUv = uv * vec2(22.0, 13.0) + vec2(uTime * 0.05, uScroll * 0.4);
  float hexEdge = smoothstep(0.46, 0.495, hexDist(fract(hexUv) - 0.5));
  vec3 microCol =
    quantumIndigo * (0.11 + 0.14 * interference) +
    quantumCyan * (0.14 * interference + 0.08 * hexEdge);

  // 2. MESO-XENOJUNGLE: Rolling mist FBM + twilight canopy + diagonal god-rays
  float m1 = fbm(vec2(uv.x * 3.4 + uScroll * 0.18 + uTime * 0.02, uv.y * 2.4 - uTime * 0.03));
  float m2 = fbm(vec2(uv.x * 6.5 - uTime * 0.04, uv.y * 5.0 + m1 * 0.8));
  float godRay = pow(max(0.0, sin((uv.x * 5.2 + uv.y * 2.1) + uTime * 0.12)), 4.0) * (1.0 - uv.y * 0.55);
  float canopyHorizon = smoothstep(0.44, 0.0, uv.y + 0.07 * sin(uv.x * 6.28 + m1 * 2.2));
  vec3 mesoCol =
    canopy * (m1 * 0.48 + canopyHorizon * 0.58) +
    biolum * (m2 * 0.14 + godRay * 0.11) +
    amber * (0.055 * exp(-length(p - vec2(0.24, -0.16)) * 4.5) + godRay * 0.045);

  // 3. MACRO-ORBITAL: Planetary limb horizon + twin golden orbital rings + deep nebula
  float planetR = length(p - vec2(0.0, -0.76));
  float limb = smoothstep(0.045, 0.0, abs(planetR - 0.86));
  float insidePlanet = smoothstep(0.87, 0.83, planetR);
  float ringA = smoothstep(0.018, 0.0, abs(length(vec2(p.x * 0.72, p.y - 0.08) * 1.1) - 0.46));
  float nebula = fbm(p * 3.1 + vec2(uTime * 0.025, -uScroll * 0.12));
  vec3 nebulaGlow = mix(vec3(0.04, 0.14, 0.24), canopy * 0.9, nebula);
  vec3 macroCol =
    nebulaGlow * (0.65 * (1.0 - insidePlanet * 0.75)) +
    gold * (ringA * 0.30 + limb * 0.16) +
    quantumCyan * (limb * 0.34);

  col += microCol * uMicro + mesoCol * uMeso + macroCol * uMacro;

  // Panda Ritual / Tea-Bits harmonic pulse wave
  if (uPulse > 0.001) {
    float r = length(p);
    float ring = smoothstep(0.05, 0.0, abs(r - (1.0 - uPulse) * 0.78));
    col += mix(biolum, gold, 0.45) * ring * uPulse * 0.58;
  }

  float vig = smoothstep(0.98, 0.22, length(p));
  col *= mix(0.64, 1.0, vig);

  gl_FragColor = vec4(col, 0.94);
}
`;

const PARTICLES_VERT = /* glsl */ `
attribute vec3 aPosMicro;
attribute vec3 aPosMeso;
attribute vec3 aPosMacro;
attribute float aSeed;
attribute vec3 aColor;

uniform float uTime;
uniform float uMicro;
uniform float uMeso;
uniform float uMacro;
uniform vec2 uPointer;
uniform float uScroll;
uniform float uPixelRatio;

varying vec3 vColor;
varying float vAlpha;
varying float vMacroWeight;

void main() {
  vColor = aColor;
  vMacroWeight = uMacro;

  // Dynamic gentle motion per scale
  vec3 microPos = aPosMicro;
  float angMicro = uTime * 0.22 + aSeed * 6.2831;
  microPos.x += sin(angMicro) * 0.28;
  microPos.y += cos(angMicro * 0.85) * 0.22;

  vec3 mesoPos = aPosMeso;
  mesoPos.x += sin(uTime * 0.35 + aSeed * 12.0) * 0.24;
  mesoPos.y += cos(uTime * 0.28 + aSeed * 9.0) * 0.26 + mod(uScroll * 0.55 + aSeed * 2.0, 2.0) * 0.12;

  vec3 macroPos = aPosMacro;
  float rot = uTime * 0.045;
  float cr = cos(rot);
  float sr = sin(rot);
  macroPos.xz = mat2(cr, -sr, sr, cr) * macroPos.xz;

  vec3 pos = microPos * uMicro + mesoPos * uMeso + macroPos * uMacro;

  pos.x += (uPointer.x - 0.5) * 0.48 * (1.0 - pos.z * 0.08);
  pos.y += -(uPointer.y - 0.5) * 0.36 * (1.0 - pos.z * 0.08);

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  float baseSize = mix(11.0, 25.0, fract(aSeed * 3.17));
  float scaleBoost = 1.0 + uMacro * 0.25 + uMicro * 0.1;
  gl_PointSize = clamp((baseSize * scaleBoost * uPixelRatio) / max(1.2, -mvPosition.z), 1.6, 10.5);
  vAlpha = 0.48 + 0.45 * sin(uTime * (1.0 + uMicro * 0.7) + aSeed * 18.0);
}
`;

const PARTICLES_FRAG = /* glsl */ `
precision mediump float;
varying vec3 vColor;
varying float vAlpha;
varying float vMacroWeight;

void main() {
  vec2 c = gl_PointCoord - vec2(0.5);
  float d = length(c);
  if (d > 0.5) discard;

  float softCircle = smoothstep(0.5, 0.04, d);
  // 4-point star sparkle weighted smoothly in Macro-Orbital mode
  float flare = exp(-abs(c.x) * 18.0) * exp(-abs(c.y) * 5.0) + exp(-abs(c.y) * 18.0) * exp(-abs(c.x) * 5.0);
  float shape = mix(softCircle, max(softCircle * 0.65, flare * 0.9), vMacroWeight);

  gl_FragColor = vec4(vColor, shape * vAlpha * 0.86);
}
`;

class XenoWebGLEngine {
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private bgScene: THREE.Scene | null = null;
  private bgCamera: THREE.OrthographicCamera | null = null;
  private bgMaterial: THREE.ShaderMaterial | null = null;
  private ptMaterial: THREE.ShaderMaterial | null = null;
  private rafId: number | null = null;
  private mountedCanvas: HTMLCanvasElement | null = null;

  private targetWeights = { micro: 0, meso: 1, macro: 0 };
  private currentWeights = { micro: 0, meso: 1, macro: 0 };
  private targetCam = { z: 7.5, fov: 52 };
  private pointer = new THREE.Vector2(0.5, 0.5);
  private targetPointer = new THREE.Vector2(0.5, 0.5);
  private pulse = 0;
  private paused = false;
  private startTime = performance.now();

  mount(canvas: HTMLCanvasElement): void {
    if (this.mountedCanvas === canvas && this.renderer) {
      this.syncPauseState();
      return;
    }

    const caps = detectWebGL();
    if (!caps.supported) return;

    this.mountedCanvas = canvas;
    this.setScaleTarget(getInitialScale());
    this.paused = getInitialEco() || isReadingMode();

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.autoClear = false;

    this.bgScene = new THREE.Scene();
    this.bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.bgMaterial = new THREE.ShaderMaterial({
      vertexShader: ATMOSPHERE_VERT,
      fragmentShader: ATMOSPHERE_FRAG,
      depthWrite: false,
      depthTest: false,
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uMicro: { value: this.currentWeights.micro },
        uMeso: { value: this.currentWeights.meso },
        uMacro: { value: this.currentWeights.macro },
        uPulse: { value: 0 },
        uPointer: { value: this.pointer },
        uScroll: { value: 0 },
      },
    });
    this.bgScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.bgMaterial));

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 50);
    this.camera.position.z = this.targetCam.z;

    const count =
      caps.performanceLevel === 'high' ? 1600 : caps.performanceLevel === 'medium' ? 960 : 500;
    const geometry = new THREE.BufferGeometry();
    const posMicro = new Float32Array(count * 3);
    const posMeso = new Float32Array(count * 3);
    const posMacro = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#2EE59D'),
      new THREE.Color('#3AF5D0'),
      new THREE.Color('#F5B056'),
      new THREE.Color('#D8B36A'),
      new THREE.Color('#F4F4F0'),
    ];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const seed = Math.random();
      seeds[i] = seed;

      // Micro: Double quantum helix + nested atomic shells
      if (i % 2 === 0) {
        const t = (i / count) * Math.PI * 10;
        const strand = i % 4 === 0 ? 1 : -1;
        posMicro[i3] = ((i / count) - 0.5) * 9.5;
        posMicro[i3 + 1] = Math.sin(t) * 1.65 * strand;
        posMicro[i3 + 2] = Math.cos(t) * 1.45 * strand;
      } else {
        const phi = (i / count) * Math.PI * 18;
        const r = 1.1 + (i % 7) * 0.42;
        posMicro[i3] = Math.cos(phi) * r * 1.3;
        posMicro[i3 + 1] = Math.sin(phi) * r * 0.72;
        posMicro[i3 + 2] = ((i % 9) - 4) * 0.45;
      }

      // Meso: XenoJungle dense floating fireflies / spores
      posMeso[i3] = (Math.random() - 0.5) * 14.5;
      posMeso[i3 + 1] = (Math.random() - 0.5) * 9.5;
      posMeso[i3 + 2] = (Math.random() - 0.5) * 7.5;

      // Macro: 3-arm logarithmic spiral galaxy + orbital rings + starfield
      if (i % 3 === 0) {
        const arm = i % 3;
        const dist = 0.6 + Math.pow(Math.random(), 0.75) * 5.8;
        const angle = dist * 0.85 + arm * ((Math.PI * 2) / 3) + (Math.random() - 0.5) * 0.4;
        posMacro[i3] = Math.cos(angle) * dist * 1.25;
        posMacro[i3 + 1] = (Math.random() - 0.5) * 0.55 - 0.15;
        posMacro[i3 + 2] = Math.sin(angle) * dist * 0.9 - 1.5;
      } else if (i % 5 === 0) {
        const theta = Math.random() * Math.PI * 2;
        const rr = 4.2 + (Math.random() - 0.5) * 0.9;
        posMacro[i3] = Math.cos(theta) * rr * 1.35;
        posMacro[i3 + 1] = Math.sin(theta) * rr * 0.34 + 0.1;
        posMacro[i3 + 2] = Math.sin(theta) * rr * 0.75 - 1.0;
      } else {
        posMacro[i3] = (Math.random() - 0.5) * 20;
        posMacro[i3 + 1] = (Math.random() - 0.5) * 12;
        posMacro[i3 + 2] = -Math.random() * 12;
      }

      const c = palette[i % palette.length];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(posMeso.slice(), 3));
    geometry.setAttribute('aPosMicro', new THREE.BufferAttribute(posMicro, 3));
    geometry.setAttribute('aPosMeso', new THREE.BufferAttribute(posMeso, 3));
    geometry.setAttribute('aPosMacro', new THREE.BufferAttribute(posMacro, 3));
    geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

    this.ptMaterial = new THREE.ShaderMaterial({
      vertexShader: PARTICLES_VERT,
      fragmentShader: PARTICLES_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uMicro: { value: this.currentWeights.micro },
        uMeso: { value: this.currentWeights.meso },
        uMacro: { value: this.currentWeights.macro },
        uPointer: { value: this.pointer },
        uScroll: { value: 0 },
        uPixelRatio: { value: dpr },
      },
    });

    this.scene.add(new THREE.Points(geometry, this.ptMaterial));

    this.bindEvents();
    this.syncPauseState();
  }

  private setScaleTarget(scale: ScaleMode): void {
    this.targetWeights = {
      micro: scale === 'micro' ? 1 : 0,
      meso: scale === 'meso' ? 1 : 0,
      macro: scale === 'macro' ? 1 : 0,
    };
    this.targetCam =
      scale === 'micro'
        ? { z: 5.6, fov: 44 }
        : scale === 'macro'
          ? { z: 9.8, fov: 60 }
          : { z: 7.5, fov: 52 };
  }

  private bindEvents(): void {
    window.addEventListener(
      'resize',
      () => {
        if (!this.renderer || !this.camera) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
        this.renderer.setPixelRatio(dpr);
        this.renderer.setSize(window.innerWidth, window.innerHeight, false);
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        if (this.ptMaterial) {
          this.ptMaterial.uniforms.uPixelRatio.value = dpr;
        }
      },
      { passive: true }
    );

    window.addEventListener(
      'pointermove',
      (ev) => {
        this.targetPointer.set(
          ev.clientX / Math.max(1, window.innerWidth),
          ev.clientY / Math.max(1, window.innerHeight)
        );
      },
      { passive: true }
    );

    document.addEventListener('visibilitychange', () => this.syncPauseState());

    onCabinEvent<{ scale: ScaleMode }>('cabin:scale', ({ scale }) => {
      this.setScaleTarget(scale);
    });

    onCabinEvent<{ eco: boolean }>('cabin:eco', () => this.syncPauseState());
    onCabinEvent<{ reading: boolean }>('cabin:reading', () => this.syncPauseState());

    onCabinEvent<CabinSignalDetail>('cabin:signal', (detail) => {
      if (detail?.type === 'panda-ritual' || detail?.type === 'tea-bits-duet') {
        this.pulse = 1.0;
      }
    });
  }

  private syncPauseState(): void {
    const shouldPause = document.hidden || getInitialEco() || isReadingMode();
    this.paused = shouldPause;

    if (this.mountedCanvas) {
      this.mountedCanvas.style.opacity = getInitialEco() ? '0' : '1';
    }

    if (shouldPause) {
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    } else if (this.rafId === null && this.renderer) {
      this.loop();
    }
  }

  private loop = (): void => {
    if (this.paused || !this.renderer || !this.bgScene || !this.bgCamera || !this.scene || !this.camera) {
      this.rafId = null;
      return;
    }

    const elapsed = (performance.now() - this.startTime) * 0.001;
    const scrollNorm =
      window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    this.pointer.lerp(this.targetPointer, 0.055);
    this.currentWeights.micro += (this.targetWeights.micro - this.currentWeights.micro) * 0.055;
    this.currentWeights.meso += (this.targetWeights.meso - this.currentWeights.meso) * 0.055;
    this.currentWeights.macro += (this.targetWeights.macro - this.currentWeights.macro) * 0.055;

    // Smooth optical lens & zoom morph across Micro / Meso / Macro
    this.camera.position.z += (this.targetCam.z - this.camera.position.z) * 0.05;
    if (Math.abs(this.camera.fov - this.targetCam.fov) > 0.05) {
      this.camera.fov += (this.targetCam.fov - this.camera.fov) * 0.05;
      this.camera.updateProjectionMatrix();
    }

    if (this.pulse > 0.001) {
      this.pulse = Math.max(0, this.pulse - 0.015);
    }

    if (this.bgMaterial) {
      this.bgMaterial.uniforms.uTime.value = elapsed;
      this.bgMaterial.uniforms.uMicro.value = this.currentWeights.micro;
      this.bgMaterial.uniforms.uMeso.value = this.currentWeights.meso;
      this.bgMaterial.uniforms.uMacro.value = this.currentWeights.macro;
      this.bgMaterial.uniforms.uPulse.value = this.pulse;
      this.bgMaterial.uniforms.uScroll.value = scrollNorm;
    }

    if (this.ptMaterial) {
      this.ptMaterial.uniforms.uTime.value = elapsed;
      this.ptMaterial.uniforms.uMicro.value = this.currentWeights.micro;
      this.ptMaterial.uniforms.uMeso.value = this.currentWeights.meso;
      this.ptMaterial.uniforms.uMacro.value = this.currentWeights.macro;
      this.ptMaterial.uniforms.uScroll.value = scrollNorm;
    }

    this.renderer.clear();
    this.renderer.render(this.bgScene, this.bgCamera);
    this.renderer.render(this.scene, this.camera);

    this.rafId = requestAnimationFrame(this.loop);
  };
}

declare global {
  interface Window {
    __xenoEngine?: XenoWebGLEngine;
  }
}

export function initXenoWebGL(canvas: HTMLCanvasElement): void {
  if (!window.__xenoEngine) {
    window.__xenoEngine = new XenoWebGLEngine();
  }
  window.__xenoEngine.mount(canvas);
}
