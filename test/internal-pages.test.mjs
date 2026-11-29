import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { test } from 'node:test';

async function filesBelow(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? filesBelow(path) : [path];
  }));
  return nested.flat();
}

test('internal components are not pages or sitemap entries', async () => {
  const pageFiles = await filesBelow(new URL('../pages', import.meta.url).pathname);
  assert.equal(pageFiles.some((path) => path.includes('/pages/components/')), false);

  const sitemap = await readFile(new URL('../public/sitemap-0.xml', import.meta.url), 'utf8');
  assert.doesNotMatch(sitemap, /\/components\//);
});
