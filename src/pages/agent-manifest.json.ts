import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getUnifiedProjects } from '../lib/projects';
import { YOUTUBE_CHANNELS, YOUTUBE_TRANSMISSIONS } from '../data/youtube';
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

  const repoToPosts: Record<string, string[]> = {};
  for (const post of posts) {
    if (!post.data.repoSlug) continue;
    const key = post.data.repoSlug;
    repoToPosts[key] = repoToPosts[key] ?? [];
    repoToPosts[key].push(`/blog/${post.id}`);
  }

  const manifest = {
    protocol: 'plantacerium-agent-manifest/v2',
    generatedAt: new Date().toISOString(),
    identity: {
      name: 'Plantacerium',
      site: 'https://plantacerium.github.io',
      github: 'https://github.com/plantacerium',
      youtube: YOUTUBE_CHANNELS,
    },
    endpoints: {
      llmsTxt: '/llms.txt',
      llmsFullTxt: '/llms-full.txt',
      agentManifest: '/agent-manifest.json',
      postsIndex: '/api/posts.json',
      projectsCatalog: '/api/projects.json',
      comicsCatalog: '/api/comics.json',
      voicesCorpus: '/api/voices.json',
      comicsGallery: '/comics',
      gamesHangar: '/games',
      rss: '/rss.xml',
    },
    evidentialityProtocol: {
      modes: ['observado', 'arquitectura', 'simulacion', 'hipotesis-enjambre'],
      description:
        'Each essay and dispatch declares an epistemicMode indicating whether assertions are empirically observed, architectural specifications, simulation outputs, or open swarm hypotheses.',
    },
    constellations,
    projects: projects.map((p) => ({
      slug: p.slug,
      title: p.title,
      constellation: p.constellation,
      domain: p.domain,
      language: p.language,
      stars: p.stars,
      url: p.url,
      internalPath: p.internalPath,
      relatedPosts: p.relatedPosts.map((rp) => rp.url),
    })),
    posts: posts.map((post) => ({
      slug: post.id,
      url: `/blog/${post.id}`,
      jsonUrl: `/api/posts/${post.id}.json`,
      title: post.data.title,
      description: post.data.description,
      agentSummary: post.data.agentSummary ?? null,
      date: post.data.date.toISOString(),
      author: post.data.author,
      channel: post.data.channel,
      epistemicMode: post.data.epistemicMode,
      lang: post.data.lang,
      repoSlug: post.data.repoSlug ?? null,
      constellation: post.data.constellation ?? null,
      tags: post.data.tags ?? [],
    })),
    relations: {
      repoToPosts,
    },
    transmissions: YOUTUBE_TRANSMISSIONS,
    comics: comics.map((c) => ({
      id: c.id,
      title: c.title,
      series: c.series,
      kind: c.kind,
      format: c.format,
      aspectLabel: c.aspectLabel,
      caption: c.caption,
      url: `https://plantacerium.github.io${c.src}`,
    })),
    voices: {
      endpoint: '/api/voices.json',
      robotThoughtsCount: ROBOT_THOUGHTS.length,
      pandaThoughtsCount: PANDA_SOLO_THOUGHTS.length,
      duetExchangesCount: DUET_EXCHANGES.length,
      parity: ROBOT_THOUGHTS.length === PANDA_SOLO_THOUGHTS.length,
      totalEntries:
        ROBOT_THOUGHTS.length + PANDA_SOLO_THOUGHTS.length + DUET_EXCHANGES.length,
    },
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
