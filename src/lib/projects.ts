import fs from 'node:fs';
import path from 'node:path';
import { getCollection } from 'astro:content';
import {
  CONSTELLATIONS,
  EDITORIAL_OVERRIDES,
  EXTRA_SHOWCASE_PROJECTS,
  getConstellation,
  inferConstellation,
  type ConstellationDef,
  type ConstellationId,
} from '../data/constellations';
import { getRepoVisualTheme, type RepoVisualTheme } from '../data/repo-card-themes';

export interface GitHubRepoRecord {
  name: string;
  full_name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  updated_at: string | null;
  pushed_at: string | null;
  archived: boolean;
  fork: boolean;
}

export interface RelatedPostLink {
  slug: string;
  title: string;
  channel: string;
  epistemicMode: string;
  url: string;
}

export interface UnifiedProject {
  slug: string;
  name: string;
  title: string;
  constellation: ConstellationId;
  constellationName: string;
  constellationColor: string;
  ringIndex: number;
  domain: string;
  description: string;
  url: string;
  homepage: string | null;
  language: string;
  stars: number;
  forks: number;
  topics: string[];
  updatedAt: string | null;
  featured: boolean;
  internalPath: string | null;
  youtubeId: string | null;
  storeUrl: string | null;
  robotKey: string;
  source: 'github' | 'showcase';
  relatedPosts: RelatedPostLink[];
  theme: RepoVisualTheme;
}

function readFallbackRepos(): GitHubRepoRecord[] {
  const fallbackPath = path.resolve(process.cwd(), 'src/data/github-fallback.json');
  try {
    const raw = fs.readFileSync(fallbackPath, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed.repos) ? parsed.repos : [];
  } catch {
    return [];
  }
}

async function fetchLiveReposIfRequested(): Promise<GitHubRepoRecord[] | null> {
  if (process.env.LIVE_GITHUB_FETCH !== '1') {
    return null;
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    const headers: Record<string, string> = {
      'User-Agent': 'plantacerium-site-builder',
      Accept: 'application/vnd.github+json',
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }
    const res = await fetch('https://api.github.com/users/plantacerium/repos?per_page=100&sort=updated', {
      headers,
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = await res.json();
    return Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

function normalizeSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export async function getUnifiedProjects(): Promise<{
  projects: UnifiedProject[];
  constellations: ConstellationDef[];
}> {
  const liveRepos = await fetchLiveReposIfRequested();
  const repos = liveRepos ?? readFallbackRepos();
  const posts = await getCollection('blog');

  const postsByRepo = new Map<string, RelatedPostLink[]>();
  for (const post of posts) {
    if (!post.data.repoSlug) continue;
    const key = normalizeSlug(post.data.repoSlug);
    const list = postsByRepo.get(key) ?? [];
    list.push({
      slug: post.id,
      title: post.data.title,
      channel: post.data.channel,
      epistemicMode: post.data.epistemicMode,
      url: `/blog/${post.id}`,
    });
    postsByRepo.set(key, list);
  }

  const unifiedMap = new Map<string, UnifiedProject>();

  for (const repo of repos) {
    const override = EDITORIAL_OVERRIDES[repo.name];
    const constellationId =
      override?.constellation ?? inferConstellation(repo.name, repo.description, repo.language);
    const constellation = getConstellation(constellationId);
    const slug = normalizeSlug(repo.name);

    unifiedMap.set(slug, {
      slug: repo.name,
      name: repo.name,
      title: override?.title ?? repo.name.replace(/-/g, ' '),
      constellation: constellationId,
      constellationName: constellation.name,
      constellationColor: constellation.color,
      ringIndex: constellation.ringIndex,
      domain: override?.domain ?? (repo.language ? `${repo.language} · Open Source` : 'Open Source Lab'),
      description:
        override?.description ??
        repo.description ??
        'Laboratorio experimental del ecosistema Plantacerium en GitHub.',
      url: repo.html_url,
      homepage: repo.homepage || null,
      language: override?.language ?? repo.language ?? 'Multi-Stack',
      stars: Number(repo.stargazers_count || 0),
      forks: Number(repo.forks_count || 0),
      topics: Array.isArray(repo.topics) ? repo.topics : [],
      updatedAt: repo.pushed_at || repo.updated_at || null,
      featured: Boolean(override?.featured),
      internalPath: override?.internalPath ?? null,
      youtubeId: override?.youtubeId ?? null,
      storeUrl: override?.storeUrl ?? null,
      robotKey: override?.robotKey ?? slug,
      source: 'github',
      relatedPosts: postsByRepo.get(slug) ?? [],
      theme: getRepoVisualTheme(
        repo.name,
        constellationId,
        override?.language ?? repo.language ?? 'Multi-Stack',
        override?.domain ?? (repo.language ? `${repo.language} · Open Source` : 'Open Source Lab')
      ),
    });
  }

  for (const extra of EXTRA_SHOWCASE_PROJECTS) {
    const key = normalizeSlug(extra.slug);
    const constellation = getConstellation(extra.constellation);
    if (!unifiedMap.has(key)) {
      unifiedMap.set(key, {
        slug: extra.slug,
        name: extra.name,
        title: extra.title,
        constellation: extra.constellation,
        constellationName: constellation.name,
        constellationColor: constellation.color,
        ringIndex: constellation.ringIndex,
        domain: extra.domain,
        description: extra.description,
        url: extra.url,
        homepage: extra.homepage ?? null,
        language: extra.language,
        stars: extra.stars,
        forks: 0,
        topics: extra.topics ?? [],
        updatedAt: extra.updatedAt ?? null,
        featured: extra.featured,
        internalPath: extra.internalPath ?? null,
        youtubeId: extra.youtubeId ?? null,
        storeUrl: extra.storeUrl ?? null,
        robotKey: extra.robotKey ?? key,
        source: 'showcase',
        relatedPosts: postsByRepo.get(key) ?? [],
        theme: getRepoVisualTheme(extra.slug, extra.constellation, extra.language, extra.domain),
      });
    }
  }

  const projects = Array.from(unifiedMap.values()).sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    if (b.stars !== a.stars) return b.stars - a.stars;
    const dateA = a.updatedAt ? Date.parse(a.updatedAt) : 0;
    const dateB = b.updatedAt ? Date.parse(b.updatedAt) : 0;
    return dateB - dateA;
  });

  return { projects, constellations: CONSTELLATIONS };
}
