import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const prerender = true;

export const GET: APIRoute = async (context) => {
  const posts = (await getCollection('blog')).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

  return rss({
    title: 'Plantacerium — Bitácoras & Frecuencia de Enjambres',
    description:
      'Bitácoras técnicas de repositorios y ensayos para humanos y civilizaciones de agentes IA.',
    site: context.site ?? 'https://plantacerium.github.io',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: `/blog/${post.id}/`,
      categories: [post.data.channel, post.data.epistemicMode],
    })),
    customData: '<language>es</language>',
  });
};
