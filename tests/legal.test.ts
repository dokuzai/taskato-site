import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? read(`${dir}/${f.name}`) : /\.(astro|ts)$/.test(f.name) ? [`${dir}/${f.name}`] : []));

test('the site names its owner, never the old company', () => {
  for (const f of read('src')) assert.doesNotMatch(readFileSync(f, 'utf8'), /DOKUZ AI|FZCO|IFZA|SITE\.company/, f);
});

test('nothing but the consent choice is stored in the browser, as the cookie policy says', () => {
  for (const f of read('src')) if (!f.endsWith('CookieConsent.astro')) assert.doesNotMatch(readFileSync(f, 'utf8'), /document\.cookie|localStorage|sessionStorage|indexedDB/, f);
});
