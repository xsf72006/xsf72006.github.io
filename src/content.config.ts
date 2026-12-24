import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const lang = z.enum(['zh-Hant', 'en']);

/** The masthead image of a travel entry. The only cropped image on the page. */
const hero = z.object({
  src: z.string(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  alt: z.string(),
  place: z.string(),
  caption: z.string(),
});

const travel = defineCollection({
  loader: glob({ base: './src/content/travel', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    /** Display string, e.g. "2026.08.29 — 09.05". */
    dates: z.string(),
    /** ISO date, the sort key. */
    date: z.coerce.date(),
    description: z.string(),
    lang,
    hero,
    region: z.string(),
    /** Romanised stops, for the essay footer line. Falls back to `region`. */
    route: z.array(z.string()).default([]),
    /** Closing line of the essay footer. */
    colophon: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    lang,
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.yaml' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    url: z.url(),
    repo: z.url(),
    year: z.number().int(),
    stack: z.string(),
    status: z.enum(['live', 'archived']),
    order: z.number().int(),
  }),
});

const pair = z.object({ en: z.string().min(1), zh: z.string().min(1) });
const passage = z.object({
  heading: z.string().min(1),
  paragraphs: z.array(z.string().min(1)).min(1),
});
const label = z.object({
  medium: z.string().min(1),
  alt: z.string().min(1),
  about: z.string().min(1),
  essay: z.array(passage).min(1),
  reveal: passage.optional(),
  process: z.string().min(1),
});
const file = z.string().regex(/^[a-z0-9][a-z0-9-]*\.(webp|mp4|pdf|svg|glb|usdz)$/);
const edition = pair.extend({ file });
const gallery = defineCollection({
  loader: glob({ base: './src/content/gallery', pattern: '*.yaml' }),
  schema: z.object({
    draft: z.boolean().default(true),
    order: z.number().int(),
    year: z.number().int(),
    artist: z.string().min(1),
    title: pair,
    original: z.object({ lang: z.string(), title: z.string(), note: z.string().optional() }).optional(),
    en: label,
    zh: label,
    references: z.array(pair.extend({
      source: z.string().min(1),
      url: z.url().startsWith('https://'),
    })).default([]),
    size: z.tuple([z.number().int().positive(), z.number().int().positive()]),
    reader: pair.extend({ hint: pair }).optional(),
    film: edition.extend({ poster: file.optional(), loop: z.boolean().default(false) }).optional(),
    plates: z.array(edition.extend({ alt: pair })).default([]),
    editions: z.array(edition).default([]),
  }),
});

export const collections = { travel, writing, projects, gallery };
