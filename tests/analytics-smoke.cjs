// Runtime verification only: execute actual classic scripts without a DOM, Node module globals or I/O.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

assert.equal(require('../analytics.js'), globalThis.Analytics);
assert.equal(require('../rewards.js'), globalThis.Rewards);
const expected = Object.keys(Analytics.summary(Analytics.fresh(), '2028-03-01')).sort();
assert.deepEqual(expected, ('xp practice stars mastered completed recall understand retained streak today ' +
  'due weak repeat hintHeavy skills difficulty queue').split(' ').sort());
console.log('PASS CommonJS exports and globals; exact summary keys');

for (const order of [['rewards', 'analytics'], ['analytics', 'rewards']]) {
  const page = vm.createContext({});
  for (const name of ['content', 'assessment', 'lab', 'curriculum', 'age', ...order, 'checkpoint', 'learning']) {
    const file = path.join(__dirname, '..', name + '.js');
    vm.runInContext(fs.readFileSync(file, 'utf8'), page, {filename: name + '.js'});
  }
  const {Analytics: A, Learning: L, Curriculum: C} = page;
  const s = L.create(A.fresh);
  for (const lang of ['en', 'zh']) {
    s.lang = lang;
    const p = s.progress[lang];
    const q = C.word(lang, 0, 0);
    const a = L.start(s, 'lesson', [q.id], 1, 'word');
    a.r.selectedOptionId = q.correctOptionId;
    assert.equal(L.check(a, p, '2028-03-01', A.record), true);
    assert.equal(L.check(a, p, '2028-03-01', A.record), false);
    L.next(s, a);
    assert.equal(L.valid(JSON.parse(JSON.stringify(s))), true);
    assert.equal(p.xp, 20);
    assert.equal(A.summary(p, '2028-03-01').today, 1);
    const plan = L.plan(A.summary(p, '2028-03-02'), lang, null, 0);
    assert.equal(plan.reason, 'due');
    assert.deepEqual([...plan.ids], [q.id]);
  }
  console.log('PASS classic scripts ' + order.join(' -> ') + '; EN/ZH Learning.check, reload and due plan');
}