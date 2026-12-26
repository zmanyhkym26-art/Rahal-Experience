const test=require('node:test'), assert=require('node:assert/strict');
const dir=process.env.V30?'../../experience-v3.0/':'../';
for(const file of ['content','age','assessment','curriculum','storage','analytics','learning'])require(dir+file+'.js');
const A=Analytics,L=Learning,C=Curriculum,day='2028-02-28';
const fresh=()=>{const s=L.create(A.fresh);s.profile.age='teen';return s};
function device(){let raw=null,writes=0;const io={getItem:()=>raw,setItem(k,v){raw=v;writes++}};const open=()=>StorageV3.open(()=>io,fresh,L.valid);return {open,io,get raw(){return raw},get writes(){return writes}}}
const answer={en:[['water','apple','tea'],['apple','water','tea'],['water','apple','tea','water','apple','tea']],zh:[['水','苹果','茶'],['píngguǒ','shuǐ','chá'],['水','苹果','茶','水','苹果','茶']]};
test('independent answer key: retrieve, spell and apply in unseen situations, in both languages',()=>{
 for(const lang of ['en','zh'])for(const [i,keys] of answer[lang].entries())for(const [j,good] of keys.entries()){
  const q=C.byId(`${lang}:lab:${i}:${j}`);assert.ok(q,'missing lab question');assert.equal(L.domain(q),['recall','spelling','transfer'][i]);assert.ok(Assessment.evaluate(q,{writing:good}).correct);assert.ok(!Assessment.evaluate(q,{writing:'x'}).correct);if(lang==='zh'&&i===1)assert.ok(!Assessment.evaluate(q,{writing:['pingguo','shui','cha'][j]}).correct);
  if(i===2)assert.ok(!q.passage.toLowerCase().includes(good));
 }
});
test('selecting a dialogue option is application, never speaking; speaking requires a listener, with no automated credit',()=>{
 assert.equal(L.domain(C.byId('en-convo')),'application');const s=fresh(),p=s.progress.en;
 const q=C.byId('en:lab:3:0');assert.ok(q);assert.equal(q.domain,'speaking');assert.deepEqual(q.options.map(o=>o.id),['observed','again']);
 const a=L.start(s,'station',[q.id],1,q.id);a.r.selectedOptionId='again';L.check(a,p,day,A.record);assert.equal(p.xp,0);assert.equal(a.phase,'retry');assert.equal(A.tasks(p,day)[0].cause,'voice');assert.ok(L.valid(s));
});
test('explicit hints are distinct from retries; a repeated spelling mistake has a specific intervention',()=>{
 const s=fresh(),p=s.progress.en,a=L.start(s,'station',['en-write'],1,'en-write');
 for(let i=0;i<2;i++){a.r.writing='watr';L.check(a,p,day,A.record);L.retry(a)}
 assert.equal(A.profile(p,day).writing.hints,0);assert.equal(A.summary(p,day).repeat.length,1);assert.equal(A.tasks(p,day)[0].cause,'spelling');
 assert.equal(L.cause(C.byId('zh-write-pinyin'),{writing:'shui2'}),'tone');assert.equal(L.cause(C.byId('zh-write-pinyin'),{writing:'cai3'}),'spelling');
});
test('rolling seven-day plan follows results, schedules exact skills, and alternates unseen situations',()=>{
 const s=fresh(),p=s.progress.en,plan=()=>L.week(s,'en',day);assert.equal(plan().length,7);assert.equal(plan()[1].day,'2028-02-29');assert.equal(plan()[0].id,'en:lab:0:0');
 const finish=(id,w)=>{const a=L.start(s,'station',[id],1,id);a.r.writing=w;L.check(a,p,day,A.record);L.next(s,a);assert.ok(L.valid(s))};
 finish(plan()[0].id,'water');assert.equal(plan()[0].id,'en:lab:2:0');finish(plan()[0].id,'water');assert.equal(plan()[0].id,'en:lab:2:3');assert.equal(plan()[1].count,2);
 const before=JSON.stringify(plan());Age.change(s,{age:'kid',look:'adult',variant:'foal'});assert.equal(JSON.stringify(plan()),before);assert.equal(L.week(s,'zh',day)[0].id,'zh:lab:0:0');
});
