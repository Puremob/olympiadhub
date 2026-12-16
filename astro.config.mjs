// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Адрес сайта подбирается автоматически:
// - GitHub Actions (GitHub Pages): https://<владелец>.github.io/<репозиторий>/
// - Vercel, Netlify и локальная работа: корень сайта "/"
// Свои значения можно задать переменными окружения SITE_URL и BASE_PATH
// (например, при подключении собственного домена к GitHub Pages: BASE_PATH=/).
const [owner = '', repo = ''] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const onGitHub = process.env.GITHUB_ACTIONS === 'true' && repo !== '';
const isUserSite = onGitHub && repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;

export default defineConfig({
  site: process.env.SITE_URL ?? (onGitHub ? `https://${owner.toLowerCase()}.github.io` : undefined),
  base: process.env.BASE_PATH ?? (onGitHub && !isUserSite ? `/${repo}` : '/'),
  trailingSlash: 'always',
  integrations: [react(), mdx()],
  markdown: {
    syntaxHighlight: false,
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});
