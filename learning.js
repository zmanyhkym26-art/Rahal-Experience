/* No UI, no I/O. One mutable attempt per activity and language;
   identity, seed, draft and turn all travel with the profile. */
(()=>{
 const kinds=['lesson','station','game','placement','review','story','exam'];
 const views=['home','map','tools','progress','settings','learn','cards','dictionary','pronounce','writing','tones','stories','reader','family','results','stages'];
 const langs=['en','zh'];
 function create(fresh){return {schema:31,ui:'ar',lang:'en',view:'home',profile:Age.defaults(),track:'solo',stage:{en:0,zh:0},progress:{en:fresh(),zh:fresh()},
   placement:{en:null,zh:null},finished:{en:{},zh:{}},attempts:{},current:null,serial:0,unit:0,card:0,read:0,letter:0,strokes:[],exam:{en:{},zh:{}},favorite:{en:[],zh:[]}}}
 if(typeof module==='object'&&module.exports)require('./checkpoint.js');
 function valid(s){return Checkpoint.valid(s,views,kinds)}
 const question=a=>Curriculum.byId(a.ids[a.i],a.level);
 const response=()=>({selectedOptionId:null,writing:'',matching:{},orderedTokens:[],dialogueSelections:{}});
 function reset(a){Object.assign(a,{r:response(),turn:0,miss:0,phase:'ask',support:false,shown:false,transcript:false,opened:false,heard:false})}
 function start(s,kind,ids,level,slug){
   if(!kinds.includes(kind)||!ids.length||new Set(ids).size!==ids.length||!ids.every(id=>Curriculum.byId(id,level)?.lang===s.lang))throw Error('invalid activity');
   const key=s.lang+':'+s.track+':'+kind+':'+slug;
   let a=s.attempts[key]; if(!a||a.phase==='result'){
     a={key,kind,lang:s.lang,track:s.track,slug,ids:[...ids],stage:s.stage[s.lang],level,seed:String(++s.serial)+'-'+Math.random().toString(36).slice(2),i:0,history:[]}; reset(a);s.attempts[key]=a;
   }
   s.current=key;s.view='learn';return a;
 }
 function support(a,which){if(a.phase!=='ask')return;a.support=true;if(which==='text'){a.transcript=true;a.opened=!a.opened}else a.shown=!a.shown}
 function ready(a){const q=question(a),r=a.r;return a.phase==='ask'&&({writing:!!r.writing.trim(),order:r.orderedTokens.length===q.tokens?.length,matching:q.pairs?.every(x=>r.matching[x.left]),dialogue:!!r.dialogueSelections[a.turn],listening:!!r.selectedOptionId&&(a.heard||a.transcript)}[q.type]??!!r.selectedOptionId)}
 function domain(q){return q.domain||({dialogue:'application',order:'grammar',listening:'listening',matching:'recognition',choice:'recognition',writing:q.skill==='pinyin'?'spelling':'writing',comprehension:q.story!==undefined?'reading':'comprehension'})[q.type]}
 function cause(q,r){
   if(q.domain==='speaking')return 'voice';
   if(q.id==='zh-write-pinyin'||q.domain==='spelling'&&q.lang==='zh'){
     const bare=v=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\d\s]/g,'');
     return bare(q.acceptedAnswers[0])===bare(r.writing)?'tone':'spelling';
   }
   if(q.type==='writing')return q.domain==='transfer'?'context':q.lang==='zh'?'script':'spelling';
   return ({dialogue:'context',listening:'listen',order:'order',comprehension:'detail'})[q.type]||'meaning';
 }
 function migrate(s){
   if(!s||s.schema!==3)throw Error('legacy');
   const next=JSON.parse(JSON.stringify(s));next.schema=31;
   for(const a of Object.values(next.attempts))if(question(a).type!=='listening'){a.transcript=false;a.opened=false}
   for(const l of langs)Analytics.migrate(next.progress[l]);
   if(!valid(next))throw Error('migrate');return next;
 }
 function check(a,p,day,record){
   if(!ready(a)||day<p.lastDay)return false;
   const q=question(a),r=a.r,one=q.turns?.[a.turn];
   const correct=one?r.dialogueSelections[a.turn]===one.correctOptionId:Assessment.evaluate(q,r).correct;
   if(one&&correct&&a.turn+1<q.turns.length){a.turn++;a.shown=false;return true}
   const assisted=!!(a.support||a.miss), scored=['exam','placement'].includes(a.kind);
   const evidence=['writing','order','dialogue'].includes(q.type)?'apply':q.type==='comprehension'?'understand':'recall';
   const event={id:q.id,event:[a.seed,a.i,a.miss,a.turn].join(':'),kind:a.kind,skill:domain(q),cause:cause(q,r),hinted:a.support,level:a.level,correct,support:assisted,day,evidence};
   let reward={xp:0,practice:0};if(!scored)reward=record(p,event)||reward;
   if(!correct){a.miss++;if(!scored){a.phase='retry';return true}}
   a.history.push({id:q.id,correct,independent:correct&&!assisted,miss:a.miss,assisted,mode:q.type==='listening'?(a.transcript?'transcript':'audio'):q.type,skill:q.skill,xp:reward.xp||0,practice:reward.practice||0});
   a.phase='checked';return true
 }
 function retry(a){if(a.phase!=='retry')return;const old=a.r.dialogueSelections;delete old[a.turn];a.r=response();a.r.dialogueSelections=old;a.phase='ask'}
 function outcome(a){const total=a.ids.length, correct=a.history.filter(h=>h.correct).length, independent=a.history.filter(h=>h.independent).length;
   return {total,correct,independent,complete:a.phase==='result'&&a.kind==='lesson'&&total>1&&correct===total,stars:Assessment.celebrationStars({total,correct,independent}),xp:a.history.reduce((n,h)=>n+h.xp,0),practice:a.history.reduce((n,h)=>n+h.practice,0)};}
 function next(s,a){if(a.phase!=='checked')return;
   if(a.i+1<a.ids.length){a.i++;reset(a);return}
   a.phase='result';s.view='results';const o=outcome(a);
   if(o.complete)s.finished[a.lang][a.slug]=true;
   if(a.kind==='placement')s.placement[a.lang]={score:o.independent,total:o.total,stage:Math.min(4,Math.floor(o.independent*5/o.total))};
   if(a.kind==='exam')s.exam[a.lang][a.stage]=Math.max(s.exam[a.lang][a.stage]||0,o.independent);
 }
 function week(s,lang,day){
   const p=s.progress[lang],tasks=Analytics.tasks(p,day),rows=Object.entries(p.records);
   const cycle=[0,1,2].flatMap(n=>[`${lang}:lab:0:${n}`,`${lang}:lab:2:${n}`,`${lang}:lab:2:${n+3}`]);
   const follow=cycle.filter(id=>!p.records[id]?.independent);
   const stage=s.stage[lang],unit=Curriculum.stage(stage).find(u=>!s.finished[lang]['u'+u.i])?.i??stage*12;
   const next=[...follow,lang+'-order',lang+'-convo',lang+'-compre',lang+'-listen',`${lang}:lab:1:0`,`${lang}:story:0:0`,`${lang}:w:${unit}:0`];
   let pos=0;
   return Array.from({length:7},(_,i)=>{
     const when=Analytics.shift(day,i),work=i===0?tasks:rows.flatMap(([id,r])=>(r.skills||[]).filter(x=>x.due===when&&!x.pending).map(x=>({id,skill:x.skill,level:x.level,due:true})));
     const id=work[0]?.id||next[pos++],q=Curriculum.byId(id,work[0]?.level||1);
     return {day:when,count:work.length,id,level:work[0]?.level||1,skill:domain(q),reason:work.length?(work[0].pending?'repair':'due'):'explore',cause:work[0]?.cause||''};
   });
 }
 function plan(summary,l,place,stage){
   const ids=[...new Set([...summary.due,...summary.queue,...summary.repeat])].filter(id=>Curriculum.byId(id)?.lang===l);
   const skill=summary.weak[0],q=Course.QUESTIONS.find(q=>q.lang===l&&q.skill===skill);
   const difficulty=summary.completed?summary.difficulty:place?Math.min(3,1+Math.floor(place.score/2)):1;
   return {ids,focus:ids[0]||q?.id,skill,difficulty,stage,reason:summary.due.length?'due':ids.length?'recover':summary.hintHeavy?'support':q?'weak':'next'};
 }
 globalThis.Learning={create,valid,question,start,support,ready,check,retry,next,outcome,plan,domain,cause,migrate,week};
})();