import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getUnifiedProjects } from '../lib/projects';
import { YOUTUBE_CHANNELS } from '../data/youtube';
import { getComicsCatalog } from '../data/comics';
import {
  DUET_EXCHANGES,
  PANDA_SOLO_THOUGHTS,
  ROBOT_THOUGHTS,
} from '../data/robot-mind';

export const prerender = true;

export const GET: APIRoute = async () => {
  const { projects, constellations } = await getUnifiedProjects();
  const comics = getComicsCatalog();
  const posts = (await getCollection('blog')).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

  const lines: string[] = [
    '# Plantacerium — XenoJungle Starship v2',
    '',
    '> Personal observatory, open-source software constellation, and Agent-First knowledge base by Plantacerium (https://plantacerium.github.io).',
    '',
    '## Machine-Readable Endpoints',
    '- Full Corpus (Markdown): https://plantacerium.github.io/llms-full.txt',
    '- Semantic Agent Manifest (JSON): https://plantacerium.github.io/agent-manifest.json',
    '- Posts Index (JSON): https://plantacerium.github.io/api/posts.json',
    '- Projects Catalog (JSON): https://plantacerium.github.io/api/projects.json',
    '- Comics Catalog (JSON): https://plantacerium.github.io/api/comics.json',
    '- Cabin Voices Corpus (JSON — Panda & ASI Bot): https://plantacerium.github.io/api/voices.json',
    '- Games Hangar: https://plantacerium.github.io/games',
    '- Visual Comics Archive: https://plantacerium.github.io/comics',
    '- RSS Feed: https://plantacerium.github.io/rss.xml',
    '',
    '## Epistemic Evidentiality Protocol',
    '- `observado`: Directly observed via tool execution, API, or verified runtime output.',
    '- `arquitectura`: Structural design decisions, schemas, and engineering invariants.',
    '- `simulacion`: Emergent behavior from simulations, shaders, or bounded models.',
    '- `hipotesis-enjambre`: Speculative essays and open questions for human/agent swarms.',
    '',
    '## Channels',
    '- GitHub: https://github.com/plantacerium',
    ...YOUTUBE_CHANNELS.map((c) => `- YouTube ${c.handle}: ${c.url} — ${c.focus}`),
    '',
    `## Constellations (${constellations.length}) & Projects (${projects.length})`,
  ];

  for (const c of constellations) {
    lines.push(``);
    lines.push(`### ${c.name}`);
    lines.push(`${c.description}`);
    const cProjects = projects.filter((p) => p.constellation === c.id);
    for (const p of cProjects) {
      const target = p.internalPath ? `https://plantacerium.github.io${p.internalPath}` : p.url;
      lines.push(`- [${p.title}](${target}): ${p.description} (${p.language})`);
    }
  }

  lines.push('');
  lines.push(`## Articles & Swarm Dispatches (${posts.length})`);
  for (const post of posts) {
    lines.push(
      `- [${post.data.title}](https://plantacerium.github.io/blog/${post.id}) [${post.data.channel} | ${post.data.epistemicMode}]: ${post.data.agentSummary || post.data.description} (JSON: https://plantacerium.github.io/api/posts/${post.id}.json)`
    );
  }

  lines.push('');
  lines.push(`## Visual Comics Archive (${comics.length})`);
  for (const c of comics) {
    lines.push(
      `- [${c.title}](https://plantacerium.github.io${c.src}) [${c.series} | ${c.aspectLabel}]: ${c.caption}`
    );
  }

  lines.push('');
  lines.push(
    `## Cabin Voices (${PANDA_SOLO_THOUGHTS.length} Panda = ${ROBOT_THOUGHTS.length} ASI Bot + ${DUET_EXCHANGES.length} Tea ↔ Bits Duets)`
  );
  lines.push(
    `- Complete JSON Corpus: https://plantacerium.github.io/api/voices.json — ${PANDA_SOLO_THOUGHTS.length} solo reflections for Magic Panda across 8 poses, ${ROBOT_THOUGHTS.length} contextual reflections for the Cozy ASI Bot, and ${DUET_EXCHANGES.length} synchronized Tea ↔ Bits dialogues.`
  );

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
