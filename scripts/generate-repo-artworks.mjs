import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const FALLBACK_PATH = path.join(ROOT, 'src/data/github-fallback.json');
const OUT_DIR = path.join(ROOT, 'public/assets/repos');

/**
 * Must match EXCLUSIVE_RASTER_IMAGES in src/data/repo-card-themes.ts.
 * Every other repository receives a dedicated SVG here in public/assets/repos/${slug}.svg.
 */
const RASTER_SLUGS = new Set([
  'OculaVera',
  'Mandala-Weaver-VCS',
  'Sylva-Tectonica',
  'Swarms-Strategists',
  'Octochron',
  'GoLuminamics',
  'Hexa-Matrix-Core-64-Fases-AI',
  'Codex-Lithos-Bioma',
  'TerraNode-DSS',
  'Anima-Essentia',
  'La-Colision-de-los-Tres-Angulos',
  'plantacerium.github.io',
]);

const EXTRA_SLUGS = [
  'OculaVera',
  'Octochron',
  'Sylva-Tectonica',
  'Swarms-Strategists',
  'TerraNode-DSS',
  'Codex-Lithos-Bioma',
  'Planetfy-Arco-Fundacional',
  'Quantum-Meditation-Board',
];

function hashSlug(slug) {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) {
    h ^= slug.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function hsl(h, s, l) {
  return `hsl(${Math.round(h)}, ${s}%, ${l}%)`;
}

function escapeXml(str) {
  return str.replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[c]));
}

function starfieldLayer(seed) {
  return Array.from({ length: 28 }, (_, i) => {
    const px = 42 + (((seed * (i + 7) * 73) >>> 0) % 716);
    const py = 40 + (((seed * (i + 13) * 41) >>> 0) % 410);
    const r = (i % 5 === 0 ? 1.9 : 1.0);
    const op = (0.18 + ((i % 4) * 0.14)).toFixed(2);
    return `<circle cx="${px}" cy="${py}" r="${r}" fill="${i % 6 === 0 ? '#D8B36A' : '#F4F4F0'}" fill-opacity="${op}" />`;
  }).join('');
}

const BESPOKE_BUILDERS = {
  ChronosAeternumZen: () => {
    const spiral = Array.from({ length: 120 }, (_, i) => {
      const t = i * 0.22;
      const r = 10 + i * 1.48;
      return `${(400 + Math.cos(t) * r).toFixed(1)},${(242 + Math.sin(t) * r * 0.88).toFixed(1)}`;
    }).join(' ');
    const lunarPhases = Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
      const cx = (400 + Math.cos(a) * 182).toFixed(1);
      const cy = (242 + Math.sin(a) * 160).toFixed(1);
      return `<circle cx="${cx}" cy="${cy}" r="${i % 2 === 0 ? 7 : 4.5}" fill="${i % 2 === 0 ? '#F5B056' : '#2EE59D'}" fill-opacity="0.82" />`;
    }).join('');
    return `
      <circle cx="400" cy="242" r="192" fill="none" stroke="#D8B36A" stroke-opacity="0.22" stroke-dasharray="4 8" />
      <circle cx="400" cy="242" r="146" fill="none" stroke="#2EE59D" stroke-opacity="0.34" stroke-width="1.6" />
      <circle cx="400" cy="242" r="98" fill="none" stroke="#F5B056" stroke-opacity="0.28" />
      <polyline points="${spiral}" fill="none" stroke="#D8B36A" stroke-width="2.4" filter="url(#glow)" />
      ${lunarPhases}
      <line x1="400" y1="242" x2="400" y2="112" stroke="#F4F4F0" stroke-width="2.4" stroke-linecap="round" />
      <line x1="400" y1="242" x2="496" y2="288" stroke="#F5B056" stroke-width="3" stroke-linecap="round" />
      <circle cx="400" cy="242" r="12" fill="#060B0E" stroke="#2EE59D" stroke-width="3" />
    `;
  },

  'Planetfy-Arco-Fundacional': () => {
    return `
      <path d="M 85 385 Q 400 75 715 385" fill="none" stroke="#D8B36A" stroke-width="2.2" stroke-opacity="0.72" stroke-dasharray="6 6" />
      <path d="M 110 345 Q 400 135 690 345" fill="none" stroke="#2EE59D" stroke-width="1.6" stroke-opacity="0.55" />
      <circle cx="205" cy="268" r="56" fill="#0B1F24" stroke="#2EE59D" stroke-width="2.5" filter="url(#glow)" />
      <ellipse cx="205" cy="268" rx="88" ry="20" transform="rotate(-18 205 268)" fill="none" stroke="#D8B36A" stroke-width="1.8" stroke-opacity="0.78" />
      <circle cx="405" cy="176" r="76" fill="#131922" stroke="#F5B056" stroke-width="2.8" filter="url(#glow)" />
      <path d="M 352 162 Q 405 196 458 158" fill="none" stroke="#2EE59D" stroke-width="2" stroke-opacity="0.7" />
      <circle cx="605" cy="272" r="44" fill="#0E231D" stroke="#7CE7C2" stroke-width="2.2" />
      <path d="M 248 228 L 336 188 M 478 198 L 564 252" stroke="#F4F4F0" stroke-opacity="0.45" stroke-width="1.4" stroke-dasharray="3 4" />
      <polygon points="405,68 412,86 430,92 412,98 405,116 398,98 380,92 398,86" fill="#F5B056" />
    `;
  },

  RippleOscilloscope: () => {
    const waveA = Array.from({ length: 140 }, (_, i) => {
      const x = 112 + i * 4.15;
      const y = 225 + Math.sin(i * 0.24) * 58 * Math.cos(i * 0.045);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
    const lissajous = Array.from({ length: 120 }, (_, i) => {
      const t = (i / 119) * Math.PI * 2;
      const x = 400 + Math.sin(3 * t + 0.6) * 145;
      const y = 225 + Math.sin(2 * t) * 92;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
    const fftBars = Array.from({ length: 24 }, (_, i) => {
      const h = 14 + Math.round(Math.abs(Math.sin(i * 0.55) * 44));
      return `<rect x="${128 + i * 23}" y="${392 - h}" width="14" height="${h}" rx="3" fill="${i % 3 === 0 ? '#F5B056' : '#2EE59D'}" fill-opacity="0.78" />`;
    }).join('');
    return `
      <rect x="92" y="64" width="616" height="348" rx="18" fill="rgba(5,12,15,0.92)" stroke="#2EE59D" stroke-width="2.2" />
      <line x1="92" y1="225" x2="708" y2="225" stroke="#2EE59D" stroke-opacity="0.22" />
      <line x1="400" y1="64" x2="400" y2="338" stroke="#2EE59D" stroke-opacity="0.22" />
      <polyline points="${waveA}" fill="none" stroke="#F5B056" stroke-width="2" stroke-opacity="0.85" />
      <polyline points="${lissajous}" fill="none" stroke="#2EE59D" stroke-width="2.8" filter="url(#glow)" />
      <line x1="92" y1="338" x2="708" y2="338" stroke="#2EE59D" stroke-opacity="0.28" />
      ${fftBars}
    `;
  },

  'Oculavera-Studio-Alchemy': () => {
    const histogram = Array.from({ length: 26 }, (_, i) => {
      const h = 18 + Math.round(Math.sin((i / 25) * Math.PI) * 56 + ((i % 4) * 6));
      const col = i < 9 ? '#2EE59D' : i < 18 ? '#F5B056' : '#D8B36A';
      return `<rect x="${505 + i * 7}" y="${388 - h}" width="4.5" height="${h}" rx="2" fill="${col}" fill-opacity="0.85" />`;
    }).join('');
    return `
      <line x1="78" y1="242" x2="344" y2="242" stroke="#F4F4F0" stroke-width="4" filter="url(#glow)" />
      <polygon points="395,112 505,314 285,314" fill="rgba(46,229,157,0.10)" stroke="#52F2B8" stroke-width="2.8" filter="url(#glow)" />
      <line x1="448" y1="212" x2="710" y2="145" stroke="#2EE59D" stroke-width="3" />
      <line x1="464" y1="238" x2="715" y2="238" stroke="#F5B056" stroke-width="3" />
      <line x1="478" y1="266" x2="706" y2="326" stroke="#D8B36A" stroke-width="3" />
      <circle cx="176" cy="242" r="46" fill="none" stroke="#D8B36A" stroke-opacity="0.55" stroke-width="1.6" stroke-dasharray="6 4" />
      <circle cx="176" cy="242" r="26" fill="none" stroke="#2EE59D" stroke-width="2" />
      ${histogram}
    `;
  },

  SoundBoardStorytelling: () => {
    const pads = [];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 4; c++) {
        const x = 132 + c * 92;
        const y = 104 + r * 86;
        const lit = (r * 4 + c) % 3 === 0 || (r === 1 && c === 2);
        const col = lit ? (c % 2 === 0 ? '#F5B056' : '#2EE59D') : '#38575B';
        pads.push(`<rect x="${x}" y="${y}" width="74" height="68" rx="12" fill="${lit ? 'rgba(245,176,86,0.16)' : 'rgba(11,21,25,0.9)'}" stroke="${col}" stroke-width="${lit ? 2.4 : 1.5}" ${lit ? 'filter="url(#glow)"' : ''} />`);
        pads.push(`<circle cx="${x + 37}" cy="${y + 34}" r="${lit ? 11 : 6}" fill="${col}" fill-opacity="${lit ? 0.9 : 0.4}" />`);
      }
    }
    const faders = [0, 1, 2].map((i) => {
      const fx = 552 + i * 44;
      const knobY = 148 + ((i * 55) % 120);
      return `
        <rect x="${fx}" y="110" width="8" height="236" rx="4" fill="#10252A" />
        <rect x="${fx}" y="${knobY}" width="8" height="${346 - knobY}" rx="4" fill="${i === 1 ? '#2EE59D' : '#F5B056'}" />
        <rect x="${fx - 10}" y="${knobY - 8}" width="28" height="18" rx="5" fill="#F4F4F0" stroke="#060B0E" stroke-width="2" />
      `;
    }).join('');
    return `
      <rect x="98" y="72" width="604" height="328" rx="20" fill="rgba(8,16,20,0.9)" stroke="#F5B056" stroke-opacity="0.45" stroke-width="2" />
      ${pads.join('')}
      ${faders}
    `;
  },

  'Organic-Craft-Markers': () => {
    return `
      <path d="M 88 338 C 190 245, 295 360, 400 248 C 510 132, 600 280, 712 152" fill="none" stroke="#2EE59D" stroke-opacity="0.42" stroke-width="2" />
      <path d="M 88 265 C 215 160, 325 290, 435 190 C 540 96, 610 210, 712 110" fill="none" stroke="#D8B36A" stroke-opacity="0.34" stroke-width="1.6" stroke-dasharray="5 5" />
      <circle cx="240" cy="260" r="36" fill="rgba(46,229,157,0.12)" stroke="#2EE59D" stroke-width="2" />
      <path d="M 240 212 C 258 236, 258 262, 240 284 C 222 262, 222 236, 240 212 Z" fill="#2EE59D" filter="url(#glow)" />
      <circle cx="430" cy="212" r="46" fill="rgba(216,179,106,0.14)" stroke="#D8B36A" stroke-width="2.2" />
      <polygon points="430,174 446,212 430,250 414,212" fill="#F5B056" filter="url(#glow)" />
      <circle cx="595" cy="186" r="32" fill="rgba(46,229,157,0.12)" stroke="#7CE7C2" stroke-width="2" />
      <circle cx="595" cy="186" r="10" fill="#2EE59D" />
      <line x1="240" y1="260" x2="430" y2="212" stroke="#F4F4F0" stroke-width="1.8" stroke-dasharray="4 4" stroke-opacity="0.6" />
      <line x1="430" y1="212" x2="595" y2="186" stroke="#2EE59D" stroke-width="1.8" stroke-dasharray="4 4" stroke-opacity="0.7" />
    `;
  },

  TribalMarkdownViewer: () => {
    const linesLeft = [165, 195, 225, 255, 285, 315].map((y, i) =>
      `<rect x="176" y="${y}" width="${i === 0 ? 150 : 120 + (i % 3) * 28}" height="10" rx="5" fill="${i === 0 ? '#D8B36A' : '#2EE59D'}" fill-opacity="${i === 0 ? 0.9 : 0.48}" />`
    ).join('');
    const linesRight = [165, 195, 225, 255, 285, 315].map((y, i) =>
      `<rect x="434" y="${y}" width="${i === 2 ? 165 : 130 + (i % 2) * 35}" height="10" rx="5" fill="${i % 2 === 0 ? '#F4F4F0' : '#D8B36A'}" fill-opacity="${i === 0 ? 0.85 : 0.42}" />`
    ).join('');
    return `
      <rect x="120" y="84" width="560" height="316" rx="16" fill="rgba(9,18,22,0.92)" stroke="#D8B36A" stroke-width="2.4" />
      <line x1="400" y1="84" x2="400" y2="400" stroke="#D8B36A" stroke-opacity="0.45" stroke-width="2" />
      <polyline points="142,108 164,130 142,152 164,174 142,196 164,218 142,240" fill="none" stroke="#2EE59D" stroke-width="2" />
      <polyline points="658,108 636,130 658,152 636,174 658,196 636,218 658,240" fill="none" stroke="#2EE59D" stroke-width="2" />
      ${linesLeft}
      ${linesRight}
      <polygon points="400,206 426,242 400,278 374,242" fill="#060B0E" stroke="#F5B056" stroke-width="2.4" filter="url(#glow)" />
      <circle cx="400" cy="242" r="7" fill="#2EE59D" />
    `;
  },

  SudoKillMeetings: () => {
    return `
      <rect x="115" y="78" width="570" height="328" rx="16" fill="rgba(7,12,15,0.95)" stroke="#2EE59D" stroke-width="2.2" />
      <line x1="115" y1="122" x2="685" y2="122" stroke="#2EE59D" stroke-opacity="0.35" />
      <circle cx="148" cy="100" r="6" fill="#F5B056" />
      <circle cx="170" cy="100" r="6" fill="#D8B36A" />
      <circle cx="192" cy="100" r="6" fill="#2EE59D" />
      <polygon points="400,144 474,186 474,270 400,312 326,270 326,186" fill="rgba(245,176,86,0.10)" stroke="#F5B056" stroke-width="2.4" />
      <path d="M 412 164 L 372 232 L 404 232 L 386 292 L 434 218 L 400 218 Z" fill="#2EE59D" filter="url(#glow)" />
      <line x1="336" y1="296" x2="464" y2="164" stroke="#F5B056" stroke-width="2.6" stroke-opacity="0.7" />
      <rect x="165" y="340" width="470" height="16" rx="8" fill="#102127" stroke="#2EE59D" stroke-opacity="0.4" />
      <rect x="165" y="340" width="446" height="16" rx="8" fill="#2EE59D" fill-opacity="0.82" />
    `;
  },

  CodeLumer: () => {
    const columns = Array.from({ length: 12 }, (_, i) => {
      const h = 48 + ((i * 37) % 160);
      return `<rect x="${155 + i * 42}" y="${336 - h}" width="24" height="${h}" rx="6" fill="${i % 2 === 0 ? '#2EE59D' : '#D8B36A'}" fill-opacity="0.76" />`;
    }).join('');
    return `
      <circle cx="400" cy="196" r="138" fill="none" stroke="#2EE59D" stroke-opacity="0.28" stroke-dasharray="5 5" />
      ${columns}
      <circle cx="400" cy="170" r="34" fill="#060B0E" stroke="#F5B056" stroke-width="2.6" filter="url(#glow)" />
    `;
  },

  ResonantPlanet: () => {
    const rings = [110, 142, 174].map((r, i) =>
      `<circle cx="400" cy="242" r="${r}" fill="none" stroke="${i === 1 ? '#F5B056' : '#2EE59D'}" stroke-opacity="${0.52 - i * 0.12}" stroke-width="${2.2 - i * 0.4}" stroke-dasharray="${i === 2 ? '8 6' : ''}" />`
    ).join('');
    return `
      ${rings}
      <circle cx="400" cy="242" r="78" fill="#0D2523" stroke="#2EE59D" stroke-width="2.6" filter="url(#glow)" />
      <path d="M 332 232 Q 368 202, 402 242 T 468 242" fill="none" stroke="#D8B36A" stroke-width="2.6" />
      <path d="M 342 262 Q 378 286, 412 252 T 458 262" fill="none" stroke="#2EE59D" stroke-width="2.2" />
    `;
  },

  GeoLuminamics: () => `
    <polygon points="400,88 548,242 400,396 252,242" fill="rgba(91,232,200,0.08)" stroke="#5BE8C8" stroke-width="2.5" filter="url(#glow)" />
    <polygon points="400,142 496,242 400,342 304,242" fill="none" stroke="#D8B36A" stroke-width="1.8" />
    <line x1="90" y1="242" x2="710" y2="242" stroke="#2EE59D" stroke-width="2.2" stroke-opacity="0.8" />
    <line x1="252" y1="242" x2="640" y2="112" stroke="#F5B056" stroke-width="2.2" />
    <line x1="252" y1="242" x2="640" y2="372" stroke="#5BE8C8" stroke-width="2.2" />
  `,

  PowerMatrixRain: () => {
    const cols = Array.from({ length: 18 }, (_, c) => {
      const x = 115 + c * 34;
      const top = 68 + ((c * 29) % 110);
      const len = 110 + ((c * 43) % 150);
      return `
        <line x1="${x}" y1="${top}" x2="${x}" y2="${top + len}" stroke="${c % 4 === 0 ? '#D8B36A' : '#38F2A8'}" stroke-width="3" stroke-opacity="0.72" stroke-dasharray="10 6" />
        <circle cx="${x}" cy="${top + len}" r="4.5" fill="#F4F4F0" filter="url(#glow)" />
      `;
    }).join('');
    return cols;
  },

  GaiaHumanSynapse: () => `
    <circle cx="245" cy="242" r="64" fill="rgba(46,229,157,0.12)" stroke="#2EE59D" stroke-width="2.4" />
    <circle cx="555" cy="242" r="64" fill="rgba(245,176,86,0.12)" stroke="#F5B056" stroke-width="2.4" />
    <path d="M 309 224 C 370 164, 430 320, 491 224" fill="none" stroke="#2EE59D" stroke-width="2.8" filter="url(#glow)" />
    <path d="M 309 260 C 370 320, 430 164, 491 260" fill="none" stroke="#D8B36A" stroke-width="2.2" />
    <circle cx="400" cy="242" r="14" fill="#060B0E" stroke="#F4F4F0" stroke-width="2.5" />
  `,

  Gocurvicnamics: () => `
    <path d="M 110 340 Q 400 72 690 340" fill="none" stroke="#2EE59D" stroke-width="2.4" />
    <path d="M 110 144 Q 400 412 690 144" fill="none" stroke="#F5B056" stroke-width="2.4" />
    <circle cx="265" cy="230" r="22" fill="#060B0E" stroke="#2EE59D" stroke-width="3" filter="url(#glow)" />
    <circle cx="400" cy="242" r="28" fill="#060B0E" stroke="#D8B36A" stroke-width="3" filter="url(#glow)" />
    <circle cx="535" cy="254" r="22" fill="#060B0E" stroke="#F5B056" stroke-width="3" filter="url(#glow)" />
  `,

  'The-Stelar-Nexus-Records': () => {
    const helixA = Array.from({ length: 38 }, (_, i) => `${110 + i * 15.5},${(242 + Math.sin(i * 0.42) * 86).toFixed(1)}`).join(' ');
    const helixB = Array.from({ length: 38 }, (_, i) => `${110 + i * 15.5},${(242 - Math.sin(i * 0.42) * 86).toFixed(1)}`).join(' ');
    const rungs = Array.from({ length: 12 }, (_, i) => {
      const idx = i * 3 + 2;
      const x = 110 + idx * 15.5;
      const y1 = 242 + Math.sin(idx * 0.42) * 86;
      const y2 = 242 - Math.sin(idx * 0.42) * 86;
      return `<line x1="${x.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#D8B36A" stroke-opacity="0.55" stroke-width="2" />`;
    }).join('');
    return `
      ${rungs}
      <polyline points="${helixA}" fill="none" stroke="#2EE59D" stroke-width="3" filter="url(#glow)" />
      <polyline points="${helixB}" fill="none" stroke="#F5B056" stroke-width="3" filter="url(#glow)" />
    `;
  },

  MayanCalendar: () => {
    const teeth = Array.from({ length: 20 }, (_, i) => {
      const a = (i / 20) * Math.PI * 2;
      const x1 = (400 + Math.cos(a) * 124).toFixed(1);
      const y1 = (242 + Math.sin(a) * 124).toFixed(1);
      const x2 = (400 + Math.cos(a) * 168).toFixed(1);
      const y2 = (242 + Math.sin(a) * 168).toFixed(1);
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${i % 5 === 0 ? '#F5B056' : '#D8B36A'}" stroke-width="${i % 5 === 0 ? 3 : 1.6}" />`;
    }).join('');
    return `
      <circle cx="400" cy="242" r="176" fill="none" stroke="#D8B36A" stroke-width="2.4" />
      <circle cx="400" cy="242" r="114" fill="none" stroke="#2EE59D" stroke-width="2.2" />
      ${teeth}
      <polygon points="400,174 468,242 400,310 332,242" fill="#060B0E" stroke="#F5B056" stroke-width="2.5" filter="url(#glow)" />
      <circle cx="400" cy="242" r="16" fill="#2EE59D" />
    `;
  },
};

function buildDomainSvg(slug, language, description) {
  const h = hashSlug(slug);
  const hue1 = (h % 140) + 125;
  const hue2 = ((h >>> 6) % 52) + 28;
  const c1 = hsl(hue1, 78, 56);
  const c2 = hsl(hue2, 86, 62);
  const cDark = hsl(hue1, 45, 10);
  const hay = `${slug} ${description || ''} ${language || ''}`.toLowerCase();

  let motif = BESPOKE_BUILDERS[slug]?.() ?? '';

  if (!motif && /(ast|vcs|silice|mapper|trace|spec|parity|git)/.test(hay)) {
    const branches = 6 + (h % 4);
    const lines = [];
    const nodes = [];
    for (let i = 0; i < branches; i++) {
      const a = (i / branches) * Math.PI * 2 + (h % 9) * 0.15;
      const x1 = 400 + Math.cos(a) * 145;
      const y1 = 242 + Math.sin(a) * 102;
      const x2 = 400 + Math.cos(a + 0.35) * 235;
      const y2 = 242 + Math.sin(a + 0.35) * 150;
      lines.push(`<line x1="400" y1="242" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="${c1}" stroke-width="2.2" stroke-opacity="0.78" />`);
      lines.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c2}" stroke-width="1.5" stroke-opacity="0.58" stroke-dasharray="5 5" />`);
      nodes.push(`<circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="10" fill="#060B0E" stroke="${c1}" stroke-width="2.5" />`);
      nodes.push(`<circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="6" fill="${c2}" />`);
    }
    motif = `
      <circle cx="400" cy="242" r="175" fill="none" stroke="${c1}" stroke-opacity="0.22" stroke-dasharray="4 6" />
      <circle cx="400" cy="242" r="95" fill="none" stroke="${c2}" stroke-opacity="0.3" />
      ${lines.join('\n      ')}
      ${nodes.join('\n      ')}
      <polygon points="400,214 428,242 400,270 372,242" fill="${cDark}" stroke="${c2}" stroke-width="2.8" filter="url(#glow)" />
    `;
  } else if (!motif && /(chronos|quantum|spiral|clock|time|meditation)/.test(hay)) {
    const ticks = Array.from({ length: 24 }, (_, i) => {
      const a = (i / 24) * Math.PI * 2;
      const rIn = i % 3 === 0 ? 118 : 132;
      const rOut = 148;
      return `<line x1="${(400 + Math.cos(a) * rIn).toFixed(1)}" y1="${(242 + Math.sin(a) * rIn).toFixed(1)}" x2="${(400 + Math.cos(a) * rOut).toFixed(1)}" y2="${(242 + Math.sin(a) * rOut).toFixed(1)}" stroke="${i % 3 === 0 ? c2 : c1}" stroke-width="${i % 3 === 0 ? 2.6 : 1.4}" />`;
    }).join('');
    const spiralPts = Array.from({ length: 64 }, (_, i) => {
      const t = i * 0.27 + (h % 5);
      const r = 10 + i * 2.5;
      return `${(400 + Math.cos(t) * r).toFixed(1)},${(242 + Math.sin(t) * r).toFixed(1)}`;
    }).join(' ');
    motif = `
      <circle cx="400" cy="242" r="168" fill="none" stroke="${c2}" stroke-opacity="0.36" stroke-width="1.6" />
      <circle cx="400" cy="242" r="108" fill="none" stroke="${c1}" stroke-opacity="0.32" stroke-dasharray="3 6" />
      ${ticks}
      <polyline points="${spiralPts}" fill="none" stroke="${c1}" stroke-width="2.6" stroke-linecap="round" filter="url(#glow)" />
      <circle cx="400" cy="242" r="11" fill="${c2}" />
    `;
  } else if (!motif && /(swarm|agent|socratic|question|mrhlg|coop|iterable|arena|lux|resonax)/.test(hay)) {
    const cells = [];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const cx = 250 + c * 150;
        const cy = 128 + r * 112;
        const active = (h + r * 3 + c) % 2 === 0;
        cells.push(`<rect x="${cx - 44}" y="${cy - 32}" width="88" height="64" rx="12" fill="${active ? cDark : 'rgba(6,11,14,0.85)'}" stroke="${active ? c1 : c2}" stroke-width="${active ? 2.4 : 1.5}" stroke-opacity="0.88" />`);
        cells.push(`<circle cx="${cx}" cy="${cy}" r="${active ? 9 : 5.5}" fill="${active ? c2 : c1}" />`);
      }
    }
    motif = `
      <line x1="250" y1="128" x2="550" y2="352" stroke="${c1}" stroke-opacity="0.34" stroke-width="1.8" />
      <line x1="550" y1="128" x2="250" y2="352" stroke="${c2}" stroke-opacity="0.34" stroke-width="1.8" />
      ${cells.join('\n      ')}
    `;
  } else if (!motif && /(tui|greenmerald|markdown|zola|pointer|notes|terminal|escritura|mandala-weaver$)/.test(hay)) {
    const bars = Array.from({ length: 7 }, (_, i) => {
      const w = 160 + ((h >> (i * 2)) % 260);
      const y = 140 + i * 32;
      return `<rect x="165" y="${y}" width="${w}" height="12" rx="6" fill="${i % 2 === 0 ? c1 : c2}" fill-opacity="${0.34 + (i % 3) * 0.22}" />`;
    }).join('');
    motif = `
      <rect x="118" y="68" width="564" height="340" rx="16" fill="rgba(6,11,14,0.9)" stroke="${c1}" stroke-width="2.2" />
      <line x1="118" y1="110" x2="682" y2="110" stroke="${c1}" stroke-opacity="0.35" />
      <circle cx="152" cy="89" r="6" fill="${c2}" />
      <circle cx="174" cy="89" r="6" fill="${c1}" />
      <circle cx="196" cy="89" r="6" fill="#F4F4F0" fill-opacity="0.45" />
      ${bars}
    `;
  } else if (!motif) {
    const waves = Array.from({ length: 4 }, (_, wIdx) => {
      const pts = Array.from({ length: 34 }, (_, xIdx) => {
        const x = 86 + xIdx * 19;
        const y = 242 + Math.sin(xIdx * 0.42 + wIdx * 1.1 + (h % 7)) * (46 + wIdx * 14);
        return `${x},${y.toFixed(1)}`;
      }).join(' ');
      return `<polyline points="${pts}" fill="none" stroke="${wIdx % 2 === 0 ? c1 : c2}" stroke-width="${2.6 - wIdx * 0.35}" stroke-opacity="0.82" />`;
    }).join('');
    motif = `
      <circle cx="400" cy="242" r="155" fill="none" stroke="${c1}" stroke-opacity="0.25" stroke-width="1.6" />
      ${waves}
      <circle cx="400" cy="242" r="20" fill="#060B0E" stroke="${c2}" stroke-width="2.8" filter="url(#glow)" />
    `;
  }

  const label = escapeXml(slug.slice(0, 36));
  const langLabel = escapeXml((language || 'MULTI-STACK').toUpperCase());

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
  <defs>
    <filter id="glow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="4.5" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <radialGradient id="g1" cx="25%" cy="22%" r="75%">
      <stop offset="0%" stop-color="${c1}" stop-opacity="0.24" />
      <stop offset="55%" stop-color="#081217" stop-opacity="0.96" />
      <stop offset="100%" stop-color="#060B0E" stop-opacity="1" />
    </radialGradient>
    <radialGradient id="g2" cx="82%" cy="82%" r="60%">
      <stop offset="0%" stop-color="${c2}" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#060B0E" stop-opacity="0" />
    </radialGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#F4F4F0" stroke-opacity="0.04" stroke-width="1" />
    </pattern>
  </defs>
  <rect width="800" height="500" fill="#060B0E" />
  <rect width="800" height="500" fill="url(#g1)" />
  <rect width="800" height="500" fill="url(#g2)" />
  <rect width="800" height="500" fill="url(#grid)" />
  ${starfieldLayer(h)}
  ${motif}
  <rect x="28" y="28" width="744" height="444" rx="14" fill="none" stroke="${c1}" stroke-opacity="0.28" />
  <text x="48" y="446" fill="${c2}" font-family="monospace" font-size="14" letter-spacing="1.4">${langLabel} // ${label}</text>
</svg>
`;
}

async function main() {
  const raw = await fs.readFile(FALLBACK_PATH, 'utf8');
  const data = JSON.parse(raw);
  const allEntries = new Map();

  for (const r of data.repos || []) {
    allEntries.set(r.name, { name: r.name, language: r.language || 'Multi-Stack', description: r.description || '' });
  }
  for (const slug of EXTRA_SLUGS) {
    if (!allEntries.has(slug)) {
      allEntries.set(slug, { name: slug, language: 'Godot / Multi', description: slug });
    }
  }

  await fs.mkdir(OUT_DIR, { recursive: true });
  let created = 0;

  for (const [slug, info] of allEntries.entries()) {
    if (RASTER_SLUGS.has(slug)) continue;
    const svg = buildDomainSvg(slug, info.language, info.description);
    await fs.writeFile(path.join(OUT_DIR, `${slug}.svg`), svg, 'utf8');
    created += 1;
  }

  console.log(`[generate-repo-artworks] Generated ${created} bespoke SVG artworks in public/assets/repos/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
