const test=require('node:test'), assert=require('node:assert/strict');
const dir=process.env.V30?'../../experience-v3.0/':'../';
for(const file of ['content','age','assessment','curriculum','storage','analytics','learning'])require(dir+file+'.js');
const A=Analytics,L=Learning,C=Curriculum,day='2028-02-28';
const fresh=()=>{const s=L.create(A.fresh);s.profile.age='teen';return s};
function device(){let raw=null,writes=0;const io={getItem:()=>raw,setItem(k,v){raw=v;writes++}};const open=()=>StorageV3.open(()=>io,fresh,L.valid);return {open,io,get raw(){return raw},get writes(){return writes}}}
function one(){const s=fresh(),a=L.start(s,'station',['en-write'],1,'en-write');a.r.writing='water';L.check(a,s.progress.en,day,A.record);L.next(s,a);return s}
test('contradictory dates and forged evidence or history cannot certify learning',()=>{
 const bad=[];for(const mutate of [(s,r,x)=>x.observed='2001-12-09',(s,r,x)=>x.last='2028-02-29',(s,r,x)=>{x.stage=r.stage=1;x.retained=r.retained=true;x.due=r.due='2028-03-02'},(s,r,x)=>{x.checks=7;x.proofDays=5},(s,r,x)=>x.hints=1,(s,r,x)=>r.evidence='recall',(s,r,x)=>s.serial=1000,(s,r,x)=>s.finished.zh.u12=true,(s,r,x)=>s.current=null,(s,r,x)=>{s.view='home';s.current=null;s.attempts={}},(s,r,x)=>s.progress.en.practice=2,(s,r,x)=>{s.exam.zh[0]=15},(s,r,x)=>s.placement.en={score:4,total:4,stage:4},(s,r,x)=>s.attempts[s.current].history[0].mode='audio',(s,r,x)=>x.independent=false,(s,r,x)=>x.skill='recognition']){
  const d=device(),b=d.open(),s=one(),r=s.progress.en.records['en-write'];mutate(s,r,r.skills[0]);if(b.restore(JSON.stringify({format:'rahal.local/3.1',state:s}))||d.writes)bad.push(String(mutate));
 }console.log('false accepts',bad);assert.deepEqual(bad,[])
});
test('distinct learners with the same language and item have independent backups and daily goals',()=>{
 const values=new Map(),io={getItem:k=>values.get(k)??null,setItem:(k,t)=>values.set(k,t)};
 const open=id=>StorageV3.open(()=>io,fresh,L.valid,id);const a=open(1),b=open(2);Object.assign(a.state,one());assert.ok(a.save());b.state.profile.goal=15;assert.ok(b.save());assert.equal(open(1).state.progress.en.xp,20);assert.equal(open(2).state.progress.en.xp,0);assert.equal(open(1).state.profile.goal,0);
});
test('no reading label for a story without a source passage; no mastery for an unseen daily action',()=>{assert.ok(C.byId('en:story:0:0').passage);assert.equal(A.profile(fresh().progress.en,day).transfer.secure,0)});
