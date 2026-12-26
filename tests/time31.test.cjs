const test=require('node:test'), assert=require('node:assert/strict');
const dir=process.env.V30?'../../experience-v3.0/':'../';
for(const file of ['content','age','assessment','curriculum','storage','analytics','learning'])require(dir+file+'.js');
const A=Analytics,L=Learning,C=Curriculum,day='2028-02-28';
const fresh=()=>{const s=L.create(A.fresh);s.profile.age='teen';return s};
function device(){let raw=null,writes=0;const io={getItem:()=>raw,setItem(k,v){raw=v;writes++}};const open=()=>StorageV3.open(()=>io,fresh,L.valid);return {open,io,get raw(){return raw},get writes(){return writes}}}
test('longitudinal mixed modes: 90 days, move devices every 10th day, roundtrip each step',()=>{
 let d=device(),b=d.open(),i=0;
 for(i=0;i<90;i++){
  const when=A.shift('2027-12-31',i);
  for(const lang of ['en','zh']){
   const s=b.state;s.lang=lang;s.view='home';const p=s.progress[lang],id=lang+':w:0:0',n=i%2?1:3;
   const a=L.start(s,'station',[id],n,'word'+n);if(i%5===0)L.support(a,'hint');
   if(n===3)a.r.writing=lang==='zh'?'你好':'Hello';else a.r.selectedOptionId='w0';
   assert.ok(L.check(a,p,when,A.record));assert.ok(!L.check(a,p,when,A.record));L.next(s,a);assert.ok(b.save(),lang+' day '+i);
   assert.equal(p.xp,i?20:0);assert.equal(p.streak,i+1);assert.equal(p.stars,i?3:0);
   if(i%10===9){const pack=b.pack();d=device();b=d.open();assert.ok(b.restore(pack));assert.equal(b.pack(),pack)}else b=d.open();
   assert.equal(b.state.progress[lang].lastDay,when);assert.ok(!b.blocked);
  }
 }
 for(const p of Object.values(b.state.progress)){assert.equal(p.records[Object.keys(p.records)[0]].skills.length,2);assert.equal(Object.keys(p.events).length,90);assert.equal(p.practice,178)}
});
test('hint-dependent day, false positive avoidance, supported retries cannot artificially raise the level',()=>{
 const s=fresh(),p=s.progress.en;
 for(let i=0;i<4;i++){const a=L.start(s,'station',['en:w:0:'+i],1,'test'+i);if(i%2===0)L.support(a,'hint');a.r.selectedOptionId='w'+i;L.check(a,p,day,A.record);L.next(s,a)}
 assert.equal(A.summary(p,day).hintHeavy,true);assert.equal(A.summary(p,day).difficulty,1);assert.equal(A.profile(p,day).recognition.secure,0);
});
test('failing saves and simultaneous stale editors do not reset a newer profile',()=>{
 const d=device(),a=d.open(),b=d.open();const old=a.pack();a.state.profile.age='junior';assert.ok(a.save());const raw=d.raw;assert.ok(!b.restore(old));assert.ok(!b.save());assert.equal(d.raw,raw);assert.equal(d.open().state.profile.age,'junior')
});
