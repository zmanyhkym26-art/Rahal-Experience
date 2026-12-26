const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
function load(n){if(fs.existsSync(n))require('../'+n)}
load('storage.js');
const open=(io,validate=x=>x.schema===3)=>globalThis.StorageV3?.open(()=>io,()=>({schema:3,attempts:{}}),validate);
test('failure to read never overwrites the last good session',()=>{
 let raw='preserved';const box=open({getItem(){throw Error('denied')},setItem(k,v){raw=v}});
 assert.ok(box?.blocked,'persistent write lock is required');box.save();assert.equal(raw,'preserved');
});
for(const value of ['', '{','null','[]','{"schema":4}'])test('malformed or future state stays untouched: '+value,()=>{
 let raw=value;const x=open({getItem:()=>raw,setItem(k,v){raw=v}});assert.equal(x.save(),false);assert.equal(raw,value);
});
test('out of date tab cannot replace newer data',()=>{
 let raw=null;const io={getItem:()=>raw,setItem(k,v){raw=v}},a=open(io),b=open(io);
 a.state.attempts.en=9;assert.equal(a.save(),true);assert.equal(b.save(),false);assert.equal(open(io).state.attempts.en,9);
});
test('quota errors lock writes, still permit in-memory practice',()=>{let n=0;let x=open({getItem(){return null},setItem(){n++;throw Error('quota')}}); x.save();x.state.attempts.zh=3;x.save();assert.equal(n,1);assert.equal(x.state.attempts.zh,3)});
test('a portable checkpoint restores the exact question, transcript state, seed and draft into an empty destination only',()=>{
 let raw=null;const io={getItem:()=>raw,setItem(k,v){raw=v}},a=open(io),b=open(io);
 a.state.attempts.en={draft:'wat',index:3,support:true,seed:52};assert.ok(a.pack,'missing offline transfer contract');const json=a.pack();assert.ok(b.restore(json));assert.deepEqual(open(io).state,a.state);assert.equal(b.restore(json),false);
});
