import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const prerender = true;

export async function getStaticPaths() {
  const posts = await getCollection('blog');
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const post = props.post;

  const payload = {
    slug: post.id,
    url: `https://plantacerium.github.io/blog/${post.id}`,
    title: post.data.title,
    description: post.data.description,
    agentSummary: post.data.agentSummary ?? null,
    date: post.data.date.toISOString(),
    author: post.data.author,
    sector: post.data.sector,
    rating: post.data.rating,
    channel: post.data.channel,
    epistemicMode: post.data.epistemicMode,
    lang: post.data.lang,
    repoSlug: post.data.repoSlug ?? null,
    constellation: post.data.constellation ?? null,
    tags: post.data.tags ?? [],
    body: (post.body ?? '').trim(),
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
