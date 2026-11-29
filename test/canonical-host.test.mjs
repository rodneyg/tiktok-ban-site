import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const wwwBase = 'https://www.didtiktokgetbanned.com';
const apexBase = 'https://didtiktokgetbanned.com';
const sourceFiles = [
  'components/SEOHead.tsx',
  'pages/index.tsx',
  'pages/faq.tsx',
  'pages/status.tsx',
  'pages/support.tsx',
  'pages/timeline.tsx',
  'pages/what-this-means.tsx',
  'next-sitemap.config.js',
  'public/robots.txt',
  'public/sitemap-0.xml',
  'public/sitemap.xml',
];

test('SEO and sitemap addresses use the canonical www host', async () => {
  const sources = await Promise.all(sourceFiles.map((file) => readFile(new URL(`../${file}`, import.meta.url), 'utf8')));
  const combined = sources.join('\n');

  assert.match(combined, new RegExp(wwwBase.replaceAll('.', '\\.')));
  assert.doesNotMatch(combined, new RegExp(apexBase.replaceAll('.', '\\.')));
});
