const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
function load(n){if(fs.existsSync(n))require('../'+n)}
load('storage.js');
const open=(io,validate=x=>x.schema===3)=>globalThis.StorageV3?.open(()=>io,()=>({schema:3,attempts:{}}),validate);
load('age.js');const A=globalThis.Age;
test('actual age is independent of appearance, language level, achievements and attempts',()=>{
 const s={profile:{age:'kid',look:'auto'},placement:{en:4,zh:0},attempts:{en:{draft:'wat',step:2}},xp:20};
 const original=structuredClone(s);assert.ok(A?.resolve,'age policy missing');
 for(const age of ['kid','junior','teen','adult'])for(const look of ['auto','kid','junior','teen','adult']){
   A.change(s,{age,look,xp:0,placement:{}});const a=A.resolve(s.profile);assert.equal(a.minor,age!=='adult');assert.equal(a.look,look==='auto'?age:look);
   assert.deepEqual(s.placement,original.placement);assert.equal(s.xp,20);assert.deepEqual(s.attempts,original.attempts);
   assert.equal(a.remote,false);assert.equal(a.microphone,false)
 }
});
test('unknown age fails closed; four default session lengths, no birth date',()=>{
 assert.equal(A.resolve({look:'adult'}).minor,true);
 assert.equal(new Set(A.bands.map(age=>A.resolve({age}).minutes)).size,4);assert.ok(!('birthday' in A.defaults()))
});
