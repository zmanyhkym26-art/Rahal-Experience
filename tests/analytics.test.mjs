import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const baseline = process.env.RAHAL_BASELINE === 'v21';
if (!baseline) require('../analytics.js');
const A = globalThis.Analytics;
const day = '2028-02-28';
const item = (event, changes = {}) => ({id: 'en-listen', event, skill: 'listening',
  kind: 'lesson', correct: true, support: false, day, evidence: 'recall', ...changes});

// Same behavioral probes on the original V2.1 commit path or the current V3 API.
function trace(...inputs) {
  if (baseline) return require('./analytics-v21.cjs')(inputs);
  const p = A.fresh();
  for (const input of inputs) A.record(p, input);
  const {mastered, xp, practice, retained} = A.summary(p, inputs.at(-1).day);
  return {mastered, xp, practice, retained, due: p.records['en-listen'].due};
}

test('an early review cannot certify retention or postpone the next due day', () => {
  const {due, retained} = trace(item('first'), item('again', {kind: 'review'}));
  assert.deepEqual({due, retained}, {due: '2028-02-29', retained: 0});
});

test('a due review moves forward exactly once, even with two fresh commits', () => {
  const dueReview = {kind: 'review', day: '2028-02-29'};
  const {due, retained} = trace(item('first'), item('due', dueReview), item('extra', dueReview));
  assert.deepEqual({due, retained}, {due: '2028-03-03', retained: 1});
});

test('a supported success earns only practice, not mastery XP', () => {
  const {xp, practice} = trace(item('with-help', {support: true}));
  assert.deepEqual({xp, practice}, {xp: 0, practice: 2});
});

const v3 = baseline ? test.skip : test;
const zero = {xp: 0, practice: 0, independent: false};
const first = {xp: 20, practice: 0, independent: true};
const practice = {xp: 0, practice: 2, independent: false};
const restore = p => JSON.parse(JSON.stringify(p));

v3('only the first independent success pays XP and stars; an error pays nothing', () => {
  const p = A.fresh();
  assert.deepEqual(A.record(p, item('wrong', {correct: false})), zero);
  assert.equal(p.records['en-listen'].due, null);
  assert.deepEqual(A.record(p, item('retry', {support: true})), practice);
  assert.equal(p.records['en-listen'].independent, false);
  assert.equal(p.stars, 0);
  assert.equal(p.records['en-listen'].due, null);
  assert.deepEqual(A.record(p, item('station', {kind: 'station'})), first);
  assert.equal(A.record(p, item('repeat')).xp, 0);
  A.record(p, item('worse', {support: true}));
  A.record(p, item('miss', {correct: false}));
  assert.equal(p.records['en-listen'].independent, true);
  assert.deepEqual([p.xp, p.stars, p.practice], [20, 3, 2]);
});

v3('event IDs are language-local, permanent, and idempotent across JSON restores', () => {
  const p = A.fresh();
  const commit = item('commit');
  assert.deepEqual(A.record(p, commit), first);
  const saved = restore(p);
  assert.deepEqual(A.record(saved, commit), zero);
  assert.deepEqual(A.record(saved, {...commit, id: 'other', day: '2028-03-05'}), zero);
  assert.deepEqual(saved, p);
  assert.deepEqual(A.record(A.fresh(), commit), first);
  assert.deepEqual(A.record(saved, item('repeat-1')), {...practice, independent: true});
  assert.deepEqual(A.record(saved, item('repeat-2', {support: true})), zero);
  assert.deepEqual(A.record(saved, item('another-day', {day: '2028-02-29'})), {...practice, independent: true});
  assert.deepEqual([saved.xp, saved.stars, saved.practice], [20, 3, 4]);
});

v3('games give capped practice only; exams and placement give nothing or affect scheduling', () => {
  const p = A.fresh();
  for (const kind of ['placement', 'exam']) {
    assert.deepEqual(A.record(p, item(kind, {kind})), zero);
  }
  assert.deepEqual(A.record(p, item('game', {kind: 'game'})), practice);
  assert.deepEqual(A.record(p, item('game2', {kind: 'game'})), zero);
  assert.deepEqual([p.xp, p.stars, p.practice], [0, 0, 2]);
  assert.equal(p.records['en-listen'].independent, false);
  assert.equal(p.records['en-listen'].due, null);
  assert.deepEqual(A.record(p, item('story', {kind: 'story'})), first);
  const due = p.records['en-listen'].due;
  for (const kind of ['placement', 'exam', 'game']) {
    A.record(p, item('due-' + kind, {kind, day: due}));
    assert.equal(p.records['en-listen'].due, due);
    assert.equal(A.summary(p, due).retained, 0);
  }
});

v3('summary separates recall, comprehension, application, completion and later recall', () => {
  const p = A.fresh();
  A.record(p, item('listen'));
  A.record(p, item('read', {id: 'en-read', skill: 'reading', evidence: 'understand', kind: 'story'}));
  A.record(p, item('read-again', {id: 'en-read', skill: 'reading', evidence: 'understand'}));
  A.record(p, item('write', {id: 'en-write', skill: 'writing', evidence: 'apply'}));
  A.record(p, item('help', {id: 'word', support: true}));
  A.record(p, item('wrong', {id: 'err', correct: false}));
  for (const kind of ['placement', 'exam', 'game']) A.record(p, item(kind, {id: kind, kind}));
  const {completed, recall, understand, mastered, retained, xp, stars} = A.summary(restore(p), day);
  assert.deepEqual({completed, recall, understand, mastered, retained, xp, stars},
    {completed: 4, recall: 1, understand: 1, mastered: 3, retained: 0, xp: 60, stars: 9});
});

v3('due IDs are oldest first and spaced by 1/3/7/14/30 civil days from actual success', () => {
  const p = A.fresh();
  const id = 'en-listen';
  A.record(p, item('a', {day: '2027-12-31'}));
  assert.equal(p.records[id].due, '2028-01-01');
  A.record(p, item('b', {day: '2028-01-02', id: 'en-read'}));
  assert.deepEqual(A.summary(p, '2028-01-02').due, [id]);
  assert.deepEqual(A.summary(p, day).due, [id, 'en-read']);
  // First review is late, then across leap day, DST and month ends.
  for (const [today, next] of [['2028-02-28', '2028-03-02'], ['2028-03-02', '2028-03-09'],
      ['2028-03-09', '2028-03-23'], ['2028-03-23', '2028-04-22'], ['2028-04-22', '2028-05-22']]) {
    A.record(p, item(today, {day: today, kind: 'review'}));
    assert.equal(p.records[id].due, next);
    assert.deepEqual(A.summary(p, today).due, ['en-read']);
    assert.equal(A.summary(p, today).retained, 1);
    assert.equal(A.summary(p, today).mastered, 2);
    A.record(p, item('early-' + today, {day: today, kind: 'review', support: true}));
    assert.equal(p.records[id].due, next);
  }
});

v3('a due miss or supported review restarts at one day without losing prior mastery', () => {
  for (const lapse of [{correct: false}, {support: true}]) {
    const p = A.fresh();
    A.record(p, item('one'));
    A.record(p, item('two', {kind: 'review', day: '2028-02-29'}));
    A.record(p, item('three', {kind: 'review', day: '2028-03-03', ...lapse}));
    A.record(p, item('four', {kind: 'review', day: '2028-03-03', support: true}));
    const s = A.summary(p, '2028-03-03');
    assert.equal(s.retained, 0);
    assert.equal(s.mastered, 1);
    assert.equal(s.xp, 20);
    assert.equal(p.records['en-listen'].due, '2028-03-04');
    A.record(p, item('five', {kind: 'review', day: '2028-03-04'}));
    assert.equal(p.records['en-listen'].due, '2028-03-07');
  }
});

v3('clock rollback cannot grant credit, move a due date, or consume an event', () => {
  const p = A.fresh();
  A.record(p, item('first'));
  A.record(p, item('future', {id: 'other', day: '2028-03-04', correct: false}));
  const saved = restore(p);
  const review = item('blocked', {day: '2028-03-03', kind: 'review'});
  assert.deepEqual(A.record(p, review), zero);
  assert.deepEqual(A.record(p, item('stale', {id: 'new'})), zero);
  assert.deepEqual(p, saved);
  assert.deepEqual(A.summary(p, review.day).due, []);
  assert.deepEqual(p, saved);
  assert.deepEqual(A.record(p, {...review, day: '2028-03-04'}), {...practice, independent: true});
  assert.equal(p.records['en-listen'].due, '2028-03-07');
});

v3('today counts distinct successes, and streak gives yesterday grace but not missed days', () => {
  const p = A.fresh();
  const stats = d => { const {streak, today} = A.summary(p, d); return [streak, today]; };
  assert.deepEqual(stats(day), [0, 0]);
  A.record(p, item('a', {day: '2027-12-31'}));
  A.record(p, item('b', {day: '2028-01-01'}));
  A.record(p, item('c', {day: '2028-01-01', support: true}));
  A.record(p, item('d', {day: '2028-01-01', support: true, id: 'new'}));
  A.record(p, item('e', {day: '2028-01-01', id: 'miss', correct: false}));
  assert.deepEqual(stats('2028-01-01'), [2, 2]);
  A.record(p, item('miss', {day: '2028-01-02', correct: false}));
  assert.deepEqual(stats('2028-01-02'), [2, 0]);
  assert.deepEqual(stats('2028-01-03'), [0, 0]);
  A.record(p, item('game', {kind: 'game', id: 'en-game'}));
  assert.deepEqual(stats(day), [1, 1]);
  A.record(p, item('leap', {day: '2028-02-29'}));
  assert.deepEqual(stats('2028-03-01'), [2, 0]);
  assert.deepEqual(stats(day), [0, 0]);
});

v3('review queue deduplicates due and unresolved work and removes recovered repeats', () => {
  const p = A.fresh();
  const mistake = item('miss', {id: 'a', correct: false});
  A.record(p, mistake);
  A.record(p, mistake);
  assert.deepEqual(A.summary(p, day).repeat, []);
  A.record(p, {...mistake, event: 'miss-again'});
  A.record(p, item('retry', {id: 'a', support: true}));
  A.record(p, item('ok', {id: 'b'}));
  A.record(p, item('hard', {id: 'b', correct: false}));
  A.record(p, item('text', {id: 'c', skill: 'reading', support: true}));
  A.record(p, item('game', {id: 'd', kind: 'game', correct: false}));
  const next = '2028-02-29';
  const s = A.summary(p, next);
  assert.deepEqual(s.repeat, ['a']);
  assert.deepEqual(s.due, ['b']);
  assert.deepEqual(s.queue, ['b', 'a', 'c']);
  A.record(p, item('fix', {kind: 'review', id: 'a', day: next}));
  assert.deepEqual(A.summary(p, next).queue, ['b', 'c']);
  assert.deepEqual(A.summary(p, next).repeat, []);
  assert.deepEqual(A.summary(p, day).queue, []);
});

v3('skill rows count distinct items and best independent work, with errors and support per commit', () => {
  const p = A.fresh();
  const bad = item('miss', {correct: false});
  A.record(p, bad);
  A.record(p, bad);
  A.record(p, item('miss-again', {correct: false, support: true}));
  A.record(p, item('text', {support: true}));
  A.record(p, item('second', {id: 'b'}));
  A.record(p, item('again', {id: 'b'}));
  A.record(p, item('play', {kind: 'game', id: 'c', skill: 'play'}));
  assert.deepEqual(A.summary(p, day).weak, ['listening']);
  assert.deepEqual(A.summary(p, day).skills, [
    {skill: 'listening', total: 2, independent: 1, errors: 2, hints: 2}
  ]);
  A.record(p, item('recovered'));
  assert.deepEqual(A.summary(p, day).weak, []);
  // A word may switch from vocabulary choice to writing at another level.
  A.record(p, item('write', {id: 'b', skill: 'writing', evidence: 'apply'}));
  const s = A.summary(p, day);
  assert.equal(s.mastered, 2);
  assert.deepEqual(s.skills, [
    {skill: 'listening', total: 2, independent: 2, errors: 2, hints: 2},
    {skill: 'writing', total: 1, independent: 1, errors: 0, hints: 0}
  ]);
  s.skills[0].total = 999;
  assert.equal(A.summary(p, day).skills[0].total, 2);
});

v3('difficulty moves gradually with recent independent work, not age, XP or repeats', () => {
  const p = A.fresh();
  const level = () => A.summary(p, day).difficulty;
  assert.equal(level(), 1);
  for (let i = 0; i < 10; i++) A.record(p, item('again-' + i));
  for (let i = 0; i < 6; i++) A.record(p, item('g' + i, {id: 'g' + i, kind: 'game'}));
  assert.equal(level(), 1);
  const levels = [];
  for (let i = 0; i < 7; i++) {
    A.record(p, item('right' + i, {id: 'i' + i}));
    levels.push(level());
  }
  assert.deepEqual(levels, [1, 2, 2, 2, 3, 3, 3]);
  const saved = restore(p);
  saved.age = 99;
  saved.xp = 0;
  assert.equal(A.summary(saved, day).difficulty, 3);
  for (let i = 0; i < 8; i++) {
    const before = level();
    A.record(p, item('hint' + i, {id: 'h' + i, support: true}));
    assert.ok(Math.abs(level() - before) <= 1);
  }
  assert.equal(level(), 1);
  assert.equal(A.summary(p, day).hintHeavy, true);
  for (let i = 0; i < 8; i++) A.record(p, item('fix' + i, {id: 'h' + i}));
  assert.equal(A.summary(p, day).hintHeavy, false);
  assert.equal(level(), 3);
});

v3('invalid dates, malformed flags, empty IDs or unsupported labels cannot change a profile', () => {
  const p = A.fresh();
  const before = restore(p);
  const invalidDays = ['2027-02-29', '2028-02-30', '2028-13-01', '2028-1-01', 'not-a-day', null];
  for (const changes of [...invalidDays.map(day => ({day})), {support: undefined}, {correct: 'false'},
      {id: ''}, {event: ' '}, {skill: null}, {kind: 'unknown'}, {evidence: 'guess'}]) {
    assert.deepEqual(A.record(p, item('invalid', changes)), zero);
    assert.deepEqual(p, before);
  }
  A.record(p, item('real'));
  const after = restore(p);
  for (const invalid of invalidDays) {
    const s = A.summary(p, invalid);
    assert.deepEqual([s.today, s.streak, s.due, s.queue], [0, 0, [], []]);
  }
  assert.deepEqual(p, after);
});

v3('opaque IDs remain distinct after serialization even when they match inherited names', () => {
  let p = A.fresh();
  for (const key of ['toString', 'valueOf', 'hasOwnProperty']) {
    assert.deepEqual(A.record(p, item(key, {id: key, skill: key})), first);
    p = restore(p);
    assert.equal(Object.hasOwn(p.records, key), true);
    assert.deepEqual(A.record(p, item(key, {id: key, skill: key})), zero);
  }
  assert.equal(A.summary(p, day).mastered, 3);
});

v3('fresh top-level value types survive recording and JSON round trips for the V3 storage validator', () => {
  const shape = data => Object.fromEntries(Object.entries(data).map(([key, value]) =>
    [key, Array.isArray(value) ? 'array' : typeof value]));
  const p = A.fresh();
  const expected = shape(p);
  A.record(p, item('miss', {correct: false}));
  assert.deepEqual(shape(restore(p)), expected);
  A.record(p, item('retry', {support: true}));
  assert.deepEqual(shape(restore(p)), expected);
});

v3('an unrepresentable next due date never becomes an already overdue item', () => {
  const p = A.fresh();
  const end = '9999-12-31';
  A.record(p, item('last', {day: end}));
  assert.equal(p.records['en-listen'].due, null);
  assert.deepEqual(A.summary(p, end).due, []);
  A.record(p, item('still-last', {kind: 'review', day: end}));
  assert.equal(A.summary(p, end).retained, 0);
});
