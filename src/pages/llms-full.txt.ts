import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getUnifiedProjects } from '../lib/projects';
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

  const chunks: string[] = [
    '# Plantacerium — Full Corpus (Agent-First Markdown)',
    '',
    'Canonical Site: https://plantacerium.github.io',
    'Semantic Manifest: https://plantacerium.github.io/agent-manifest.json',
    '',
    '---',
    '',
    '## Portfolio Constellations & Repositories',
    '',
  ];

  for (const c of constellations) {
    chunks.push(`### ${c.name} (${c.id})`);
    for (const p of projects.filter((item) => item.constellation === c.id)) {
      chunks.push(
        `- **${p.title}** (${p.language}, ★${p.stars}) — ${p.domain}: ${p.description} | URL: ${p.url}`
      );
    }
    chunks.push('');
  }

  chunks.push('---', '', '## Full Blog & Swarm Dispatch Corpus', '');

  for (const post of posts) {
    chunks.push(`### ${post.data.title}`);
    chunks.push(`- URL: https://plantacerium.github.io/blog/${post.id}`);
    chunks.push(`- Channel: ${post.data.channel}`);
    chunks.push(`- Epistemic Mode: ${post.data.epistemicMode}`);
    chunks.push(`- Author: ${post.data.author}`);
    chunks.push(`- Date: ${post.data.date.toISOString().slice(0, 10)}`);
    if (post.data.repoSlug) chunks.push(`- Linked Repo: ${post.data.repoSlug}`);
    if (post.data.agentSummary) chunks.push(`- Agent Summary: ${post.data.agentSummary}`);
    chunks.push('');
    chunks.push((post.body ?? '').trim());
    chunks.push('', '---', '');
  }

  chunks.push(
    '## Games Hangar (https://plantacerium.github.io/games)',
    '',
    'Interactive game worlds, strategy simulations, and experimental light/sound boards:',
    '- **Sylva Tectonica** (Godot / GDScript): 3D turn-based geological strategy where continents shift beneath tactical skirmishes and AI-vs-AI matches.',
    '- **Swarms Strategists** (Godot / GDScript): Real-time tactical swarm strategy where autonomous squadrons negotiate territory, coalitions, and Physarum-inspired formations.',
    '- **Octochron: The Radiant Weaver** (WebGL / 3D — https://plantacerium.github.io/octochron): Biomechanical 8-armed orbital experience weaving cosmic auroras and prismatic beams.',
    '- **GoLuminamics**, **GeoLuminamics**, **Gocurvicnamics**, **LuxLogicArena**: Light-physics, mirror-logic, and curved-trajectory strategy boards extending classical Go.',
    '- **ResonantPlanet**, **MRHLG (Metamorphic Resonance Human Language Gamers)**, and **Codex Lithos-Bioma**: Sonic terrain sculpting, 3x3 dialectical agent play, and local-first Physarum/PNOA bio-simulation.',
    '',
    '---',
    '',
    `## Visual Comics Archive (${comics.length} Works)`,
    ''
  );

  for (const c of comics) {
    chunks.push(
      `- **${c.title}** [${c.series} | ${c.kind}/${c.format} | ${c.aspectLabel}] — ${c.caption} | Media: https://plantacerium.github.io${c.src}`
    );
  }

  chunks.push(
    '',
    '---',
    '',
    '## Cabin Voices Corpus Summary',
    '',
    `- Endpoint: https://plantacerium.github.io/api/voices.json`,
    `- Magic Panda: ${PANDA_SOLO_THOUGHTS.length} solo reflections evenly balanced across 8 poses (tea-sip, tea-meditate, tea-toast, ritual, read-scroll, garden-spores, zen-levitate, stargaze).`,
    `- ASI Cozy Robot: ${ROBOT_THOUGHTS.length} reflections across 5 categories (arrival, repo telemetry, visitor pacing, non-linear koans, Panda ↔ Robot observations).`,
    `- Tea ↔ Bits Duets: ${DUET_EXCHANGES.length} synchronized dialogues linking both crew companions across games, tools, and speculative essays.`,
    ''
  );

  return new Response(chunks.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
