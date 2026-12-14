import type { APIRoute } from 'astro';
import { getComicsCatalog } from '../../data/comics';

export const prerender = true;

export const GET: APIRoute = async () => {
  const catalog = getComicsCatalog();
  const formats = {
    animated: catalog.filter((c) => c.format === 'animated').length,
    horizontal: catalog.filter((c) => c.format === 'horizontal').length,
    square: catalog.filter((c) => c.format === 'square').length,
  };
  const series = Array.from(new Set(catalog.map((c) => c.series))).sort((a, b) =>
    a.localeCompare(b)
  );

  const payload = {
    galleryUrl: 'https://plantacerium.github.io/comics',
    count: catalog.length,
    formats,
    series,
    comics: catalog.map((item) => ({
      ...item,
      url: `https://plantacerium.github.io${item.src}`,
    })),
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
