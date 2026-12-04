import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test('support page copy avoids typographic dash characters', () => {
  const source = readFileSync(new URL('../pages/support.tsx', import.meta.url), 'utf8');
  assert.doesNotMatch(source, /[\u2013\u2014]/);
});
