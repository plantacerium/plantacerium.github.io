import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const prerender = true;

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog')).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

  const payload = {
    count: posts.length,
    posts: posts.map((post) => ({
      slug: post.id,
      url: `/blog/${post.id}`,
      jsonUrl: `/api/posts/${post.id}.json`,
      title: post.data.title,
      description: post.data.description,
      agentSummary: post.data.agentSummary ?? null,
      date: post.data.date.toISOString(),
      author: post.data.author,
      sector: post.data.sector,
      channel: post.data.channel,
      epistemicMode: post.data.epistemicMode,
      lang: post.data.lang,
      repoSlug: post.data.repoSlug ?? null,
      constellation: post.data.constellation ?? null,
      tags: post.data.tags ?? [],
    })),
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
