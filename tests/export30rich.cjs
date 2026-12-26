// Build a realistic multi-activity V3.0 profile with the genuine V3.0 engine, then export it.
const fs=require('node:fs'),path=require('node:path');
const dir='../../experience-v3.0/';
for(const file of ['content','age','assessment','curriculum','storage','analytics','learning'])require(dir+file+'.js');
const A=Analytics,L=Learning,C=Curriculum,day='2028-02-28';
const s=L.create(A.fresh);s.profile.age='teen';
const p=s.progress.en;
// lesson u0 with 3 words: two independent, one assisted
const a=L.start(s,'lesson',['en:w:0:0','en:w:0:1','en:w:0:2'],1,'u0');a.r.selectedOptionId='w0';L.check(a,p,day,A.record);L.next(s,a);
L.support(a,'hint');a.r.selectedOptionId='w1';L.check(a,p,day,A.record);L.next(s,a);a.r.selectedOptionId='w2';L.check(a,p,day,A.record);L.next(s,a);
// failed level-3 writing, then an easy recognition win (the V3.0 review bug shape)
const w=L.start(s,'lesson',['en:w:5:0'],3,'probe');w.r.writing='Watr';L.check(w,p,day,A.record);
const c=L.start(s,'review',['en:w:5:0'],1,'easy');c.r.selectedOptionId='w0';L.check(c,p,day,A.record);L.next(s,c);
// zh: pinyin station with a supported attempt
s.lang='zh';const z=s.progress.zh;const d=L.start(s,'station',['zh-write-pinyin'],1,'zh-write-pinyin');L.support(d,'text');d.r.writing='shui3';L.check(d,z,day,A.record);
// zh: a second-day due review to carry retention into migration
const r=L.start(s,'review',['zh-write-pinyin'],1,'due');r.r.writing='shuǐ';L.check(r,z,'2028-03-01',A.record);L.next(s,r);
if(!L.valid(s))throw Error('baseline invalid');
console.log(JSON.stringify({xp:s.progress.en.xp,zh:s.progress.zh.xp}));
fs.writeFileSync(path.join(__dirname,'legacy30-rich.json'),StorageV3.open(()=>({getItem:()=>null}),()=>s,L.valid).pack());