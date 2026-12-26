// node --test tests/character.test.mjs — no application, server or npm setup needed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const src = new URL('../character.js', import.meta.url);
const world = {};
if (existsSync(src)) runInNewContext(readFileSync(src, 'utf8'), world);
const { Suhail } = world;

function art(variant, mood = 'welcome') {
  assert.equal(typeof Suhail?.render, 'function', 'Suhail.render is missing');
  const svg = Suhail.render(mood, variant);
  assert.equal(typeof svg, 'string');
  const root = svg.match(/^<svg\b[^>]*>/)?.[0];
  assert.ok(root && /class="suhail"/.test(root), 'inline .suhail SVG');
  assert.ok(root.includes(`data-variant="${variant}"`), `missing ${variant}`);
  assert.ok(root.includes(`data-mood="${mood}"`), `missing ${mood}`);
  assert.match(root, /viewBox="0 0 (\d+) \1"/);
  assert.match(root, /role="img"[^>]*aria-label="[^"]*سهيل|role="img"[^>]*aria-label="[^"]*سُهيل/);
  assert.doesNotMatch(svg, /<(?:image|script|foreignObject)|(?:href|src)="(?!#)|url\((?!#)|undefined|NaN/i);
  return svg;
}

function paths(svg) {
  return Array.from(svg.matchAll(/<path\b[^>]*\sd="([^"]+)"/g), m => m[1]);
}

test('golden wayfinder has a complete silhouette, expressive face and travel gear', () => {
  const svg = art('star');
  for (const part of ['head', 'body', 'eye-l', 'eye-r', 'brow-l', 'brow-r', 'mouth', 'hand-l', 'hand-r', 'foot-l', 'foot-r', 'scarf', 'compass']) {
    assert.ok(svg.includes(`data-part="${part}"`), `missing ${part}`);
  }
  assert.ok(paths(svg).some(d => d.includes('C')), 'curved contours');
  assert.ok(svg.includes('<radialGradient'), 'dimensional shading');
});

test('fennec and Arabian foal have species-specific outlines as well as shared insignia', () => {
  const golden = new Set(paths(art('star')));
  for (const [variant, features] of [['fox', ['ear-l', 'ear-r', 'forelock', 'tail', 'nose']], ['foal', ['ear-l', 'ear-r', 'mane', 'muzzle', 'tail', 'chart']]]) {
    const svg = art(variant);
    for (const key of [...features, 'scarf', 'compass', 'hand-l', 'hand-r', 'foot-l', 'foot-r']) {
      assert.ok(svg.includes(`data-part="${key}"`), `${variant} ${key}`);
    }
    const outlines = paths(svg).filter(d => !golden.has(d));
    assert.ok(outlines.length >= 10, `${variant} needs original contours`);
    outlines.forEach(d => golden.add(d));
  }
});

const moods = ['welcome','think','listen','explain','encourage','celebrate','read','write','explore','surprise','gentle'];
const cast = ['star','fox','foal'];
test('all 33 performances have distinct gestures, meaningful props and independent SVG references', () => {
  const used = new Set();
  for (const variant of cast) {
    const poses = new Set(), labels = new Set();
    for (const mood of moods) {
      const svg = art(variant, mood);
      poses.add(paths(svg).join('|'));
      labels.add(svg.match(/aria-label="([^"]+)"/)[1]);
      const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
      for (const id of ids) {
        assert.ok(!used.has(id), `duplicate ${id}`);
        used.add(id);
      }
      for (const [,ref] of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.includes(ref), ref);
      const prop = { read: 'book', write: 'pencil', explore: 'map', celebrate: 'confetti' }[mood];
      if (prop) assert.ok(svg.includes(`data-part="${prop}"`), `missing ${prop}`);
    }
    assert.equal(poses.size, moods.length);
    assert.equal(labels.size, moods.length);
  }
});

test('unrecognized inputs render a safe default', () => {
  for (const key of [undefined, null, 'constructor', '__proto__', '" onload="alert(1)']) {
    const markup = Suhail.render(key, key);
    assert.match(markup.slice(0, 160), /data-variant="star" data-mood="welcome"/);
    assert.ok(!markup.includes('onload'));
  }
});

test('studio is an offline Arabic comparison linked to the local application', () => {
  const page = new URL('../studio.html', import.meta.url);
  assert.ok(existsSync(page), 'studio.html missing');
  const html = readFileSync(page, 'utf8');
  assert.match(html, /<html[^>]*lang="ar"[^>]*dir="rtl"/);
  assert.match(html, /<a [^>]*href="index.html"/);
  for (const asset of ['assets/Regular.woff','assets/Bold.woff','character.js','character.css']) {
    assert.ok(html.includes(asset), `studio should load ${asset}`);
    assert.ok(existsSync(new URL(asset, page)), `${asset} not provided`);
  }
  for (const file of [html, readFileSync(src, 'utf8'), readFileSync(new URL('character.css', page), 'utf8')]) {
    assert.doesNotMatch(file, /(?:url\(|src=|href=)["']?(?:https?:)?\/\/|\bfetch\s*\(|XMLHttpRequest/);
  }
});
