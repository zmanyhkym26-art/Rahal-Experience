/* Single checkpoint boundary for cold starts, backup import, and every local save. */
(()=>{
 const languages=['en','zh'];
 const map=x=>!!x&&typeof x==='object'&&!Array.isArray(x)&&Object.prototype.toString.call(x)==='[object Object]';
 const keys=(o,list)=>map(o)&&Object.keys(o).length===list.length&&list.every(k=>Object.hasOwn(o,k));
 const shape=(o,s)=>keys(o,s.split(' '));
 const num=(x,max=10000000)=>Number.isSafeInteger(x)&&x>=0&&x<=max;
 const flags=(o,s)=>s.split(' ').every(k=>typeof o[k]==='boolean');
 const uniq=(a,max)=>Array.isArray(a)&&a.length<=max&&new Set(a).size===a.length;
 const date=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&new Date(d+'T00:00:00Z').toISOString().slice(0,10)===d;
 const at=(id,l,n=1)=>{const q=Curriculum.byId(id,n);return q?.lang===l&&q.id===id&&(!id.includes(':')||/^(en|zh):(w|story|tone|lab):(0|[1-9]\d?):(0|[1-9]\d?)$/.test(id)&&(!id.includes(':tone:')||id.endsWith(':0')))?q:null};
 function legacySkill(x){return shape(x,'skill independent errors hints')&&typeof x.independent==='boolean'&&num(x.errors)&&num(x.hints)}
 function checkedSkill(x,p,id){
   if(!shape(x,'skill level independent errors hints pending misses due stage retained observed proofDays reason last aided checks anchor')||!flags(x,'independent pending retained aided'))return false;
   if(![1,2,3].includes(x.level)||Learning.domain(Curriculum.byId(id,x.level))!==x.skill)return false;
   if(!['checks','errors','misses','hints','proofDays'].every(k=>num(x[k]))||!x.checks||x.errors<x.misses||x.errors+x.proofDays>x.checks||x.hints>x.checks)return false;
   if(!date(x.last)||x.last>p.lastDay||!num(x.stage,4)||x.retained!==(x.stage>0))return false;
   if(x.pending?!Analytics.causes.includes(x.reason):x.reason!==''||x.misses||x.aided||!x.independent)return false;
   if(x.aided&&!x.hints)return false;
   if(x.checks<x.proofDays+x.hints||x.proofDays>Object.keys(p.events).length)return false;
   if(x.stage>0&&(x.proofDays<2||x.anchor>x.observed))return false;
   if(x.independent&&!x.pending&&x.observed!==x.last)return false;
   if(!x.independent)return !x.proofDays&&x.observed===''&&x.due===null&&!x.stage&&x.anchor==='';
   return x.proofDays>0&&date(x.observed)&&x.observed<=x.last&&date(x.anchor)&&x.anchor<=x.last&&date(x.due)&&x.due===Analytics.shift(x.anchor,[1,3,7,14,30][x.stage]);
 }
 function record(id,r,p,lang,legacy){
   const q=at(id,lang);if(!q||!map(r))return false;
   if(!flags(r,'independent retained')||!num(r.stage,4)||legacy&&r.retained!==(r.stage>0))return false;
   if(r.independent?(!date(r.due)||!r.completed||!['apply','recall','understand'].includes(r.evidence)):(r.due!==null||r.stage!==0||'evidence' in r))return false;
   if(['successDay','practiceDay'].some(k=>k in r&&(!date(r[k])||r[k]>p.activeDay))||r.practiceDay>r.successDay)return false;
   const allowed='independent retained due stage practiceDay successDay completed lastSupport pending latestSkill skills misses evidence'.split(' ');
   if(Object.keys(r).some(k=>!allowed.includes(k))||('completed' in r&&(r.completed!==true||!r.successDay)))return false;
   if(!('skills'in r))return !r.independent&&!r.completed&&!('pending'in r)&&!('latestSkill'in r)&&!('lastSupport'in r)&&!('misses'in r);
   if(!Array.isArray(r.skills)||!r.skills.length||!flags(r,'pending lastSupport')||!uniq(r.skills.map(x=>x.skill),12))return false;
   if(!r.skills.some(x=>x.skill===r.latestSkill)||r.independent!==r.skills.some(x=>x.independent))return false;
   if(legacy){
     const permitted=[q.skill,at(id,lang,3).skill];
     if(!r.skills.every(x=>legacySkill(x)&&permitted.includes(x.skill)))return false;
     if(!r.pending&&!r.independent||'misses'in r&&!num(r.misses))return false;
     if(!r.pending&&(r.misses!==0||r.lastSupport))return false;
     return !r.independent||r.due<=Analytics.shift(p.lastDay,[1,3,7,14,30][r.stage]);
   }
   if(!r.skills.every(x=>checkedSkill(x,p,id)))return false;
   if(r.independent&&!r.skills.some(x=>{
     if(!x.independent)return false;
     const type=at(id,lang,x.level).type;
     return r.evidence===(['writing','order','dialogue'].includes(type)?'apply':type==='comprehension'?'understand':'recall');
   }))return false;
   const first=r.skills.filter(x=>x.due).sort((a,b)=>a.due.localeCompare(b.due))[0];
   return r.pending===r.skills.some(x=>x.pending)&&r.lastSupport===r.skills.find(x=>x.skill===r.latestSkill).aided&&
     r.misses===Math.max(...r.skills.map(x=>x.misses))&&r.due===(first?.due??null)&&r.stage===(first?.stage??0)&&r.retained===r.skills.some(x=>x.retained&&!x.pending);
 }
 function language(p,l,s){
   if(!keys(p,Object.keys(Analytics.fresh()))||!map(p.records)||!map(p.events)||!uniq(p.recent,8))return false;
   const ids=Object.keys(p.records),events=Object.keys(p.events);
   if(ids.length>1200||events.length>70000||events.length<ids.length)return false;
   if(!events.every(k=>/^@[1-9]\d*-[a-z0-9]+:\d+:\d+:\d+$/.test(k)&&p.events[k]===true&&+k.slice(1,k.indexOf('-'))<=s.serial))return false;
   if((ids.length?!date(p.lastDay):p.lastDay!=='')||(p.activeDay!==''&&(!date(p.activeDay)||p.activeDay>p.lastDay)))return false;
   if(!['xp','stars','practice','today','streak'].every(k=>num(p[k])))return false;
   if(!ids.every(id=>record(id,p.records[id],p,l,s.schema===3)))return false;
   const all=Object.values(p.records),wins=all.filter(r=>r.independent).length;
   if(p.xp!==20*wins||p.stars!==3*wins||p.practice%2||p.practice>2*(events.length-wins)||p.practice<2*all.filter(r=>r.practiceDay).length)return false;
   if(p.today!==all.filter(r=>r.successDay&&r.successDay===p.activeDay).length||!!p.activeDay!==!!p.today||!!p.streak!==!!p.today||p.streak>events.length)return false;
   if(p.recent.length!==Math.min(8,all.filter(r=>r.skills).length)||!p.recent.every(id=>typeof id==='string'&&Object.hasOwn(p.records,id)&&p.records[id].skills))return false;
   const report=Analytics.summary(p,p.lastDay||'2000-01-01');
   return report.mastered===wins&&report.queue.every(id=>Object.hasOwn(p.records,id));
 }
 function draft(a,q){
   const r=a.r,opts=q.options||[],pairs=q.pairs||[],turns=q.turns||[];
   if(!shape(r,'selectedOptionId writing matching orderedTokens dialogueSelections')||!map(r.matching)||!map(r.dialogueSelections)||!uniq(r.orderedTokens,32))return false;
   if(typeof r.writing!=='string'||r.writing.length>180||(r.writing&&q.type!=='writing'))return false;
   if(r.selectedOptionId!==null&&(!['choice','listening','comprehension'].includes(q.type)||!opts.some(o=>o.id===r.selectedOptionId)))return false;
   if(!Object.entries(r.matching).every(([key,v])=>pairs.some(w=>w.left===key)&&(v===''||pairs.some(w=>w.right===v))))return false;
   if(!r.orderedTokens.every(k=>q.tokens?.includes(k))||!num(a.turn,Math.max(0,turns.length-1)))return false;
   if(!Object.entries(r.dialogueSelections).every(([i,v])=>String(+i)===i&&+i<=a.turn&&turns[i]?.options.some(x=>x.id===v)))return false;
   if(!turns.slice(0,a.turn).every((t,i)=>r.dialogueSelections[i]===t.correctOptionId))return false;
   if(!flags(a,'support shown transcript opened heard')||a.shown&&!a.support||a.opened&&!a.transcript||a.transcript&&!a.support||(a.heard||a.transcript)&&q.type!=='listening')return false;
   if(a.phase==='ask')return true;
   if(!Learning.ready({...a,phase:'ask'}))return false;
   if(a.phase==='retry')return a.miss>0&&!['exam','placement'].includes(a.kind)&&!(q.turns?r.dialogueSelections[a.turn]===q.turns[a.turn].correctOptionId:Assessment.evaluate(q,r).correct);
   const h=a.history.at(-1);return h.correct===Assessment.evaluate(q,r).correct&&h.miss===a.miss&&h.assisted===!!(a.support||(h.correct&&a.miss))&&(!turns.length||a.turn===turns.length-1||!h.correct);
 }
 function attempt(s,k,a,kinds){
   if(!shape(a,'key kind lang track slug ids stage level seed i history r turn miss phase support shown transcript opened heard'))return false;
   if(!languages.includes(a.lang)||!['solo','school'].includes(a.track)||!kinds.includes(a.kind)||!num(a.stage,4)||![1,2,3].includes(a.level))return false;
   if(typeof a.slug!=='string'||!/^[a-z0-9:_-]{1,70}$/.test(a.slug)||a.key!==k||k!==[a.lang,a.track,a.kind,a.slug].join(':'))return false;
   if(typeof a.seed!=='string'||!/^([1-9]\d*)-[a-z0-9]{1,32}$/.test(a.seed)||+a.seed.split('-')[0]>s.serial)return false;
   if(!uniq(a.ids,40)||!a.ids.length||!num(a.i,a.ids.length-1)||!num(a.miss)||!a.ids.every(id=>!!at(id,a.lang,a.level)))return false;
   if(!['ask','retry','checked','result'].includes(a.phase)||a.phase==='result'&&a.i!==a.ids.length-1)return false;
   if(a.kind==='exam'&&(a.ids.length!==15||a.ids.some(id=>Math.floor(at(id,a.lang).unit/12)!==a.stage)))return false;
   if(a.kind==='placement'&&a.ids.join()!==Course.PLACEMENT[a.lang].ids.join())return false;
   if(a.kind==='station'&&a.ids.length!==1)return false;
   if(!Array.isArray(a.history)||a.history.length!==a.i+Number(['checked','result'].includes(a.phase)))return false;
   for(const [i,h] of a.history.entries()){
     const q=at(a.ids[i],a.lang,a.level),score=['exam','placement'].includes(a.kind);
     if(!shape(h,'id correct independent miss assisted mode skill xp practice')||h.id!==q.id||h.skill!==q.skill||!flags(h,'correct independent assisted')||!num(h.miss))return false;
     if(h.independent!==(h.correct&&!h.assisted)||(!h.correct&&!score)||h.correct&&h.miss&&!h.assisted)return false;
     if(q.type==='listening'?!['audio','transcript'].includes(h.mode)||h.mode==='transcript'&&!h.assisted:h.mode!==q.type)return false;
     if(![0,20].includes(h.xp)||![0,2].includes(h.practice)||h.xp&&(!h.independent||h.practice||a.kind==='game')||score&&(h.practice||h.xp))return false;
     const p=s.progress[a.lang];if(!score&&(!p.records[h.id]||h.xp&&!p.records[h.id].independent||h.practice>p.practice||!Object.keys(p.events).some(e=>e.startsWith('@'+a.seed+':'+i+':'+h.miss+':'))))return false;
   }
   if(a.phase==='result'){
     const o=Learning.outcome(a);
     if(o.complete&&!s.finished[a.lang][a.slug]||a.kind==='exam'&&!(s.exam[a.lang][a.stage]>=o.independent)||a.kind==='placement'&&!s.placement[a.lang])return false;
   }
   return draft(a,Learning.question(a));
 }
 function valid(s,views,kinds){try{
   if(!shape(s,'schema ui lang view profile track stage progress placement finished attempts current serial unit card read letter strokes exam favorite')||![3,31].includes(s.schema))return false;
   if(!['ar','en','zh'].includes(s.ui)||!languages.includes(s.lang)||!views.includes(s.view)||!['solo','school'].includes(s.track))return false;
   if(!keys(s.profile,Object.keys(Age.defaults()))||!Age.valid(s.profile)||!num(s.serial)||!num(s.unit,Course.units.length-1)||!num(s.card,Course.units[s.unit].words.length-1)||!num(s.read,Course.stories.length-1)||!num(s.letter,25))return false;
   if(!uniq(s.strokes,4)||!s.strokes.every((v,i)=>v===Course.STROKES['水'][i].id)||!map(s.attempts))return false;
   if(!['progress','stage','placement','exam','finished','favorite'].every(k=>keys(s[k],languages)))return false;
   for(const l of languages){
     const z=s.placement[l];
     if(z!==null&&(!shape(z,'score total stage')||z.total!==Course.PLACEMENT[l].ids.length||!num(z.score,z.total)||z.stage!==Math.min(4,Math.floor(z.score*5/z.total))))return false;
     if(!num(s.stage[l],4)||!map(s.exam[l])||!Object.entries(s.exam[l]).every(([k,v])=>/^[0-4]$/.test(k)&&num(v,15)))return false;
     if(!map(s.finished[l])||!Object.entries(s.finished[l]).every(([k,v])=>/^(mix|u([0-9]|[1-5][0-9]))$/.test(k)&&v===true))return false;
     if(!uniq(s.favorite[l],1000)||!s.favorite[l].every(k=>typeof k==='string'&&at(l+':w:'+k,l)))return false;
     if(!language(s.progress[l],l,s))return false;
   }
   const list=Object.values(s.attempts);if(list.length>700||!uniq(list.map(a=>a.seed.split('-')[0]),s.serial))return false;
   if(!!s.serial!==!!list.length||!!s.serial!==!!s.current||s.serial&&Math.max(...list.map(a=>+a.seed.split('-')[0]))!==s.serial)return false;
   for(const l of languages){
     const group=list.filter(a=>a.lang===l);
     if(Object.keys(s.finished[l]).some(k=>!group.some(a=>a.kind==='lesson'&&a.slug===k)))return false;
     if(Object.keys(s.exam[l]).some(k=>!group.some(a=>a.kind==='exam'&&a.stage===+k)))return false;
     if(s.placement[l]!==null&&!group.some(a=>a.kind==='placement'))return false;
     if(Object.keys(s.progress[l].records).length&&!group.some(a=>!['exam','placement'].includes(a.kind)))return false;
   }
   if(s.current!==null&&(typeof s.current!=='string'||!Object.hasOwn(s.attempts,s.current)))return false;
   const current=s.attempts[s.current];
   if(['learn','results'].includes(s.view)&&(current?.lang!==s.lang||(s.view==='results')!==(current.phase==='result')))return false;
   return Object.entries(s.attempts).every(([k,a])=>attempt(s,k,a,kinds));
 }catch{return false}}
 globalThis.Checkpoint={valid};
})();