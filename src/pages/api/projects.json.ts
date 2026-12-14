import type { APIRoute } from 'astro';
import { getUnifiedProjects } from '../../lib/projects';

export const prerender = true;

export const GET: APIRoute = async () => {
  const { projects, constellations } = await getUnifiedProjects();

  return new Response(
    JSON.stringify(
      {
        count: projects.length,
        constellations,
        projects,
      },
      null,
      2
    ),
    {
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    }
  );
};
