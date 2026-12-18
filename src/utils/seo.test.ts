import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCanonicalUrl, getPageMetadata } from './seo';

test('returns descriptive branded metadata for every route', () => {
  const routes = ['home', 'about', 'services', 'work', 'process', 'privacy', 'terms', 'cookie'] as const;

  for (const route of routes) {
    const meta = getPageMetadata(route);
    assert.ok(meta.title.includes('PixelCraft'));
    assert.ok(meta.description.length >= 60);
    assert.ok(meta.path.startsWith('/'));
  }
});

test('builds clean canonical URLs without duplicate slashes', () => {
  assert.equal(buildCanonicalUrl('https://pixelcraft.example/', '/work'), 'https://pixelcraft.example/work');
  assert.equal(buildCanonicalUrl('https://pixelcraft.example', 'services'), 'https://pixelcraft.example/services');
});
