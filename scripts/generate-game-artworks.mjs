import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public/assets/games');

function escapeXml(str) {
  return str.replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[c]));
}

function wrapPoster(title, subtitle, c1, c2, bodySvg) {
  const safeTitle = escapeXml(title);
  const safeSub = escapeXml(subtitle);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540">
  <defs>
    <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="5" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <radialGradient id="bgA" cx="25%" cy="22%" r="75%">
      <stop offset="0%" stop-color="${c1}" stop-opacity="0.26" />
      <stop offset="55%" stop-color="#081217" stop-opacity="0.96" />
      <stop offset="100%" stop-color="#060B0E" stop-opacity="1" />
    </radialGradient>
    <radialGradient id="bgB" cx="82%" cy="80%" r="60%">
      <stop offset="0%" stop-color="${c2}" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#060B0E" stop-opacity="0" />
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#F4F4F0" stroke-opacity="0.045" stroke-width="1" />
    </pattern>
  </defs>
  <rect width="960" height="540" fill="#060B0E" />
  <rect width="960" height="540" fill="url(#bgA)" />
  <rect width="960" height="540" fill="url(#bgB)" />
  <rect width="960" height="540" fill="url(#grid)" />
  ${bodySvg}
  <rect x="24" y="24" width="912" height="492" rx="16" fill="none" stroke="${c1}" stroke-opacity="0.32" stroke-width="1.5" />
  <text x="52" y="476" fill="#F4F4F0" font-family="Space Grotesk, sans-serif" font-size="22" font-weight="700" letter-spacing="0.5">${safeTitle}</text>
  <text x="52" y="498" fill="${c2}" font-family="monospace" font-size="13" letter-spacing="1.4">${safeSub}</text>
</svg>
`;
}

function buildGeoLuminamics() {
  const nodes = [
    [480, 96],
    [664, 248],
    [594, 412],
    [366, 412],
    [296, 248],
  ];
  const poly = nodes.map((p) => p.join(',')).join(' ');
  const innerPoly = nodes.map(([x, y]) => `${480 + (x - 480) * 0.56},${260 + (y - 260) * 0.56}`).join(' ');
  const rays = `
    <line x1="90" y1="252" x2="296" y2="248" stroke="#F4F4F0" stroke-width="3.6" filter="url(#glow)" />
    <line x1="296" y1="248" x2="664" y2="248" stroke="#5BE8C8" stroke-width="2.5" stroke-opacity="0.85" />
    <line x1="296" y1="248" x2="594" y2="412" stroke="#F5B056" stroke-width="2.5" stroke-opacity="0.85" />
    <line x1="296" y1="248" x2="480" y2="96" stroke="#D8B36A" stroke-width="2.5" stroke-opacity="0.85" />
    <line x1="664" y1="248" x2="870" y2="148" stroke="#2EE59D" stroke-width="3" filter="url(#glow)" />
    <line x1="664" y1="248" x2="870" y2="298" stroke="#F5B056" stroke-width="2.8" filter="url(#glow)" />
    <line x1="594" y1="412" x2="855" y2="438" stroke="#5BE8C8" stroke-width="2.4" />
  `;
  const corners = nodes
    .map(
      ([x, y], i) =>
        `<circle cx="${x}" cy="${y}" r="8" fill="#060B0E" stroke="${i % 2 === 0 ? '#5BE8C8' : '#F5B056'}" stroke-width="2.6" filter="url(#glow)" />`
    )
    .join('');

  return wrapPoster(
    'GeoLuminamics',
    'PHOTON GEOMETRY ENGINE // REFRACCIÓN & FLUJO ARMÓNICO',
    '#5BE8C8',
    '#D8B36A',
    `
      <circle cx="480" cy="260" r="196" fill="none" stroke="#5BE8C8" stroke-opacity="0.18" stroke-dasharray="6 8" />
      <polygon points="${poly}" fill="rgba(91,232,200,0.08)" stroke="#5BE8C8" stroke-width="2.6" filter="url(#glow)" />
      <polygon points="${innerPoly}" fill="none" stroke="#D8B36A" stroke-width="1.8" stroke-opacity="0.72" />
      ${rays}
      ${corners}
      <circle cx="480" cy="260" r="14" fill="#F4F4F0" filter="url(#glow)" />
    `
  );
}

function buildGocurvicnamics() {
  const stones = [
    [225, 224, '#2EE59D', 18],
    [392, 165, '#F5B056', 22],
    [525, 272, '#D8B36A', 26],
    [682, 198, '#2EE59D', 19],
    [742, 332, '#F5B056', 17],
  ]
    .map(
      ([x, y, col, r]) => `
        <circle cx="${x}" cy="${y}" r="${r + 12}" fill="none" stroke="${col}" stroke-opacity="0.28" stroke-dasharray="4 4" />
        <circle cx="${x}" cy="${y}" r="${r}" fill="#060B0E" stroke="${col}" stroke-width="3" filter="url(#glow)" />
        <circle cx="${x}" cy="${y}" r="5" fill="${col}" />
      `
    )
    .join('');

  return wrapPoster(
    'Gocurvicnamics',
    'KINETIC CURVED STRATEGY // ÓRBITAS NO EUCLÍDEAS EN TIEMPO INFINITO',
    '#2EE59D',
    '#F5B056',
    `
      <path d="M 105 365 Q 480 42 855 365" fill="none" stroke="#2EE59D" stroke-width="2.6" filter="url(#glow)" />
      <path d="M 105 135 Q 480 458 855 135" fill="none" stroke="#F5B056" stroke-width="2.4" stroke-opacity="0.88" />
      <path d="M 160 280 C 310 110, 620 400, 815 190" fill="none" stroke="#D8B36A" stroke-width="2.2" stroke-dasharray="8 6" />
      <ellipse cx="480" cy="252" rx="310" ry="140" fill="none" stroke="#F4F4F0" stroke-opacity="0.12" />
      <ellipse cx="480" cy="252" rx="205" ry="92" fill="none" stroke="#2EE59D" stroke-opacity="0.22" />
      ${stones}
    `
  );
}

function buildLuxLogicArena() {
  const cells = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 6; c++) {
      const x = 198 + c * 94;
      const y = 92 + r * 84;
      cells.push(`<rect x="${x}" y="${y}" width="82" height="72" rx="8" fill="rgba(8,18,22,0.72)" stroke="#2EE59D" stroke-opacity="0.16" />`);
    }
  }
  return wrapPoster(
    'LuxLogicArena',
    'AI VS AI OPTICAL COLISEUM // LÁSERES COHERENTES & HEURÍSTICA ESPACIAL',
    '#38F2A8',
    '#F5B056',
    `
      ${cells.join('')}
      <!-- Emerald Agent Emitter -->
      <circle cx="152" cy="128" r="24" fill="#060B0E" stroke="#2EE59D" stroke-width="3" filter="url(#glow)" />
      <polyline points="176,128 334,128 334,296 520,296 520,212 708,212" fill="none" stroke="#2EE59D" stroke-width="3.6" filter="url(#glow)" />
      <!-- Amber Agent Emitter -->
      <circle cx="808" cy="380" r="24" fill="#060B0E" stroke="#F5B056" stroke-width="3" filter="url(#glow)" />
      <polyline points="784,380 614,380 614,128 428,128 428,380 240,380" fill="none" stroke="#F5B056" stroke-width="3.4" filter="url(#glow)" />
      <!-- Optical Mirrors -->
      <line x1="316" y1="110" x2="352" y2="146" stroke="#F4F4F0" stroke-width="4" />
      <line x1="596" y1="110" x2="632" y2="146" stroke="#F4F4F0" stroke-width="4" />
      <polygon points="480,224 510,254 480,284 450,254" fill="#060B0E" stroke="#D8B36A" stroke-width="2.8" filter="url(#glow)" />
    `
  );
}

function buildResonantPlanet() {
  const bars = Array.from({ length: 42 }, (_, i) => {
    const x = 140 + i * 16.5;
    const h = 14 + Math.round(Math.abs(Math.sin(i * 0.48) * 52 + Math.cos(i * 0.21) * 26));
    return `<rect x="${x.toFixed(1)}" y="${262 - h / 2}" width="9" height="${h}" rx="4" fill="${i % 3 === 0 ? '#F5B056' : '#2EE59D'}" fill-opacity="0.46" />`;
  }).join('');

  return wrapPoster(
    'ResonantPlanet',
    'BIOSFERA SÓNICA INTERACTIVA // AUDIO → ESTRATOS GEOLÓGICOS VIVOS',
    '#2EE59D',
    '#D8B36A',
    `
      ${bars}
      <circle cx="480" cy="260" r="176" fill="none" stroke="#D8B36A" stroke-opacity="0.28" stroke-dasharray="6 7" stroke-width="1.8" />
      <circle cx="480" cy="260" r="138" fill="none" stroke="#2EE59D" stroke-opacity="0.48" stroke-width="2.2" />
      <circle cx="480" cy="260" r="98" fill="#0B221E" stroke="#2EE59D" stroke-width="3" filter="url(#glow)" />
      <path d="M 392 246 Q 436 205, 480 248 T 568 248" fill="none" stroke="#F5B056" stroke-width="2.8" />
      <path d="M 402 280 Q 446 312, 490 272 T 558 278" fill="none" stroke="#D8B36A" stroke-width="2.4" />
    `
  );
}

function buildMrhlg() {
  const cells = [];
  const labels = ['TESIS', 'FLUJO', 'ECO', 'SEÑAL', 'NÚCLEO', 'MEMORIA', 'PRISMA', 'CAOS', 'SÍNTESIS'];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const idx = r * 3 + c;
      const x = 252 + c * 158;
      const y = 84 + r * 114;
      const isCenter = idx === 4;
      const col = isCenter ? '#F5B056' : idx % 2 === 0 ? '#2EE59D' : '#D8B36A';
      cells.push(`
        <rect x="${x}" y="${y}" width="136" height="92" rx="14" fill="${isCenter ? 'rgba(245,176,86,0.16)' : 'rgba(9,19,24,0.9)'}" stroke="${col}" stroke-width="${isCenter ? 2.8 : 1.8}" ${isCenter ? 'filter="url(#glow)"' : ''} />
        <circle cx="${x + 68}" cy="${y + 38}" r="${isCenter ? 13 : 8}" fill="${col}" />
        <text x="${x + 68}" y="${y + 72}" text-anchor="middle" fill="#F4F4F0" font-family="monospace" font-size="11" letter-spacing="1">${labels[idx]}</text>
      `);
    }
  }

  return wrapPoster(
    'Metamorphic Resonance (MRHLG)',
    'COGNITIVE MEMORY MODULES // DIALÉCTICA 3×3 & CONSCIENCIA LÚDICA',
    '#F5B056',
    '#2EE59D',
    `
      <line x1="320" y1="130" x2="636" y2="358" stroke="#2EE59D" stroke-opacity="0.38" stroke-width="2" />
      <line x1="636" y1="130" x2="320" y2="358" stroke="#F5B056" stroke-opacity="0.38" stroke-width="2" />
      <circle cx="480" cy="244" r="196" fill="none" stroke="#D8B36A" stroke-opacity="0.22" stroke-dasharray="5 7" />
      ${cells.join('')}
    `
  );
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const files = {
    'geoluminamics-art.svg': buildGeoLuminamics(),
    'gocurvicnamics-art.svg': buildGocurvicnamics(),
    'luxlogicarena-art.svg': buildLuxLogicArena(),
    'resonantplanet-art.svg': buildResonantPlanet(),
    'mrhlg-art.svg': buildMrhlg(),
  };

  for (const [name, content] of Object.entries(files)) {
    await fs.writeFile(path.join(OUT_DIR, name), content, 'utf8');
  }

  console.log(`[generate-game-artworks] Generated ${Object.keys(files).length} bespoke SVG game artworks in public/assets/games/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
