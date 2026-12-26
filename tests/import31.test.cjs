const test=require('node:test'), assert=require('node:assert/strict');
const dir=process.env.V30?'../../experience-v3.0/':'../';
for(const file of ['content','age','assessment','curriculum','storage','analytics','learning'])require(dir+file+'.js');
const A=Analytics,L=Learning,C=Curriculum,day='2028-02-28';
const fresh=()=>{const s=L.create(A.fresh);s.profile.age='teen';return s};
function device(){let raw=null,writes=0;const io={getItem:()=>raw,setItem(k,v){raw=v;writes++}};const open=()=>StorageV3.open(()=>io,fresh,L.valid);return {open,io,get raw(){return raw},get writes(){return writes}}}
test('missing progress.en.recent is rejected before committing any bytes',()=>{
 const d=device(),b=d.open(),e=JSON.parse(b.pack());delete e.state.progress.en.recent;
 const accepted=b.restore(JSON.stringify(e));let usable=true;try{A.summary(b.state.progress.en,day)}catch{usable=false}
 console.log({accepted,stored:d.writes,usable});assert.deepEqual([accepted,d.writes,usable],[false,0,true]);
});function fixture(){const s=fresh(),a=L.start(s,'station',['en-write'],1,'en-write');a.r.writing='water';L.check(a,s.progress.en,day,A.record);L.next(s,a);const c=L.start(s,'station',['en-listen'],1,'en-listen');c.r.selectedOptionId='b';return s}
function wire(s){return JSON.stringify({format:s.schema===3?'rahal.local/3':'rahal.local/3.1',state:s})}
test('valid running import survives re-open and can be answered, summarized and saved',()=>{
 const d=device(),b=d.open(),s=fixture();assert.ok(b.restore(wire(s)));const next=d.open(),a=next.state.attempts[s.current];assert.equal(a.r.selectedOptionId,'b');L.support(a,'text');assert.ok(L.check(a,next.state.progress.en,day,A.record));assert.ok(next.save());assert.equal(A.summary(d.open().state.progress.en,day).xp,20);
});
test('critical fields, types, relationships, IDs, schedule, session, and rewards are guarded atomically',()=>{
 const samples=[];const orig=fixture();for(const p of [[],['progress'],['profile'],['progress','en'],['progress','zh'],['attempts',orig.current],['attempts',orig.current,'r'],['progress','en','records','en-write']]){
  const at=s=>p.reduce((obj,k)=>obj[k],s);for(const k of Object.keys(at(orig)))samples.push([p.concat(k).join('.'),s=>delete at(s)[k]])}
 const broken=[s=>s.progress.zh.recent=['en-write'],s=>s.progress.en.recent=['en-write','en-write'],s=>s.progress.en.recent=['en-match'],s=>s.progress.en.events={},s=>s.progress.en.events['@bad']=0,s=>s.progress.en.stars=6,s=>s.progress.en.xp=21,s=>s.progress.en.today=7,s=>s.progress.en.lastDay='2027-02-29',s=>s.progress.en.activeDay='2030-02-10',s=>s.progress.en.practice=-1,s=>s.progress.en.records['en-write'].due='2028-02-31',s=>s.progress.en.records['en-write'].stage=4,s=>s.progress.en.records['en-write'].skills[0].errors='9',s=>s.progress.en.records['en-write'].skills[0].independent=false,s=>s.attempts[s.current].turn=1,s=>s.attempts[s.current].lang='zh',s=>s.attempts[s.current].r.selectedOptionId='bad',s=>s.attempts[s.current].transcript=true,s=>s.attempts[s.current].ids=['en:w:00:01'],s=>s.attempts[s.current].phase='result',s=>s.attempts[s.current].phase='checked',s=>s.attempts[s.current].stage=99,s=>s.attempts[s.current].miss=-1,s=>s.attempts[s.current].key='bad',s=>s.attempts[s.current].seed=null,s=>s.attempts[s.current].i=1,s=>s.attempts[s.current].support='yes',s=>s.attempts[s.current].r.matching=[],s=>s.attempts['en:solo:station:en-write'].history[0].xp=45,s=>s.attempts['en:solo:station:en-write'].history[0].independent=false,s=>s.favorite.zh=['300:9'],s=>s.finished.en.u59='yes',s=>s.exam.zh={7:14},s=>s.placement.en={score:4,total:4,stage:1},s=>s.view='results',s=>s.extra={},s=>s.serial=0,s=>s.profile.goal=9,s=>s.lang='fr'];
 for(const f of broken)samples.push([String(f),f]);const failures=[];
 for(const [label,change] of samples){const s=structuredClone(orig);change(s);const d=device(),b=d.open(),before=b.pack();if(b.restore(wire(s))||d.writes||b.pack()!==before)failures.push(label)}
 console.log('mutations',samples.length,'false accepts',failures.length,failures.slice(0,10));assert.deepEqual(failures,[]);
});
test('existing progress cannot be replaced; invalid local bytes and failed write leave stored data intact',()=>{
 const d=device(),s=fixture(),b=d.open();assert.ok(b.restore(wire(s)));const old=d.raw;assert.equal(b.restore(wire(fresh())),false);assert.equal(d.raw,old);
 b.state.progress.en.stars=17;assert.equal(b.save(),false);assert.equal(d.raw,old);s.progress.zh.recent=null;d.io.setItem('x',wire(s));const corrupt=d.raw;const broken=d.open();assert.ok(broken.blocked);assert.equal(broken.save(),false);assert.equal(d.raw,corrupt);
});
test('only a bounded unambiguous payload can enter a new profile; no stale write, no quota leakage',()=>{
 const text=wire(fixture());for(const x of [text.slice(0,-3),'[]','false','null','{',text.replace('{','{"x":12,'),text.replace('{','{"format":1,'),text.replace('{','{"__proto__":{},'),text.replace('"recent":','"\\u0072ecent":[],"recent":'),' '.repeat(4000001)+text]){const d=device(),b=d.open();assert.equal(b.restore(x),false);assert.equal(d.raw,null)}
 const d=device(),b=d.open();d.io.setItem('x','newer');assert.ok(!b.restore(text));assert.equal(d.raw,'newer');const z=device(),c=z.open(),before=c.pack();z.io.setItem=()=>{throw Error('quota')};assert.ok(!c.restore(text));assert.equal(c.pack(),before)
});test('V3.0 migration: preserve counters and draft but do not let a later easy win hide writing',()=>{
 const d=device(),b=d.open(),text=require('node:fs').readFileSync(__dirname+'/legacy30.json','utf8');assert.ok(b.restore(text));const s=d.open().state;assert.equal(s.schema,31);assert.equal(s.attempts[s.current].r.writing,'氵');assert.equal(s.progress.en.xp,20);assert.ok(A.tasks(s.progress.en,day).some(t=>t.skill==='writing'&&t.level===3));assert.ok(L.valid(s));assert.ok(!b.restore(text));
});test('rich genuine V3.0 export migrates in one pass: both languages, lesson history, drafts, schedule and counters',()=>{
 const d=device(),b=d.open(),text=require('node:fs').readFileSync(__dirname+'/legacy30-rich.json','utf8');
 const before=JSON.parse(text).state;assert.ok(b.restore(text));const s=d.open().state;assert.ok(L.valid(s));
 assert.equal(s.schema,31);assert.equal(s.progress.en.xp,before.progress.en.xp);assert.equal(s.progress.zh.xp,before.progress.zh.xp);
 assert.equal(s.progress.en.practice,before.progress.en.practice);assert.equal(s.progress.en.stars,before.progress.en.stars);
 assert.ok(A.tasks(s.progress.en,day).some(t=>t.skill==='writing'&&t.level===3&&t.id==='en:w:5:0'),'writing weakness survives an easy win');
 const writing=s.progress.en.records['en:w:5:0'].skills.find(x=>x.skill==='writing');assert.equal(writing.proofDays,0);assert.equal(writing.pending,true);
 const rec=s.progress.en.records['en:w:5:0'].skills.find(x=>x.skill==='recognition');assert.equal(rec.independent,true);assert.equal(rec.proofDays,1);
 const pinyin=s.progress.zh.records['zh-write-pinyin'].skills.find(x=>x.skill==='spelling');assert.equal(pinyin.retained,false);assert.equal(pinyin.proofDays,1);assert.equal(pinyin.due,'2028-03-02');
 assert.equal(Object.keys(s.progress.en.events).length,Object.keys(before.progress.en.events).length);
 assert.ok(s.attempts['zh:solo:station:zh-write-pinyin'].r.writing==='shui3'||s.attempts['zh:solo:station:zh-write-pinyin'].r.writing==='');
 const a=s.attempts['en:solo:lesson:u0'];assert.equal(a.history.length,3);assert.equal(a.phase,'result');
 assert.ok(!b.restore(text),'one-shot import');
});