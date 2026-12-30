import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { LANGS } from '../src/i18n/lang.ts';
import { PRO_LANGS, stillOf, TRADES } from '../src/pro/routes.ts';

test('every home page has its opening picture in the three shapes', () => {
  for (const name of [...LANGS, ...TRADES.flatMap((t) => PRO_LANGS.map((l) => stillOf(t, l)))]) for (const shape of ['movil', 'tableta', 'ancha'])
    assert.ok(existsSync(new URL(`../public/img/inicio/${name}-${shape}.webp`, import.meta.url)), `${name}-${shape}`);
});
