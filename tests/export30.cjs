const test=require('node:test'), assert=require('node:assert/strict');
const dir='../../experience-v3.0/';
for(const file of ['content','age','assessment','curriculum','storage','analytics','learning'])require(dir+file+'.js');
const A=Analytics,L=Learning,C=Curriculum,day='2028-02-28';
const fresh=()=>{const s=L.create(A.fresh);s.profile.age='teen';return s};
function device(){let raw=null,writes=0;const io={getItem:()=>raw,setItem(k,v){raw=v;writes++}};const open=()=>StorageV3.open(()=>io,fresh,L.valid);return {open,io,get raw(){return raw},get writes(){return writes}}}
const s=fresh(),p=s.progress.en,id='en:w:0:0';const a=L.start(s,'lesson',[id],3,'probe');a.r.writing='Helo';L.check(a,p,day,A.record);const c=L.start(s,'review',[id],1,'easy');c.r.selectedOptionId='w0';L.check(c,p,day,A.record);L.next(s,c);s.lang='zh';const draft=L.start(s,'station',['zh-write-char'],1,'zh-write-char');draft.r.writing='氵';if(!L.valid(s))throw Error('bad baseline');console.log(StorageV3.open(()=>({getItem:()=>null}),()=>s,L.valid).pack())
