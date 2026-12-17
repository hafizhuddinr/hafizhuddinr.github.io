import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per project in src/content/projects/.
// Add a project = add a file. Fields marked optional can be filled in later.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    short: z.string().optional(),        // short name for chips and filters, e.g. "Delta gripper"
    summary: z.string(),                 // one sentence, shown in the work list
    order: z.number(),                   // lower = higher on the home page
    publish: z.enum(['draft', 'public']).default('draft'),
    featured: z.boolean().default(true), // false = goes to "Other work"
    parent: z.string().optional(),
    highlight: z.boolean().default(false), // shown on /brief (pick about 3)
    brief: z.string().optional(),          // one line for /brief: what it is plus the strongest result       // id of a parent project (e.g. amv-ui): shown on the parent page, not on home

    // Title block
    context: z.string(),                 // lab / company / team
    role: z.string(),
    period: z.string(),
    status: z.string(),
    tools: z.array(z.string()).default([]),

    // Media (paths relative to /public, e.g. images/projects/delta/hero.jpg)
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    coverHint: z.string().optional(),    // what photo to take, shown while cover is missing
    video: z.string().url().optional(),  // YouTube / Drive embed URL
    gallery: z.array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() })).default([]),

    // Revision table (optional): drawing-style version history
    revisions: z.array(z.object({ rev: z.string(), date: z.string().optional(), note: z.string() })).default([]),

    // Competitions this build was entered in (optional)
    competitions: z.array(z.object({ event: z.string(), year: z.string(), category: z.string().optional(), result: z.string() })).default([]),

    // Key figures (optional): only numbers you can back up
    figures: z.array(z.object({ value: z.string(), label: z.string() })).default([]),

    // Where the facts on the page come from (shown at the bottom)
    sources: z.array(z.object({ title: z.string(), url: z.string().url().optional(), note: z.string().optional() })).default([]),

    // Private notes for yourself, never rendered
    todo: z.array(z.string()).default([]),
  }),
});

export const collections = { projects };
