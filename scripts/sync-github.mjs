import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = path.resolve(__dirname, '../src/data/github-fallback.json');
const USERNAME = 'plantacerium';
const API_URL = `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`;

async function main() {
  const headers = {
    'User-Agent': 'plantacerium-site-builder',
    Accept: 'application/vnd.github+json',
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    const response = await fetch(API_URL, { headers, signal: controller.signal });
    clearTimeout(timeout);

    if (!response.ok) {
      throw new Error(`GitHub API HTTP ${response.status} ${response.statusText}`);
    }

    const rawRepos = await response.json();
    if (!Array.isArray(rawRepos)) {
      throw new Error('GitHub API response is not an array');
    }

    const repos = rawRepos.map((repo) => ({
      name: repo.name,
      full_name: repo.full_name,
      html_url: repo.html_url,
      homepage: repo.homepage || null,
      description: repo.description || null,
      language: repo.language || null,
      stargazers_count: Number(repo.stargazers_count || 0),
      forks_count: Number(repo.forks_count || 0),
      topics: Array.isArray(repo.topics) ? repo.topics : [],
      updated_at: repo.updated_at || null,
      pushed_at: repo.pushed_at || null,
      archived: Boolean(repo.archived),
      fork: Boolean(repo.fork),
    }));

    const payload = {
      fetchedAt: new Date().toISOString(),
      username: USERNAME,
      repos,
    };

    await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
    await fs.writeFile(OUTPUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
    console.log(`[sync-github] Synced ${repos.length} repositories to ${OUTPUT_PATH}`);
  } catch (err) {
    console.warn(`[sync-github] Warning: ${err instanceof Error ? err.message : String(err)}`);
    try {
      await fs.access(OUTPUT_PATH);
      console.warn('[sync-github] Keeping existing src/data/github-fallback.json intact.');
    } catch {
      const emptyPayload = {
        fetchedAt: new Date().toISOString(),
        username: USERNAME,
        repos: [],
      };
      await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
      await fs.writeFile(OUTPUT_PATH, JSON.stringify(emptyPayload, null, 2) + '\n', 'utf8');
      console.warn('[sync-github] Created minimal fallback JSON.');
    }
  }
}

main();
