export type CardArchetype =
  | 'optics-viewfinder'
  | 'radial-mandala'
  | 'tectonic-slab'
  | 'laser-board'
  | 'terminal-crt'
  | 'hexagram-codex'
  | 'swarm-mosaic'
  | 'waveform-scope'
  | 'tome-editorial'
  | 'orbital-cockpit'
  | 'botanical-sanctuary'
  | 'spec-blueprint';

export type CardShape =
  | 'bevel-cut'
  | 'pill-frame'
  | 'arch-portal'
  | 'blueprint-notch'
  | 'tome-spine'
  | 'crt-monitor'
  | 'hex-corner'
  | 'floating-glass';

export type FontMood = 'display' | 'mono' | 'editorial' | 'condensed';

export interface RepoVisualTheme {
  archetype: CardArchetype;
  cardShape: CardShape;
  fontMood: FontMood;
  accentPrimary: string;
  accentSecondary: string;
  surfaceTint: string;
  imageUrl: string;
  sigil: string;
  telemetryLabel: string;
  cliSynopsis: string;
  svgPatternSeed: number;
  suggestedL2: string[];
}

const ARCHETYPES: CardArchetype[] = [
  'optics-viewfinder',
  'radial-mandala',
  'tectonic-slab',
  'laser-board',
  'terminal-crt',
  'hexagram-codex',
  'swarm-mosaic',
  'waveform-scope',
  'tome-editorial',
  'orbital-cockpit',
  'botanical-sanctuary',
  'spec-blueprint',
];

const SHAPES: CardShape[] = [
  'bevel-cut',
  'pill-frame',
  'arch-portal',
  'blueprint-notch',
  'tome-spine',
  'crt-monitor',
  'hex-corner',
  'floating-glass',
];

const MOODS: FontMood[] = ['display', 'mono', 'editorial', 'condensed'];

const SIGILS = ['◈', '⬡', '✦', '◎', '⌘', '✧', '△', '◇', '⌖', '⌬', '✺', '❖'];

/**
 * 12 genuine exclusive raster images mapped 1-to-1 (never shared across unrelated repos).
 * Every other repository uses its own bespoke generated SVG `/assets/repos/${slug}.svg`.
 */
const EXCLUSIVE_RASTER_IMAGES: Record<string, string> = {
  OculaVera: '/assets/oculavera/OCULAVERA_1786624102903.jpg',
  'Mandala-Weaver-VCS': '/assets/generated/card-mandala-vcs.jpg',
  'Sylva-Tectonica': '/assets/generated/game-sylva-tectonica.jpg',
  'Swarms-Strategists': '/assets/generated/game-swarms-strategists.jpg',
  Octochron: '/assets/Octochron/Avatar_flying_through_deep_space_202608161404.jpeg',
  GoLuminamics: '/assets/generated/card-goluminamics.jpg',
  'Hexa-Matrix-Core-64-Fases-AI': '/assets/generated/card-hexamatrix.jpg',
  'Codex-Lithos-Bioma': '/assets/generated/card-codex-bioma.jpg',
  'TerraNode-DSS': '/assets/generated/card-terranode.jpg',
  'Anima-Essentia': '/assets/generated/card-anima-essentia.jpg',
  'La-Colision-de-los-Tres-Angulos': '/assets/generated/card-books-worlds.jpg',
  'plantacerium.github.io': '/Plantacerium.png',
};

const EXPLICIT_THEMES: Record<string, Partial<RepoVisualTheme>> = {
  OculaVera: {
    archetype: 'optics-viewfinder',
    cardShape: 'bevel-cut',
    fontMood: 'display',
    accentPrimary: '#2EE59D',
    accentSecondary: '#F5B056',
    sigil: '◉',
    telemetryLabel: 'F/1.4 · 13-EV RAW · 2.69 MB',
    cliSynopsis: 'Pipeline Camera2 NDK + C++20 OMAX/Drizzle',
  },
  'Oculavera-Studio-Alchemy': {
    archetype: 'optics-viewfinder',
    cardShape: 'arch-portal',
    fontMood: 'editorial',
    accentPrimary: '#52F2B8',
    accentSecondary: '#D8B36A',
    sigil: '◈',
    telemetryLabel: 'WEBGPU · TAURI · COMFYUI',
    cliSynopsis: 'Laboratorio local de alquimia visual y revelado',
  },
  'Mandala-Weaver-VCS': {
    archetype: 'radial-mandala',
    cardShape: 'hex-corner',
    fontMood: 'mono',
    accentPrimary: '#2EE59D',
    accentSecondary: '#D8B36A',
    sigil: '⬡',
    telemetryLabel: 'AST RING 03 · RUST VCS',
    cliSynopsis: 'Versionado radial concéntrico con mónadas AST',
  },
  'Git-AST-Search': {
    archetype: 'spec-blueprint',
    cardShape: 'blueprint-notch',
    fontMood: 'mono',
    accentPrimary: '#D8B36A',
    accentSecondary: '#2EE59D',
    sigil: '⌖',
    telemetryLabel: 'AST-GREP · RATATUI · MCP',
    cliSynopsis: 'Minería sintáctica a través de todo el historial Git',
  },
  'Sylva-Tectonica': {
    archetype: 'tectonic-slab',
    cardShape: 'bevel-cut',
    fontMood: 'display',
    accentPrimary: '#F5B056',
    accentSecondary: '#2EE59D',
    sigil: '△',
    telemetryLabel: 'GODOT 3D · PLATE SHIFT +14mm',
    cliSynopsis: 'Estrategia geológica por turnos en Godot con duelos IA vs IA',
  },
  'Swarms-Strategists': {
    archetype: 'swarm-mosaic',
    cardShape: 'hex-corner',
    fontMood: 'condensed',
    accentPrimary: '#48D6B4',
    accentSecondary: '#F5B056',
    sigil: '✦',
    telemetryLabel: 'GODOT · SWARM RTS · MULTI-AGENT',
    cliSynopsis: 'Videojuego táctico de enjambres hecho en Godot',
  },
  Octochron: {
    archetype: 'orbital-cockpit',
    cardShape: 'arch-portal',
    fontMood: 'display',
    accentPrimary: '#63F5D2',
    accentSecondary: '#E69F4E',
    sigil: '❖',
    telemetryLabel: '8-ARM MUDRAS · RAIL 3D',
    cliSynopsis: 'Arcade orbital 3D y combate prismático',
  },
  GoLuminamics: {
    archetype: 'laser-board',
    cardShape: 'floating-glass',
    fontMood: 'display',
    accentPrimary: '#2EE59D',
    accentSecondary: '#F5B056',
    sigil: '◇',
    telemetryLabel: 'OPTICS GO · PYSIDE6 · MCTS',
    cliSynopsis: 'Tablero de Go atravesado por láseres y prismas',
  },
  GeoLuminamics: {
    archetype: 'laser-board',
    cardShape: 'pill-frame',
    fontMood: 'editorial',
    accentPrimary: '#5BE8C8',
    accentSecondary: '#D8B36A',
    sigil: '✧',
    telemetryLabel: 'GEOMETRY FLOW · PHOTON ENGINE',
    cliSynopsis: 'Geometría dinámica disuelta en haces de luz',
  },
  'Hexa-Matrix-Core-64-Fases-AI': {
    archetype: 'hexagram-codex',
    cardShape: 'hex-corner',
    fontMood: 'mono',
    accentPrimary: '#D8B36A',
    accentSecondary: '#2EE59D',
    sigil: '⌬',
    telemetryLabel: '64-STATE HYPERCUBE · 6-BIT',
    cliSynopsis: 'Topología de 64 fases y matrices combinatorias IA',
  },
  MayanCalendar: {
    archetype: 'hexagram-codex',
    cardShape: 'arch-portal',
    fontMood: 'editorial',
    accentPrimary: '#E3B968',
    accentSecondary: '#3ED8A8',
    sigil: '✺',
    telemetryLabel: 'FRACTAL STELE · TZOLKIN SYNC',
    cliSynopsis: 'Analizador fractal de ciclos calendáricos',
  },
  'Codex-Lithos-Bioma': {
    archetype: 'botanical-sanctuary',
    cardShape: 'floating-glass',
    fontMood: 'editorial',
    accentPrimary: '#86EFAC',
    accentSecondary: '#F5B056',
    sigil: '❁',
    telemetryLabel: 'PHYSARUM · SDF GLSL 330',
    cliSynopsis: 'Quimiotaxis viva y campos SDF en hardware local',
  },
  'TerraNode-DSS': {
    archetype: 'tectonic-slab',
    cardShape: 'blueprint-notch',
    fontMood: 'mono',
    accentPrimary: '#34D399',
    accentSecondary: '#D8B36A',
    sigil: '⛰',
    telemetryLabel: 'PNOA ELEVATION · OLLAMA LOCAL',
    cliSynopsis: 'Soporte espacial local-first sobre relieve real',
  },
  'Anima-Essentia': {
    archetype: 'botanical-sanctuary',
    cardShape: 'pill-frame',
    fontMood: 'editorial',
    accentPrimary: '#F5B056',
    accentSecondary: '#2EE59D',
    sigil: '♥',
    telemetryLabel: 'YAML + GSAP · SHELTER PROFILES',
    cliSynopsis: 'Perfiles cognitivos para adopción de animales',
  },
  'La-Colision-de-los-Tres-Angulos': {
    archetype: 'tome-editorial',
    cardShape: 'tome-spine',
    fontMood: 'editorial',
    accentPrimary: '#E6C98F',
    accentSecondary: '#2EE59D',
    sigil: '✦',
    telemetryLabel: 'BOOK EDITION · 3 ANGLES ARC',
    cliSynopsis: 'Novela especulativa sobre geometría del tercer ángulo',
  },
  'Planetfy-Arco-Fundacional': {
    archetype: 'tome-editorial',
    cardShape: 'tome-spine',
    fontMood: 'editorial',
    accentPrimary: '#F5B056',
    accentSecondary: '#48D6B4',
    sigil: '📖',
    telemetryLabel: 'WORLDBUILDING · SPECULATIVE',
    cliSynopsis: 'Universo literario co-construido en artefactos vivos',
  },
  'The-Mandala-Weaver': {
    archetype: 'tome-editorial',
    cardShape: 'arch-portal',
    fontMood: 'editorial',
    accentPrimary: '#2EE59D',
    accentSecondary: '#E6C98F',
    sigil: '◎',
    telemetryLabel: 'RADIAL PROSE · OUTER-INNER',
    cliSynopsis: 'Escritura radial no lineal y arquitectura expresiva',
  },
  RippleOscilloscope: {
    archetype: 'waveform-scope',
    cardShape: 'crt-monitor',
    fontMood: 'mono',
    accentPrimary: '#2EE59D',
    accentSecondary: '#7CE7C2',
    sigil: '∿',
    telemetryLabel: 'PHOSPHOR 60Hz · RUST WEBGPU',
    cliSynopsis: 'Osciloscopio armónico de audio en WebGPU',
  },
  PowerMatrixRain: {
    archetype: 'waveform-scope',
    cardShape: 'crt-monitor',
    fontMood: 'mono',
    accentPrimary: '#38F2A8',
    accentSecondary: '#115E49',
    sigil: '⌘',
    telemetryLabel: 'WGPU COMPUTE · PROGRAMMABLE',
    cliSynopsis: 'Lluvia matricial programable acelerada en WGPU',
  },
  ChronosAeternum: {
    archetype: 'terminal-crt',
    cardShape: 'crt-monitor',
    fontMood: 'mono',
    accentPrimary: '#D8B36A',
    accentSecondary: '#2EE59D',
    sigil: '⏳',
    telemetryLabel: 'HOROLOGY · RUST INSTRUMENT',
    cliSynopsis: 'Instrumento horológico sagrado en Rust',
  },
  ChronosAeternumZen: {
    archetype: 'terminal-crt',
    cardShape: 'pill-frame',
    fontMood: 'editorial',
    accentPrimary: '#F5B056',
    accentSecondary: '#D8B36A',
    sigil: '◌',
    telemetryLabel: 'SPIRAL BREATH · ZEN RUST',
    cliSynopsis: 'Santuario digital del tiempo en espiral',
  },
  ChronosAeternumTUI: {
    archetype: 'terminal-crt',
    cardShape: 'crt-monitor',
    fontMood: 'mono',
    accentPrimary: '#2EE59D',
    accentSecondary: '#F5B056',
    sigil: '>_',
    telemetryLabel: 'TUI · TERMINAL SANCTUARY',
    cliSynopsis: 'Respiración e inventario temporal en terminal',
  },
  'greenmerald-tui-markdown-renderer': {
    archetype: 'terminal-crt',
    cardShape: 'crt-monitor',
    fontMood: 'mono',
    accentPrimary: '#2EE59D',
    accentSecondary: '#A7F3D0',
    sigil: '▓',
    telemetryLabel: 'RUST TUI · MARKDOWN ENGINE',
    cliSynopsis: 'Explorador y renderizador Markdown ultrarrápido',
  },
  'Silice-Protocol-AI-Driven-Development-Self-Indexing-Spec-Engine': {
    archetype: 'spec-blueprint',
    cardShape: 'blueprint-notch',
    fontMood: 'mono',
    accentPrimary: '#2EE59D',
    accentSecondary: '#F5B056',
    sigil: '⛭',
    telemetryLabel: 'SPEC-AS-SOURCE · ZERO ENTROPY',
    cliSynopsis: 'Auto-indexación AST + Git para cero entropía de tokens',
  },
  'MRHLG-Swarm-Engine': {
    archetype: 'swarm-mosaic',
    cardShape: 'hex-corner',
    fontMood: 'condensed',
    accentPrimary: '#F5B056',
    accentSecondary: '#2EE59D',
    sigil: '⊞',
    telemetryLabel: '3x3 MOSAIC · THESIS-SYNTHESIS',
    cliSynopsis: 'Tablero dialéctico 3×3 para evitar sesgo de confirmación',
  },
  'Agents-Question-First-Protocol': {
    archetype: 'spec-blueprint',
    cardShape: 'blueprint-notch',
    fontMood: 'mono',
    accentPrimary: '#F5B056',
    accentSecondary: '#D8B36A',
    sigil: '?',
    telemetryLabel: 'QOP · FIRST-CLASS QUESTIONS',
    cliSynopsis: 'Las preguntas como unidades base de decisión agéntica',
  },
  'The-Stelar-Nexus-Records': {
    archetype: 'orbital-cockpit',
    cardShape: 'arch-portal',
    fontMood: 'display',
    accentPrimary: '#7CE7C2',
    accentSecondary: '#F5B056',
    sigil: '🧬',
    telemetryLabel: '3D HELIX GALLERY · WEBGL',
    cliSynopsis: 'Museo espacial 3D de hélices ADN para repositorios',
  },
  SoundBoardStorytelling: {
    archetype: 'waveform-scope',
    cardShape: 'floating-glass',
    fontMood: 'display',
    accentPrimary: '#F5B056',
    accentSecondary: '#2EE59D',
    sigil: '♬',
    telemetryLabel: '12-PAD FOLEY · STORY ENGINE',
    cliSynopsis: 'Mesa sonora táctica y atmósferas reactivas para narrativa',
  },
  'Organic-Craft-Markers': {
    archetype: 'botanical-sanctuary',
    cardShape: 'blueprint-notch',
    fontMood: 'editorial',
    accentPrimary: '#2EE59D',
    accentSecondary: '#D8B36A',
    sigil: '⌖',
    telemetryLabel: 'BIO-COMPASS · SPATIAL PINS',
    cliSynopsis: 'Marcadores espaciales orgánicos y cartografía interactiva',
  },
  TribalMarkdownViewer: {
    archetype: 'tome-editorial',
    cardShape: 'tome-spine',
    fontMood: 'editorial',
    accentPrimary: '#D8B36A',
    accentSecondary: '#2EE59D',
    sigil: '❖',
    telemetryLabel: 'RITUAL FOLIO · DESKTOP MD',
    cliSynopsis: 'Lector ceremonial Markdown con ornamentación geométrica',
  },
  SudoKillMeetings: {
    archetype: 'terminal-crt',
    cardShape: 'bevel-cut',
    fontMood: 'mono',
    accentPrimary: '#2EE59D',
    accentSecondary: '#F5B056',
    sigil: '⚡',
    telemetryLabel: 'SIGKILL -9 · DEEP FOCUS 100%',
    cliSynopsis: 'Protocolo pragmático contra la fragmentación por reuniones',
  },
};

function hashSlug(slug: string): number {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) {
    h ^= slug.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function hslHex(hue: number, sat: number, light: number): string {
  const s = sat / 100;
  const l = light / 100;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + hue / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

export function getRepoVisualTheme(
  slug: string,
  constellation: string,
  language: string,
  domain: string
): RepoVisualTheme {
  const h = hashSlug(slug);
  const explicit = EXPLICIT_THEMES[slug] ?? {};

  const archetype = explicit.archetype ?? ARCHETYPES[h % ARCHETYPES.length];
  const cardShape = explicit.cardShape ?? SHAPES[(h >>> 4) % SHAPES.length];
  const fontMood = explicit.fontMood ?? MOODS[(h >>> 8) % MOODS.length];

  const baseHue =
    constellation === 'cinema-shaders'
      ? 152
      : constellation === 'ast-vcs'
        ? 44
        : constellation === 'juegos-bio'
          ? 168
          : constellation === 'ia-protocolos'
            ? 34
            : constellation === 'narrativa-mundos'
              ? 48
              : 162;

  const hue1 = (baseHue + ((h % 37) - 18) + 360) % 360;
  const hue2 = (hue1 + 115 + ((h >>> 5) % 45)) % 360;

  const accentPrimary = explicit.accentPrimary ?? hslHex(hue1, 76, 58);
  const accentSecondary = explicit.accentSecondary ?? hslHex(hue2, 74, 62);
  const surfaceTint = `hsla(${hue1}, 42%, 11%, 0.84)`;
  const imageUrl = EXCLUSIVE_RASTER_IMAGES[slug] ?? `/assets/repos/${slug}.svg`;
  const sigil = explicit.sigil ?? SIGILS[(h >>> 3) % SIGILS.length];
  const telemetryLabel =
    explicit.telemetryLabel ??
    `${language.toUpperCase()} · NODE #${((h % 899) + 100).toString(16).toUpperCase()}`;
  const cliSynopsis = explicit.cliSynopsis ?? domain;

  return {
    archetype,
    cardShape,
    fontMood,
    accentPrimary,
    accentSecondary,
    surfaceTint,
    imageUrl,
    sigil,
    telemetryLabel,
    cliSynopsis,
    svgPatternSeed: (h % 97) + 3,
    suggestedL2: ['inspect', 'asi-talk', 'tea-bits', 'theme-sync', 'card-png', 'copy-md', 'pin', 'open'],
  };
}
