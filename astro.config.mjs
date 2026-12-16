// @ts-check
import { defineConfig } from 'astro/config';

// For GitHub Pages:
//   user site  (hafizhuddinr.github.io)          -> SITE=https://hafizhuddinr.github.io  BASE=/
//   project site (hafizhuddinr.github.io/portfolio) -> BASE=/portfolio
// Custom domain later: set SITE to the domain and BASE to /.
export default defineConfig({
  site: process.env.SITE ?? 'https://hafizhuddinr.github.io',
  base: process.env.BASE ?? '/',
  trailingSlash: 'ignore',
});
