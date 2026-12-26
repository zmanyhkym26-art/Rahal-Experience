const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
function load(n){if(fs.existsSync(n))require('../'+n)}
load('storage.js');
const open=(io,validate=x=>x.schema===3)=>globalThis.StorageV3?.open(()=>io,()=>({schema:3,attempts:{}}),validate);
load('content.js');load('curriculum.js');load('assessment.js');
test('five stages, 60 lessons in both languages, word keys reversible across stages',()=>{
 assert.ok(globalThis.Course?.units,'five-stage catalogue required');assert.equal(Course.units.length,60);assert.equal(Course.stories.length,10);
 for(const lang of ['en','zh'])for(let stage=0;stage<5;stage++){
  const us=Curriculum.stage(stage);assert.equal(us.length,12);
  for(const u of us){assert.ok(u.words.length>=3);for(const [i,word] of u.words.entries()){assert.ok(word.length>=4);const q=Curriculum.word(lang,u.i,i,2);assert.ok(q.options.length>=3);assert.equal(new Set(q.options.map(x=>x.text)).size,q.options.length);assert.equal(q.options.filter(x=>x.id===q.correctOptionId).length,1);assert.equal(Curriculum.byId(q.id,2).id,q.id)}}
 }
});
test('more demanding prompts as performance improves; no age input',()=>{for(const l of ['en','zh']){const qs=[1,2,3].map(n=>Curriculum.word(l,0,0,n));assert.equal(qs[0].options.length,2);assert.equal(qs[2].type,'writing');assert.ok(Assessment.evaluate(qs[2],{writing:qs[2].acceptedAnswers[0]}).correct)}});
test('stable id correct at shuffled positions, both multi-step dialogues and marked pinyin',()=>{for(const l of ['en','zh']){let q=Curriculum.byId(l+'-listen',1);assert.ok(new Set(Array.from({length:20},(_,i)=>Assessment.getShuffledOptions(q,i).findIndex(o=>o.id===q.correctOptionId))).size>1);assert.equal(Curriculum.byId(l+'-convo').turns.length,3)}assert.ok(Assessment.evaluate(Curriculum.byId('zh-write-pinyin'),{writing:'shui3'}).correct)});
test('no writing solution leaked by localized prompt, no accidental punctuation rejection',()=>{const q=Curriculum.byId('en-write');assert.equal(q.prompt.en.toLowerCase().includes('water'),false);assert.ok(Assessment.evaluate(q,{writing:'  Water. '}).correct)});
