import assert from 'node:assert/strict';
import test from 'node:test';

import { localizedRoutePairs, standardLocalizedRoutes } from '../localized-routes.js';

test('every localized route is unique and paired', () => {
  assert.equal(localizedRoutePairs.length, 8);
  assert.equal(new Set(standardLocalizedRoutes).size, standardLocalizedRoutes.length);
  assert.equal(new Set(localizedRoutePairs.map(({ id }) => id)).size, localizedRoutePairs.length);

  for (const pair of localizedRoutePairs) {
    assert.match(pair.id, /^[a-z]+(?:-[a-z]+)*$/);
    assert.match(pair.es, /^\//);
    assert.match(pair.en, /^\/en\//);
  }
});

test('English content routes use English slugs', () => {
  const translatedRoutes = localizedRoutePairs.slice(1).map(({ en }) => en);
  const spanishSlugTerms = /xilofono|canciones|estrellita|cumpleanos|himno-alegria|para-ninos|con-notas/;

  for (const route of translatedRoutes) {
    assert.doesNotMatch(route, spanishSlugTerms);
  }
});
