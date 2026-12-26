// Offline lexical key, not a recording or a speech recognizer.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
require('../content.js');
require('../curriculum.js');
const { Course: c, Curriculum: api } = globalThis;
const fixture = name => fs.readFileSync(path.join(__dirname, 'content31.' + name), 'utf8');
const words = fixture('words.tsv').trim().split(/\r?\n/).slice(1).map(line => line.split('\t'));

// Numeric syllables are written separately in the key. 5 = neutral; v = ü.
function mark(syllable) {
  const text = syllable.slice(0, -1).replace('v', 'ü');
  const tone = Number(syllable.at(-1));
  if (tone === 5) return text;
  const i = text.includes('a') ? text.indexOf('a') : text.includes('e') ? text.indexOf('e') :
    text.includes('ou') ? text.indexOf('o') : text.search(/[iouü](?!.*[iouü])/);
  assert.ok(i >= 0, syllable);
  return (text.slice(0, i + 1) + ['','\u0304','\u0301','\u030c','\u0300'][tone] + text.slice(i + 1)).normalize('NFC');
}
const letters = s => s.toLowerCase().replace(/[ '.,]/g, '');
function selected(q) {
  const choices = q.options.filter(o => o.id === q.correctOptionId);
  assert.equal(choices.length, 1, q.id);
  assert.equal(new Set(q.options.map(o => o.text)).size, q.options.length, q.id);
  return choices[0].text;
}

test('60 units / 365 Arabic cues → English and simplified Chinese, no row moves', () => {
  assert.equal(c.units.length, 60);
  assert.equal(words.length, 365);
  const actual = c.units.flatMap((unit, i) => {
    assert.equal(unit.i, i);
    return unit.words.map(([a, e, z, p, ...extra], j) => {
      assert.equal(extra.length, 0);
      assert.ok(p);
      return [`${i}.${j}`, a, e, z];
    });
  });
  assert.equal(actual.length, words.length);
  const mismatches = actual.filter((row, n) => row.join('\t') !== words[n].slice(0, 4).join('\t'));
  assert.deepEqual(mismatches, []);
});

test('365 independent numeric readings: initials, finals, mark position and neutral tones', () => {
  for (const [id,,, zh, reading] of words) {
    const [i, j] = id.split('.');
    const p = c.units[i].words[j][3];
    const syllables = reading.match(/[a-z]+[1-5]/g);
    assert.equal(syllables.join(''), reading, id);
    assert.equal(syllables.length, zh.match(/\p{Script=Han}/gu).length, id);
    assert.equal(letters(p), syllables.map(mark).join(''), `${id} ${zh}`);
    if (reading.includes('er4') && reading !== 'er4' && !reading.startsWith('er4')) assert.ok(p.includes("'èr"), id);
  }
});

test('730 word IDs: choice and writing answers against the separate table', () => {
  for (const [key, ar, en, zh] of words) {
    const [i,j] = key.split('.');
    for (const [lang, text] of [['en', en], ['zh', zh]]) {
      const id = `${lang}:w:${i}:${j}`;
      const q = api.byId(id, 2), write = api.byId(id, 3);
      assert.equal(q.id, id);
      assert.equal(q.face, text, id);
      assert.equal(q.say, text, id);
      assert.equal(selected(q), ar, id);
      assert.equal(q.correctOptionId, 'w' + j, id);
      assert.equal(write.face, ar, id);
      assert.ok(write.acceptedAnswers.includes(text), id);
    }
  }
});

const answers = JSON.parse(fixture('answers.json'));
function shape(x) {
  if (Array.isArray(x)) return x.map(shape);
  if (!x || typeof x !== 'object') return typeof x === 'string' ? '*' : x;
  const locked = ['id','lang','type','skill','world','scene','correctOptionId','audioLang','strokeChar'];
  return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, locked.includes(k) ? v : shape(v)]));
}

test('13 base items, including both 3-turn dialogues: resolve by text, not answer position', () => {
  const digest = require('node:crypto').createHash('sha256').update(JSON.stringify(shape(c.QUESTIONS))).digest('hex');
  assert.equal(digest, answers.shapeSHA256, 'changed question fields, IDs, order or options');
  assert.equal(c.QUESTIONS.length, 13);
  assert.deepEqual(c.QUESTIONS.map(q => q.id), Object.keys(answers.base));
  for (const q of c.QUESTIONS) {
    const expected = answers.base[q.id];
    if (q.options) assert.equal(selected(q), expected, q.id);
    else if (q.pairs) {
      assert.equal(q.pairs.length, Object.keys(expected).length, q.id);
      assert.deepEqual(Object.fromEntries(q.pairs.map(p => [p.left, p.right])), expected, q.id);
    } else if (q.turns) assert.deepEqual(q.turns.map(selected), expected, q.id);
    else if (q.tokens) {
      assert.equal(q.correctOrder.join(q.lang === 'en' ? ' ' : ''), expected, q.id);
      assert.deepEqual([...q.tokens].sort(), [...q.correctOrder].sort(), q.id);
    } else assert.deepEqual(q.acceptedAnswers, expected, q.id);
  }
  assert.equal(api.byId('en-listen').audioText, 'Two apples, please.');
  assert.equal(api.byId('zh-listen').audioText, '水');
  assert.match(api.byId('en-compre').passage, /eats an apple before class/);
  assert.match(api.byId('zh-compre').passage, /请给我一杯茶/);
});

test('10 stories: 30 independent meanings with line references, 60 graded answers', () => {
  assert.equal(c.stories.length, 10);
  assert.equal(c.stories.flatMap(s => s.lines).length, 32);
  for (const [i, story] of c.stories.entries()) {
    assert.equal(story.qs.length, 3);
    for (const [j, [line, meaning, en, zh]] of answers.stories[i].entries()) {
      const [,english,chinese] = story.lines[line - 1];
      assert.ok(english.includes(en) && chinese.includes(zh), `${i}:${j} ${meaning}`);
      for (const lang of ['en', 'zh']) {
        const id = `${lang}:story:${i}:${j}`;
        const q = api.byId(id);
        assert.equal(q.prompt, answers.prompts[i][j], id);
        assert.deepEqual(q.options.map(o => o.id), ['s0','s1','s2'], id);
        assert.equal(selected(q), answers.labels[i][j], id + ' ' + meaning);
      }
    }
  }
});

test('time before the mountain trip, pencil and school size are unambiguous', () => {
  const first = c.stories[7].lines[0];
  assert.match(first[1], /had never climbed/);
  assert.match(first[0], /كنتُ|سبق/);
  assert.ok(first[2].includes('以前') && first[3].includes('yǐqián'));
  assert.ok(c.stories[3].lines[1][0].includes('رصاص'));
  const school = c.stories[9].lines[3];
  assert.ok(school[2].includes('很小的学校') && school[3].includes('hěn xiǎo de xuéxiào'));
});

test('where 哪里 has the same teaching reading across dialogues', () => {
  const where = c.talks.filter(r => r[2].includes('哪里'));
  assert.equal(where.length, 4);
  for (const row of where) assert.ok(row[3].includes('nǎlǐ'), row[2] + ' ' + row[3]);
});

test('no full solution in writing placeholders or ordering instructions; polite order is unique', () => {
  for (const q of c.QUESTIONS.filter(x => x.acceptedAnswers)) {
    for (const answer of q.acceptedAnswers) assert.ok(!q.placeholder.includes(answer), q.id);
  }
  assert.doesNotMatch(api.byId('zh-order').prompt.zh, /我想喝水/);
  assert.match(api.byId('en-order').prompt.en, /please.+(?:last|end)/i);
  assert.doesNotMatch(api.byId('zh-listen').title.en, /water/i);
  assert.match(api.byId('zh-listen').mistakes.c.en, /ui/);
  assert.doesNotMatch(api.byId('en-match').explain.en, /water = water/);
  assert.doesNotMatch(api.byId('zh-match').explain.zh, /水=水/);
  assert.doesNotMatch(api.byId('zh-match').prompt.en, /each Chinese character/i);
});

test('four distinct tones: native listening stimuli, not a spoken answer key', () => {
  assert.equal(c.TONES.length, 4);
  assert.equal(c.TONE_QUIZ.length, 4);
  for (const [i, pair] of answers.tones.entries()) {
    const [char, reading] = pair.split(' '), line = c.TONES[i], quiz = c.TONE_QUIZ[i];
    assert.deepEqual([line.char,line.example,line.tone,line.mark], [char,reading,i+1,reading[1]]);
    assert.deepEqual([quiz.id,quiz.tone,quiz.audioText,quiz.example], ['tq'+(i+1),i+1,char,reading]);
    const q = api.byId(`zh:tone:${i}:0`);
    assert.equal(q.audioText, char);
    assert.equal(selected(q)[0], reading[1]);
  }
});
