(()=>{
 const {s,t,btn,esc,day,mode,L,C,sum,I,loc}=R;
 const name=k=>t('d_'+k);
 const week=()=>L.week(s,s.lang,day());
 const profile=()=>Analytics.profile(s.progress[s.lang],day());
 function task(skill){
   const p=s.progress[s.lang],work=Analytics.tasks(p,day());
   const due=work.find(x=>skill==='retention'?x.due:x.skill===skill);
   if(due)return due;
   const l=s.lang;
   if(skill==='retention'){
     const first=Object.entries(p.records).flatMap(([id,r])=>(r.skills||[]).filter(x=>x.due).map(x=>({id,...x}))).sort((a,b)=>a.due.localeCompare(b.due))[0];
     if(first)return first;
   }
   const group={recall:0,retention:0,spelling:1,transfer:2,speaking:3}[skill];
   if(group!==undefined){const ids=Array.from({length:group===2?6:3},(_,j)=>`${l}:lab:${group}:${j}`);return {id:ids.find(k=>!p.records[k]?.independent)||ids[0],level:1}}
   const id={recognition:l+'-match',listening:l+'-listen',writing:l==='en'?'en-write':'zh-write-char',reading:l+':story:0:0',grammar:l+'-order',comprehension:l+'-compre',application:l+'-convo'}[skill];
   return {id,level:1};
 }
 function calendar(){
   const list=week(),first=list[0],fmt=new Intl.DateTimeFormat({ar:'ar',en:'en',zh:'zh'}[s.ui],{weekday:'short',timeZone:'UTC'});
   return `<section class="panel schedule"><div class="line"><h2>${t('week')}</h2><small dir="ltr">${list[0].day.slice(5)} – ${list.at(-1).day.slice(5)}</small></div><ol class="days">${list.map((x,i)=>`<li data-study-day="${x.day}" ${i?'':'aria-current="date"'}><small>${i?fmt.format(new Date(x.day+'T12:00:00Z')):t('now')}</small><b>${name(x.skill)}</b><small>${x.count?t('reviewShort')+' · '+x.count:t('practiceShort')}</small></li>`).join('')}</ol><div class="line"><span>${t('adaptive')}</span>${btn('daily','',I('play')+t('now')+' · '+name(first.skill),'tint')}</div></section>`;
 }
 function diagnose(){
   const work=Analytics.tasks(s.progress[s.lang],day()).filter(x=>x.pending);
   if(!work.length)return '';
   const x=work[0];return `<article class="panel diagnosis" data-diagnosis><small>${t('repair')} · ${name(x.skill)}</small><h2>${esc(loc(C.byId(x.id,x.level).title))}</h2><p>${t('fix_'+(x.cause||'support'))}</p><div class="line"><small>${t('errors')} · ${x.misses}</small>${btn('drill',x.skill,t('again31'),'tint')}</div></article>`;
 }
 function report(){
   const stats=profile();const keys=Analytics.domains;
   const ranked=[...keys].sort((a,b)=>stats[b].open-stats[a].open||stats[b].tested-stats[a].tested);
   return `<section class="panel ledger"><h2>${t('skillProfile')}</h2><p>${t('evidenceRule')}</p><div class="ledgerHead"><small>${t('skills')}</small><small>${t('stable')}</small><small>${t('drill')}</small></div>${ranked.map(k=>{
     const x=stats[k];const why=!x.tested?t('unseen'):x.open?t('action31')+' · '+x.open:x.secure===x.tested?t('consolidated'):t('oneProof');
     return `<div class="eRow" data-domain="${k}"><div><b>${name(k)}</b><small>${why}${x.hints?' · '+t('hints')+' '+x.hints:''}${x.errors?' · '+t('errors')+' '+x.errors:''}</small></div><div><bdi dir="ltr">${x.tested?x.secure+' / '+x.tested:'—'}</bdi>${x.tested?`<progress value="${x.secure}" max="${x.tested}" aria-label="${name(k)}"></progress>`:''}</div>${btn('drill',k,I('play'),'icon',`aria-label="${t('drill')} · ${name(k)}"`)}</div>`
   }).join('')}<p>${t('listenerNote')}</p><p>${t('earlyNote')}</p></section>`;
 }
 function insight(){const stats=profile(),tasks=Analytics.tasks(s.progress[s.lang],day());
   const solid=Analytics.domains.filter(k=>k!=='retention'&&stats[k].secure>0);
   const unsure=Analytics.domains.filter(k=>k!=='retention'&&stats[k].tested>stats[k].secure);
   const lines=[[t('proved'),solid],[t('verify'),unsure]];
   return `<article class="panel pulse"><h2>${t('report31')}</h2>${lines.map(([h,list])=>`<div><strong>${h}</strong><p>${list.length?list.map(name).join(' · '):t('noProof')}</p></div>`).join('')}${sum().hintHeavy?`<p>${t('hintHeavy')}</p>`:''}<small>${t('due')} · ${tasks.filter(x=>x.due).length} &nbsp; ${t('repeat')} · ${tasks.filter(x=>x.misses>=2).length}</small></article>`
 }
 globalThis.Study={calendar,report,insight,week,task,diagnose,name};
})();
