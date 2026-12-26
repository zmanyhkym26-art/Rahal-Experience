const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
function load(n){if(fs.existsSync(n))require('../'+n)}
load('storage.js');load('analytics.js');
const open=(io,validate=x=>x.schema===3)=>globalThis.StorageV3?.open(()=>io,()=>({schema:3,attempts:{}}),validate);
for(const x of ['age','content','curriculum','assessment','learning'])load(x+'.js');
const L=globalThis.Learning; const day='2026-12-26';
const events=[];const record=(p,x)=>{events.push(x);return {independent:x.correct&&!x.support,xp:0,practice:0}};
function fresh(){assert.ok(L,'learning session lifecycle missing');return L.create(Analytics.fresh)}
test('station never a full lesson, replay and double submit rejected',()=>{
 const s=fresh(),a=L.start(s,'station',['en-write'],1,'one');a.r.writing='water';const n=events.length;
 L.check(a,{},day,record); L.check(a,{},day,record);assert.equal(events.length,n+1);assert.equal(a.phase,'checked');L.next(s,a);assert.equal(a.phase,'result');assert.equal(L.outcome(a).complete,false);
});
test('hint/transcript locked; resume seed, draft and independent attempts across languages, themes and devices',()=>{
 const s=fresh(),a=L.start(s,'lesson',Curriculum.family('en'),1,'skills');L.support(a,'text');L.support(a,'text');a.r.selectedOptionId='a';s.lang='zh';const b=L.start(s,'station',['zh-write-pinyin'],1,'char');b.r.writing='sh'; Age.change(s,{age:'kid',look:'adult'});
 const copy=JSON.parse(JSON.stringify(s));assert.ok(L.valid(copy));const c=copy.attempts[a.key];assert.equal(c.seed,a.seed);assert.equal(c.r.selectedOptionId,'a');assert.equal(copy.attempts[b.key].r.writing,'sh');L.check(c,{},day,record);assert.equal(events.at(-1).support,true);assert.equal(c.history[0].mode,'transcript');assert.equal(L.outcome(c).complete,false);
});
test('placement does not record mastery, language levels independent, no retry inflation',()=>{
 const s=fresh(),n=events.length,a=L.start(s,'placement',['en-write'],1,'place');a.r.writing='wrong';L.check(a,{},day,record);assert.equal(a.phase,'checked');L.next(s,a);assert.equal(events.length,n);assert.equal(s.placement.en.score,0);assert.equal(s.placement.zh,null);
});
test('feedback recovery is not independent; constrained reward and correct celebration',()=>{
 const s=fresh(),a=L.start(s,'lesson',['en-write','en-compre'],1,'drill');a.r.writing='wrong';L.check(a,{},day,record);assert.equal(a.phase,'retry');L.retry(a);a.r.writing='water';L.check(a,{},day,record);L.next(s,a);a.r.selectedOptionId='a';L.check(a,{},day,record);L.next(s,a);assert.equal(L.outcome(a).complete,true);assert.equal(L.outcome(a).stars,2);assert.equal(L.outcome(a).independent,1)
});
test('no replacement of an unfinished attempt, wrong-language content refused',()=>{const s=fresh(),a=L.start(s,'station',['en-write'],1,'s');assert.equal(L.start(s,'station',['en-write'],2,'s'),a);assert.throws(()=>L.start(s,'lesson',['zh-listen'],1,'wrong'));});