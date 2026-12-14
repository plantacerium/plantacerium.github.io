import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blogCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    author: z.enum(['Humano', 'LLM', 'SSM', 'Híbrido']).default('Humano'),
    sector: z.string().default('Core-Engine'),
    rating: z.string().default('5.0/5'),
    channel: z.enum(['repo-logs', 'agent-dispatch', 'bitacora']).default('bitacora'),
    epistemicMode: z
      .enum(['observado', 'arquitectura', 'simulacion', 'hipotesis-enjambre'])
      .default('arquitectura'),
    lang: z.enum(['es', 'en']).default('es'),
    repoSlug: z.string().optional(),
    constellation: z.string().optional(),
    agentSummary: z.string().optional(),
    tags: z.array(z.string()).default([]),
    readTime: z.number().optional(),
    paragraphs: z.number().optional(),
  }),
});

export const collections = {
  blog: blogCollection,
};
