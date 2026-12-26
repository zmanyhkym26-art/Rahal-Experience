const test=require('node:test'), assert=require('node:assert/strict');
const dir=process.env.V30?'../../experience-v3.0/':'../';
for(const file of ['content','age','assessment','curriculum','storage','analytics','learning'])require(dir+file+'.js');
const A=Analytics,L=Learning,C=Curriculum,day='2028-02-28';
const fresh=()=>{const s=L.create(A.fresh);s.profile.age='teen';return s};
function device(){let raw=null,writes=0;const io={getItem:()=>raw,setItem(k,v){raw=v;writes++}};const open=()=>StorageV3.open(()=>io,fresh,L.valid);return {open,io,get raw(){return raw},get writes(){return writes}}}

function commit(p,skill,when,correct=true,extra={}){
 const event=''+(Object.keys(p.events).length+1)+'-case:0:0:0';return A.record(p,{id:'en:w:0:0',event,day:when,kind:'review',skill,correct,support:false,evidence:'apply',...extra})
}
test('failed level-3 word remains a writing task after successful recognition; level cannot drop and XP cannot double',()=>{
 const s=fresh(),p=s.progress.en,id='en:w:0:0';const a=L.start(s,'lesson',[id],3,'probe');a.r.writing='Helo';L.check(a,p,day,A.record);
 const b=L.start(s,'review',[id],1,'easy');b.r.selectedOptionId='w0';L.check(b,p,day,A.record);L.next(s,b);
 assert.deepEqual(A.summary(p,day).queue,[id]);assert.deepEqual(A.summary(p,day).weak,['writing']);
 const task=A.tasks(p,day)[0];assert.equal(task.level,3);assert.equal(task.skill,'writing');assert.equal(task.cause,'spelling');
 const c=L.start(s,'review',[id],task.level,'hard');c.r.writing='Hello';L.check(c,p,day,A.record);L.next(s,c);assert.equal(p.xp,20);assert.equal(p.stars,3);assert.equal(A.tasks(p,day).length,0);assert.ok(L.valid(s));
});
test('same ID: due date, lapse, proof and retention stay with their own evidence across a leap day and two months',()=>{
 const p=A.fresh(),rows=()=>p.records['en:w:0:0'].skills;
 commit(p,'writing',day);commit(p,'recognition',day);commit(p,'recognition','2028-02-29');assert.equal(rows()[0].due,'2028-02-29');assert.equal(rows()[1].due,'2028-03-03');assert.equal(rows()[0].retained,false);
 commit(p,'writing','2028-02-29',false);assert.equal(rows()[0].due,'2028-03-01');assert.equal(rows()[1].retained,true);
 for(const [today,next] of [['2028-03-01','2028-03-04'],['2028-03-04','2028-03-11'],['2028-03-11','2028-03-25'],['2028-03-25','2028-04-24'],['2028-04-24','2028-05-24']]){commit(p,'writing',today);assert.equal(rows()[0].due,next);assert.equal(rows()[1].due,'2028-03-03')}
 assert.equal(p.xp,20);assert.equal(A.tasks(p,'2028-04-24')[0].skill,'recognition');assert.equal(A.tasks(p,'2028-03-20').length,0);
});
test('two independent days needed; hints, retry and same-day repetition are not separate evidence',()=>{
 const p=A.fresh();commit(p,'writing',day);commit(p,'writing',day);assert.equal(A.profile(p,day).writing.secure,0);
 commit(p,'writing','2028-02-29',true,{support:true});assert.equal(A.profile(p,'2028-02-29').writing.secure,0);
 commit(p,'writing','2028-03-01');assert.equal(A.profile(p,'2028-03-01').writing.secure,1);assert.equal(A.profile(p,'2028-03-01').retention.secure,1);
 commit(p,'writing','2028-03-02',false);assert.equal(A.profile(p,'2028-03-02').writing.secure,0);
});
