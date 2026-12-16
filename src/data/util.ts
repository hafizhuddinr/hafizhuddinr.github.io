import { getCollection } from 'astro:content';

/** Prefix a path with the site base (needed on GitHub Pages project sites). */
export const url = (path = '') =>
  (import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '')).replace(/\/+$/, '') || '/';

/** Drafts are visible in `npm run dev` (or with SHOW_DRAFTS=1), hidden in production builds. */
export const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

/** All visible projects, including sub-projects. */
export async function getAllProjects() {
  const all = await getCollection('projects', (p) => showDrafts || p.data.publish === 'public');
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** Top-level projects only (no `parent`): these are listed on the home page. */
export async function getProjects() {
  return (await getAllProjects()).filter((p) => !p.data.parent);
}

import { existsSync } from 'node:fs';
import { site } from './site';
/** CV link only if the PDF is actually in /public. */
export const cvHref = site.cv && existsSync(`public/${site.cv}`) ? url(site.cv) : '';

/** Text still marked TODO is not shown on the site. */
export const shown = (v?: string) => (v && !/^\s*TODO/i.test(v) ? v : '');
