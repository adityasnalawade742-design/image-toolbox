import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TOOLS } from './config/tools';

const SLUGS = new Set(TOOLS.map((t) => t.slug));

/**
 * Guides: English articles that answer the questions around a task (why a PDF is large, which format to use) and link to
 * the tools that do it. The file name is the URL: src/content/guides/why-is-my-pdf-so-large.md is /guides/why-is-my-pdf-so-large
 */
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    /** The search result snippet and the summary on the guides list: one or two sentences */
    description: z.string().max(170),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** Tools the guide is about, linked at the end; a slug that doesn't exist fails the build */
    tools: z.array(z.string().refine((s) => SLUGS.has(s), { message: 'Unknown tool slug: check src/config/tools.ts' })).default([]),
  }),
});

/**
 * Comparison pages: TadaFile next to a well-known tool people search an alternative for (TinyPNG, iLovePDF...). Every
 * claim about the other tool comes from its own pages, listed in `sources`, and `checked` says when; they are English
 * only. The file name is the URL: src/content/alternatives/tinypng-alternative.md is /alternatives/tinypng-alternative
 */
const alternatives = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/alternatives' }),
  schema: z.object({
    title: z.string(),
    /** The search result snippet: Bing warns under 100 characters and Google cuts after about 160 */
    description: z.string().min(100).max(160),
    /** The other tool's name and home page */
    competitor: z.string(),
    competitorUrl: z.string().url(),
    /** When the facts about the other tool were last checked against its own pages */
    checked: z.coerce.date(),
    /** Where those facts come from: the other tool's own pricing or help pages */
    sources: z.array(z.object({ label: z.string(), url: z.string().url() })).min(1),
    /** TadaFile tools the page is about, linked at the end; a slug that doesn't exist fails the build */
    tools: z.array(z.string().refine((s) => SLUGS.has(s), { message: 'Unknown tool slug: check src/config/tools.ts' })).min(1),
  }),
});

export const collections = { guides, alternatives };
