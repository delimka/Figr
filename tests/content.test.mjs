// Content checks for the four site languages. Node strips the TypeScript types when importing the locales.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { en } from '../src/locales/en.ts';
import { et } from '../src/locales/et.ts';
import { fi } from '../src/locales/fi.ts';
import { ru } from '../src/locales/ru.ts';

const locales = { et, fi, en, ru };
const read = (path) => fs.readFileSync(new URL(path, import.meta.url), 'utf8');

/** Nested messages as [path, value] pairs. Array items keep their index, so lists must have the same length. */
function flatten(value, prefix = '') {
  if (Array.isArray(value)) return value.flatMap((item, index) => flatten(item, `${prefix}[${index}]`));
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) => flatten(item, prefix ? `${prefix}.${key}` : key));
  }
  return [[prefix, value]];
}

/** Calls a message function with realistic numbers (1, 2, 5 and 21 cover the plural forms). */
function samples(fn) {
  return [1, 2, 5, 21].map((n) => fn(n, ...Array.from({ length: Math.max(0, fn.length - 1) }, () => 12)));
}

const forbidden = /lorem|ipsum|dummy|placeholder|example\.com|\?\?|\uFFFD|00a[0d]/iu;
// Case-sensitive: "nan" is part of ordinary words such as "maintenance" and "maanantai".
const broken = /\b(?:TODO|undefined|NaN|null)\b/u;
const reference = new Map(flatten(en));

for (const [language, messages] of Object.entries(locales)) {
  test(`${language}: same keys and list lengths as English`, () => {
    const keys = flatten(messages).map(([key]) => key);
    assert.deepEqual([...keys].sort(), [...reference.keys()].sort());
  });

  test(`${language}: every message is filled in`, () => {
    for (const [key, value] of flatten(messages)) {
      const source = reference.get(key);
      assert.equal(typeof value, typeof source, key);
      const texts = typeof value === 'function' ? samples(value) : [value];
      for (const text of texts) {
        assert.equal(typeof text, 'string', key);
        assert.ok(text.trim().length > 0, `${key} is empty`);
        assert.equal(text, text.trim(), `${key} has leading or trailing spaces`);
        assert.doesNotMatch(text, forbidden, key);
        assert.doesNotMatch(text, broken, key);
      }
    }
  });
}

test('every photo has a caption in every language', () => {
  const source = read('../src/lib/photos.ts');
  const ids = [...source.matchAll(/^\s+'([a-z0-9-]+)',$/gmu)].map((match) => match[1]);
  assert.ok(ids.length >= 30, `found only ${ids.length} photo ids`);
  for (const [language, messages] of Object.entries(locales)) {
    for (const id of ids) assert.ok(messages.photos[id]?.trim(), `${language}: no caption for ${id}`);
    assert.deepEqual(Object.keys(messages.photos).sort(), [...ids].sort(), `${language}: captions without a photo`);
  }
});

test('company contact details are real and kept in one place', () => {
  const company = read('../src/lib/company.ts');
  assert.match(company, /pavel\.pissarenko@figr\.ee/u);
  assert.match(company, /Pärnu mnt 560/u);
  assert.match(company, /\+372 52 66 828/u);
  assert.doesNotMatch(company, /example\.com|lorem/iu);
});
