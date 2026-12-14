import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const BANNED_CLICHES = [
  '¿en qué puedo ayudarte',
  'asistente virtual',
  'como inteligencia artificial',
  'descubre mis proyectos',
];

const SPOTLIGHT_EIGHT = [
  'ChronosAeternumZen',
  'Planetfy-Arco-Fundacional',
  'RippleOscilloscope',
  'Oculavera-Studio-Alchemy',
  'SoundBoardStorytelling',
  'Organic-Craft-Markers',
  'TribalMarkdownViewer',
  'SudoKillMeetings',
];

function assert(condition, message) {
  if (!condition) {
    throw new Error(`[verify-dist] FAILED: ${message}`);
  }
}

async function readRequired(relPath) {
  const full = path.join(DIST, relPath);
  const content = await fs.readFile(full, 'utf8');
  assert(content.trim().length > 0, `dist/${relPath} is empty`);
  return content;
}

async function main() {
  const requiredHtml = [
    'index.html',
    'games/index.html',
    'comics/index.html',
    'blog/index.html',
    'tripulacion/index.html',
    'oculavera/index.html',
    'oculavera-privacy-policy/index.html',
    'octochron/index.html',
    'quantum-meditation-board/index.html',
  ];

  for (const rel of requiredHtml) {
    await readRequired(rel);
  }

  const indexHtml = await readRequired('index.html');
  assert(
    indexHtml.includes('tJE-022930kyVu8QOJR6qN86W2QqznZ1YMCm5syF2r0'),
    'google-site-verification meta tag missing from dist/index.html'
  );
  assert(
    indexHtml.includes('type="text/markdown"') &&
      indexHtml.includes('href="/llms-full.txt"') &&
      indexHtml.includes('/api/comics.json') &&
      indexHtml.includes('/api/voices.json'),
    'Agent-First alternate llms-full.txt or new /api endpoint links missing from dist/index.html'
  );
  assert(indexHtml.includes('Infinity Dreamer'), 'Hero subtitle Infinity Dreamer missing');
  assert(
    indexHtml.includes('Creator of Softwares, Games, Apps, Books.'),
    'Hero tagline missing'
  );
  assert(!indexHtml.includes('cli-random-btn'), 'Removed Aleatorio button still present in dist/index.html');
  assert(indexHtml.includes('id="mapa-mandala"'), 'Open Mandala section #mapa-mandala missing from dist/index.html');
  assert(
    indexHtml.includes('id="xeno-flora-margins"') &&
      indexHtml.includes('photo-vein') &&
      indexHtml.includes('data-flora-track="left"') &&
      indexHtml.includes('data-flora-track="right"') &&
      [0, 1, 2, 3, 4, 5, 6, 7].every((v) => indexHtml.includes(`data-flora-variant="${v}"`)),
    'XenoFlora 8 botanical variants or canopy tracks missing from dist/index.html'
  );
  assert(
    indexHtml.includes('id="hud-audio-popover"') && indexHtml.includes('id="hud-audio-vol"'),
    'HUD Audio popover or volume slider missing from dist/index.html'
  );
  assert(
    indexHtml.includes('data-lang-btn="es"') &&
      indexHtml.includes('data-lang-btn="en"') &&
      indexHtml.includes('data-i18n='),
    'ES/EN i18n selector or attributes missing from dist/index.html'
  );

  // Top nav must have exact 6 items: Spaceship, Games, Comics, Bitacora, Oculavera, Meditation
  const navMatch = indexHtml.match(/id="hud-nav-links"[\s\S]*?<\/ul>/);
  assert(Boolean(navMatch), 'Could not locate #hud-nav-links in dist/index.html');
  const navHtml = navMatch[0];
  const linkTexts = Array.from(navHtml.matchAll(/<a[^>]*>([^<]+)<\/a>/g)).map((m) => m[1].trim());
  assert(
    JSON.stringify(linkTexts) ===
      JSON.stringify(['Spaceship', 'Games', 'Comics', 'Bitacora', 'Oculavera', 'Meditation']),
    `Unexpected top nav links: ${JSON.stringify(linkTexts)}`
  );

  // YouTube Audiovisual Studio: no embedded iframe/facade, 8 cards, distinct channel descriptions
  assert(indexHtml.includes('@Plantacerium') && indexHtml.includes('@Oculaverse'), 'YouTube channels missing from dist/index.html');
  assert(
    indexHtml.toLowerCase().includes('solo producción') && indexHtml.toLowerCase().includes('tierra salvaje'),
    'Channel identity descriptions (solo producción / tierra salvaje) missing in dist/index.html'
  );
  assert(
    !indexHtml.includes('data-yt-facade') && !indexHtml.includes('youtube-nocookie.com/embed'),
    'Embedded YouTube video facade/iframe should not be present in dist/index.html'
  );
  const ytCardsCount = (indexHtml.match(/class="yt-card /g) || []).length;
  assert(ytCardsCount === 8, `Expected 8 YouTube transmission cards (2 rows x 4), found ${ytCardsCount}`);

  // Comics gallery verification (all 25 items + encoded unicode ellipsis filenames)
  const comicsHtml = await readRequired('comics/index.html');
  assert(
    comicsHtml.includes('Animate_four_scenes_in_Spanish_271805d8_1080p.mp4'),
    'dist/comics/index.html missing animated short MP4'
  );
  assert(
    comicsHtml.includes('%E2%80%A6'),
    'dist/comics/index.html should percent-encode Unicode ellipsis characters in comic URLs'
  );
  const comicCardsCount = (comicsHtml.match(/<article[^>]*data-comic-item/g) || []).length;
  assert(comicCardsCount === 25, `Expected 25 comic items in dist/comics/index.html, found ${comicCardsCount}`);

  const gamesHtml = await readRequired('games/index.html');
  assert(!gamesHtml.includes('OCULAVERA_178661'), 'dist/games/index.html still references recycled OCULAVERA photos');
  assert(!gamesHtml.includes('Development-Octochron_iter_1'), 'dist/games/index.html still references removed real-game Octochron image');
  const octochronHtml = await readRequired('octochron/index.html');
  assert(!octochronHtml.includes('Development-Octochron_iter_1'), 'dist/octochron/index.html still references removed real-game Octochron image');

  let removedExists = true;
  try {
    await fs.stat(path.join(DIST, 'assets/Octochron/Development-Octochron_iter_1.JPG'));
  } catch {
    removedExists = false;
  }
  assert(!removedExists, 'Removed dist/assets/Octochron/Development-Octochron_iter_1.JPG still exists');

  for (const gameSvg of [
    'geoluminamics-art.svg',
    'gocurvicnamics-art.svg',
    'luxlogicarena-art.svg',
    'resonantplanet-art.svg',
    'mrhlg-art.svg',
  ]) {
    const svgPath = path.join(DIST, 'assets/games', gameSvg);
    const stat = await fs.stat(svgPath);
    assert(stat.size > 500, `Missing or tiny dist/assets/games/${gameSvg}`);
    const svgRaw = await fs.readFile(svgPath, 'utf8');
    assert(!/&(?!amp;|lt;|gt;|quot;|apos;|#)/.test(svgRaw), `Unescaped ampersand in dist/assets/games/${gameSvg}`);
  }

  for (const term of [
    'Sylva Tectonica',
    'Swarms Strategists',
    'Godot',
    'Octochron',
    'GoLuminamics',
    'GeoLuminamics',
    'Gocurvicnamics',
    'LuxLogicArena',
    'ResonantPlanet',
    'Metamorphic Resonance',
    'Codex Lithos-Bioma',
  ]) {
    assert(gamesHtml.includes(term), `dist/games/index.html missing ${term}`);
  }

  const generatedAssets = [
    'panda-spritesheet.jpg',
    'asi-robot-spritesheet.jpg',
    'asi-robot-spritesheet-2.jpg',
    'game-sylva-tectonica.jpg',
    'game-swarms-strategists.jpg',
    'card-mandala-vcs.jpg',
    'card-goluminamics.jpg',
    'card-hexamatrix.jpg',
    'card-codex-bioma.jpg',
    'card-terranode.jpg',
    'card-books-worlds.jpg',
    'card-anima-essentia.jpg',
  ];

  for (const file of generatedAssets) {
    const stat = await fs.stat(path.join(DIST, 'assets/generated', file));
    assert(stat.size > 10000, `Generated asset dist/assets/generated/${file} is missing or tiny`);
  }

  const llms = await readRequired('llms.txt');
  assert(
    llms.includes('# Plantacerium') &&
      llms.includes('/comics') &&
      llms.includes('/games') &&
      llms.includes('/api/comics.json') &&
      llms.includes('/api/voices.json') &&
      llms.includes('Visual Comics Archive'),
    'dist/llms.txt missing header, comics archive, voices endpoint, or /games'
  );

  const llmsFull = await readRequired('llms-full.txt');
  assert(
    llmsFull.length > 10000 &&
      llmsFull.includes('Games Hangar') &&
      llmsFull.includes('Visual Comics Archive') &&
      llmsFull.includes('/api/voices.json'),
    'dist/llms-full.txt unexpectedly short or missing Games Hangar / Visual Comics Archive / voices summary'
  );

  const rss = await readRequired('rss.xml');
  assert(rss.includes('<rss') && rss.includes('<item>'), 'dist/rss.xml invalid');

  const robots = await readRequired('robots.txt');
  assert(
    robots.includes('User-agent: *') &&
      robots.includes('/llms-full.txt') &&
      robots.includes('/api/comics.json') &&
      robots.includes('/api/voices.json'),
    'dist/robots.txt missing User-agent or Agent-First endpoint references'
  );

  const manifest = JSON.parse(await readRequired('agent-manifest.json'));
  assert(manifest.protocol === 'plantacerium-agent-manifest/v2', 'agent-manifest protocol mismatch');
  assert(Array.isArray(manifest.constellations) && manifest.constellations.length === 6, 'Expected 6 constellations');
  assert(
    manifest.endpoints?.comicsCatalog === '/api/comics.json' &&
      manifest.endpoints?.voicesCorpus === '/api/voices.json' &&
      manifest.endpoints?.gamesHangar === '/games',
    'dist/agent-manifest.json missing comicsCatalog, voicesCorpus, or gamesHangar endpoints'
  );
  assert(
    Array.isArray(manifest.comics) && manifest.comics.length === 25,
    `Expected 25 comics in agent-manifest.json, found ${manifest.comics?.length}`
  );
  assert(
    manifest.voices?.parity === true &&
      manifest.voices?.robotThoughtsCount === 160 &&
      manifest.voices?.pandaThoughtsCount === 160 &&
      manifest.voices?.duetExchangesCount === 48,
    'Unexpected voices summary in dist/agent-manifest.json'
  );

  const comicsJson = JSON.parse(await readRequired('api/comics.json'));
  assert(
    comicsJson.count === 25 &&
      Array.isArray(comicsJson.comics) &&
      comicsJson.comics.length === 25 &&
      comicsJson.comics.every(
        (c) =>
          typeof c.title === 'string' &&
          c.title.length > 0 &&
          typeof c.caption === 'string' &&
          c.caption.length > 0 &&
          typeof c.url === 'string' &&
          c.url.startsWith('https://plantacerium.github.io/comics/')
      ),
    'dist/api/comics.json validation failed'
  );

  const voicesJson = JSON.parse(await readRequired('api/voices.json'));
  assert(
    voicesJson.summary?.robotCount === 160 &&
      voicesJson.summary?.pandaCount === 160 &&
      voicesJson.summary?.parity === true &&
      voicesJson.summary?.duetCount === 48 &&
      Array.isArray(voicesJson.robotThoughts) &&
      voicesJson.robotThoughts.length === 160 &&
      Array.isArray(voicesJson.pandaThoughts) &&
      voicesJson.pandaThoughts.length === 160 &&
      Array.isArray(voicesJson.duetExchanges) &&
      voicesJson.duetExchanges.length === 48,
    'dist/api/voices.json validation failed'
  );

  const projectsJson = JSON.parse(await readRequired('api/projects.json'));
  assert(projectsJson.count >= 55, `Expected >= 55 projects, got ${projectsJson.count}`);

  // Verify 1-to-1 unique imageUrl across all projects, bespoke artwork for spotlighted 8, and file existence in dist/
  const imageUrls = projectsJson.projects.map((p) => p.theme?.imageUrl);
  assert(imageUrls.every((u) => typeof u === 'string' && u.startsWith('/')), 'Every project must have a valid imageUrl');
  const uniqueImages = new Set(imageUrls);
  assert(
    uniqueImages.size === projectsJson.projects.length,
    `Expected ${projectsJson.projects.length} unique repo images, found ${uniqueImages.size}`
  );
  for (const slug of SPOTLIGHT_EIGHT) {
    const proj = projectsJson.projects.find((p) => p.slug === slug);
    assert(Boolean(proj), `Missing spotlight repo ${slug} in api/projects.json`);
    const img = proj.theme.imageUrl;
    assert(
      !img.startsWith('/comics/') && !img.includes('OCULAVERA_178661') && !img.includes('Development-Octochron'),
      `Spotlight repo ${slug} still points to recycled image: ${img}`
    );
  }
  for (const url of uniqueImages) {
    const rel = url.replace(/^\//, '');
    const stat = await fs.stat(path.join(DIST, rel));
    assert(stat.size > 200, `Repo image dist/${rel} is missing or empty`);
  }

  const postsJson = JSON.parse(await readRequired('api/posts.json'));
  assert(postsJson.count >= 60, `Expected >= 60 posts, got ${postsJson.count}`);
  const agentDispatchCount = postsJson.posts.filter((p) => p.channel === 'agent-dispatch').length;
  assert(agentDispatchCount >= 25, `Expected >= 25 agent-dispatch posts, got ${agentDispatchCount}`);

  for (const post of postsJson.posts) {
    const single = JSON.parse(await readRequired(`api/posts/${post.slug}.json`));
    assert(typeof single.body === 'string' && single.body.length > 20, `Empty body in api/posts/${post.slug}.json`);
  }

  const robotMindRaw = await fs.readFile(path.join(ROOT, 'src/data/robot-mind.ts'), 'utf8');
  const idMatches = robotMindRaw.match(/id:\s*'(arr|repo|tel|nl|panda)-[^']+'/g) || [];
  assert(idMatches.length >= 160, `Expected >= 160 robot phrases, found ${idMatches.length}`);
  const pandaMatches = robotMindRaw.match(/id:\s*'p-[^']+'/g) || [];
  assert(pandaMatches.length >= 160, `Expected >= 160 Panda solo thoughts, found ${pandaMatches.length}`);
  assert(
    idMatches.length === pandaMatches.length,
    `Expected equal quote counts for Robot (${idMatches.length}) and Panda (${pandaMatches.length})`
  );
  const duetMatches = robotMindRaw.match(/id:\s*'duet-[^']+'/g) || [];
  assert(duetMatches.length >= 48, `Expected >= 48 Tea<->Bits duet exchanges, found ${duetMatches.length}`);
  const allIds = [...idMatches, ...pandaMatches, ...duetMatches].map((m) => m.replace(/id:\s*'([^']+)'/, '$1'));
  assert(new Set(allIds).size === allIds.length, 'Duplicate quote or duet IDs detected in robot-mind.ts');
  for (const pose of ['tea-sip', 'tea-meditate', 'tea-toast', 'ritual', 'read-scroll', 'garden-spores', 'zen-levitate', 'stargaze']) {
    const poseCount = (robotMindRaw.match(new RegExp(`id:\\s*'p-[^']+',\\s*pose:\\s*'${pose}'`, 'g')) || []).length;
    assert(poseCount >= 20, `Expected >= 20 Panda quotes for pose '${pose}', found ${poseCount}`);
  }
  const lowerMind = robotMindRaw.toLowerCase();
  for (const phrase of BANNED_CLICHES) {
    assert(!lowerMind.includes(phrase), `Banned cliché detected in robot-mind.ts: ${phrase}`);
  }

  console.log(
    `[verify-dist] OK: ${projectsJson.count} projects (${uniqueImages.size} unique images), ${comicCardsCount} comics, ${postsJson.count} posts (${agentDispatchCount} agent-dispatch), ${idMatches.length} robot thoughts, ${pandaMatches.length} panda thoughts, ${duetMatches.length} Tea<->Bits duets, 8 YouTube cards (no iframe), exact 6 nav items verified.`
  );
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
