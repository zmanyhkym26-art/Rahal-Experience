'use strict';
// Run with node tests/world.test.cjs. No browser, DOM or runtime dependencies.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const source = path.resolve(__dirname, '../world.js');
const box = {};
if (fs.existsSync(source)) vm.runInNewContext(fs.readFileSync(source, 'utf8'), box, {filename:'world.js'});
const { World } = box;
function illustration(svg, width, height) {
  assert.equal(typeof svg, 'string');
  assert.match(svg, /^<svg\s[^>]*width="100%"/);
  assert.match(svg, new RegExp(`^<svg [^>]*viewBox="0 0 ${width} ${height}"`));
  assert.match(svg, /<\/svg>$/);
  assert.match(svg, /aria-hidden="true"/);
  assert.doesNotMatch(svg, /<(text|title|script|image|foreignObject|a|animate\w*)\b|\bon\w+=|href="(?!#)|url\((?!#)/i);
  assert.doesNotMatch(svg, /NaN|undefined|Infinity/);
  const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size);
  for (const m of svg.matchAll(/(?:url\(#|href="#)([\w-]+)/g)) assert.ok(ids.includes(m[1]), `dangling reference ${m[1]}`);
  return ids;
}
test('a classic script can paint the harbor twice without shared paint servers', () => {
  assert.equal(typeof World?.scene, 'function', 'missing World.scene');
  const a = World.scene(0), b = World.scene(0);
  const ids = illustration(a, 760, 440), other = illustration(b, 760, 440);
  assert.ok(ids.length && !other.some(id => ids.includes(id)));
  for (const element of ['sun','lighthouse','town','dhow','sea']) assert.ok(a.includes(`data-art="${element}"`), element);
  assert.equal(Object.keys(box).join(' '), 'World');
});

test('oasis: terraced date gardens descend to a spring', () => {
  const svg = World.scene(1);
  illustration(svg, 760, 440);
  for (const element of ['grove', 'terraces', 'spring', 'cascade']) assert.ok(svg.includes(`data-art="${element}"`), element);
  assert.doesNotMatch(svg, /data-art="lighthouse"/);
});

test('souk: fluted awnings, spice pyramids and strings of pennants', () => {
  const svg = World.scene(2);
  illustration(svg, 760, 440);
  for (const element of ['awning', 'spices', 'pennants']) assert.ok(svg.includes(`data-art="${element}"`), element);
  assert.doesNotMatch(svg, /data-art="lighthouse"/);
});

test('dark sky: an observatory, a telescope, lanterns and a crescent', () => {
  const svg = World.scene(3);
  illustration(svg, 760, 440);
  for (const element of ['telescope', 'observatory', 'lights', 'moon']) assert.ok(svg.includes(`data-art="${element}"`), element);
  assert.doesNotMatch(svg, /data-art="lighthouse"/);
});

test('clifftop library: book pediment, vaulted shelves, bridge through cloud banks', () => {
  const svg = World.scene(4);
  illustration(svg, 760, 440);
  for (const element of ['library', 'books', 'viaduct', 'cliff', 'clouds']) assert.ok(svg.includes(`data-art="${element}"`), element);
  assert.doesNotMatch(svg, /data-art="lighthouse"/);
});

test('atlas: stable overlay anchors, five shorelines, four voyages, selection and no SVG controls',()=>{
  assert.equal(typeof World?.map, 'function','missing World.map');
  const centers = [[13,72],[30,32],[50,70],[69,32],[87,69]];
  for (let i=0;i<5;i++) {
    const svg=World.map(i);
    illustration(svg,1000,490);
    const stops=[...svg.matchAll(/data-stop="(\d)" data-center="([\d.]+) ([\d.]+)" data-current="(true|false)"/g)];
    assert.deepEqual(stops.map(m=>[+m[2],+m[3]]),centers);
    assert.deepEqual(stops.filter(m=>m[4]==='true').map(m=>+m[1]),[i]);
    assert.equal((svg.match(/data-art="shore"/g)||[]).length,5);
    assert.equal((svg.match(/data-leg=/g)||[]).length,4);
    assert.ok(svg.includes('stroke-dasharray') && svg.includes('data-art="dhow"'));
    assert.ok(svg.includes('pointer-events="none"') && svg.includes('preserveAspectRatio="none"'));
  }
  for(const [x,y] of centers){
    assert.ok(y>=18 && y<=85);
    for(const [u,v] of centers) if (u!==x) assert.ok(Math.abs(x-u)*2.8>=44 || Math.abs(y-v)*2.8*.49>=44);
  }
});

test('animation stylesheet is scoped; both motion opt-outs are present',()=>{
  const file = path.resolve(__dirname,'../world.css');
  assert.ok(fs.existsSync(file),'missing world.css');
  const css=fs.readFileSync(file,'utf8');
  assert.match(css,/\.rw-world\s+\.rw-dash\s*\{[^}]*animation:/);
  assert.match(css,/\.rw-world\s+\.rw-voyage\s*\{[^}]*animation:/);
  assert.match(css,/\[data-motion="off"\] .rw-world/);
  assert.match(css,/prefers-reduced-motion:\s*reduce/);
  assert.doesNotMatch(css,/@import|url\(/);
});

test('word miniatures: catalogue names work in title case, unsupported keys are inert',()=>{
  assert.equal(typeof World?.word,'function','missing World.word');
  const keys=['book', 'pencil', 'apple', 'water', 'bread', 'milk', 'rice', 'banana', 'sun', 'rain', 'snow', 'wind', 'ship', 'home', 'lamp', 'city', 'library', 'market', 'shop', 'tree', 'flower', 'island', 'tea', 'orange', 'grapes', 'lemon', 'watermelon'];
  for(const key of keys){
    const image=World.word(key[0].toUpperCase()+key.slice(1));
    illustration(image,100,100);
    assert.ok(image.includes('wordpic'));
  }
  for(const key of ['<script>',null,undefined,'__proto__','toString','unknown'])assert.equal(World.word(key),'');
});
