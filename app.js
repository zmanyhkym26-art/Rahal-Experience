(()=>{
 const {s,L,A,C,K,box,day,loc,t,esc,I,mode,sum,plan,stage,title,skill,btn,link,row,pic,guide,speech,options,target,heading,back,opened,memory,panels,render,bandLabels}=R;
const root=document.querySelector('#root'), notice=document.querySelector('#notice');let toastTimer;
 function inform(k){notice.textContent=t(k);clearTimeout(toastTimer);toastTimer=setTimeout(()=>notice.textContent='',5700)}
 function save(){if(s.profile.age&&!box.save()){const el=root.querySelector('.warning');if(el)el.hidden=false}}
 function page(v){memory.flip=false;memory.strokeNote='';s.view=v}
 function open(v){if(v==='settings'&&s.view!=='settings'){memory.last=s.view;memory.returnKey=s.current}if(v==='settings'&&s.view==='settings'){backTo();return}page(v)}
 function backTo(){if(s.view==='settings'&&memory.last){let v=memory.last;memory.last=null;if(['learn','results'].includes(v)&&opened()?.lang!==s.lang)v='home';page(v)}else page(({family:'settings',reader:'stories',dictionary:'tools',stages:'map',writing:'tools',tones:'tools',pronounce:'tools',cards:'stages'})[s.view]||'home')}
 const wordIds=i=>K.units[i].words.map((_,j)=>`${s.lang}:w:${i}:${j}`);
 const start=(kind,ids,slug,level=1)=>L.start(s,kind,ids,level,slug);
 function unit(i){s.unit=i;s.card=0;s.stage[s.lang]=Math.floor(i/12);start('lesson',A.shuffle(wordIds(i),'unit'+s.serial),'u'+i,plan().difficulty)}
 function hunt(){const ids=A.shuffle(C.stage(stage()).flatMap(u=>wordIds(u.i)),String(s.serial));start('game',ids.slice(0,mode().round),'hunt'+stage(),1)}
 function review(ids){
   const work=Analytics.tasks(s.progress[s.lang],day()).filter(x=>!ids||ids.includes(x.id));
   const level=work[0]?.level||(ids?.length?opened()?.level:1)||1;
   const matches=work.filter(x=>x.level===level).map(x=>x.id);
   const list=matches.length?matches:ids?.length?ids:wordIds(R.nextUnit());
   start('review',[...new Set(list)].slice(0,mode().round),'review'+level,level);
 }
 function resume(a){s.current=a.key;s.lang=a.lang;s.track=a.track;s.stage[s.lang]=a.stage;page(a.phase==='result'?'results':'learn')}
 function commit(focus){save();render(focus)}
 function act(el){const {act:k,v,l,slow}=el.dataset,n=Number(v),a=opened(),m=mode(),lang=s.lang;let focus='page';
   if(k==='say'){
     if(a&&s.view==='learn'&&m.guide){const node=root.querySelector('.suhail');if(node)Suhail.set(node,'listen')}
     const listen=a&&s.view==='learn'&&L.question(a).type==='listening'&&v===L.question(a).audioText;
     Access.say(v,l||lang,slow==='true',()=>{if(listen&&a===opened()&&a.phase==='ask'){a.heard=true;commit('[data-act="check"]')}},()=>inform('soundErr'));return;
   }
   Access.stop();notice.textContent='';
   const again=()=>{focus=`[data-act="${k}"][data-v="${CSS.escape(v)}"]`};
   switch(k){
     case 'view':open(v);break;
     case 'back':backTo();break;
     case 'ui':s.ui=v;again();break;
     case 'lang':s.lang=v;memory.query='';memory.favs=false;if(['results','learn','tones'].includes(s.view))page('home');again();break;
     case 'learner':{
       if(![1,2,3,4].includes(n)||n===box.slot)return;
       if(s.profile.age&&!box.save()){inform('noSave');return}
       const url=new URL(location.href);url.searchParams.set('learner',String(n));location.replace(url.href);return;
     }
     case 'age':{const fresh=!s.profile.age;Age.change(s,{age:v});if(fresh)page('home');else again();break}
     case 'look':case 'variant':case 'goal':Age.change(s,{[k]:k==='goal'?n:v});again();break;
     case 'track':s.track=v;again();break;
     case 'toggle':Age.change(s,{[v]:!s.profile[v]});again();break;
     case 'export':{const a=document.createElement('a');a.download='Rahal-3.1-'+box.slot+'-'+day()+'.json';a.href=URL.createObjectURL(new Blob([box.pack()],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);return}
     case 'stage':case 'suggest':s.stage[lang]=n;if(k==='suggest')page('map');else again();break;
     case 'start':{const old=Object.values(s.attempts).find(o=>o.lang===lang&&o.track===s.track&&o.phase!=='result'); if(old)resume(old);else if(m.age==='kid')hunt();else unit(R.nextUnit());break}
     case 'unit':unit(n);break;
     case 'resume':resume(s.attempts[v]);break;
     case 'cards':{const [i,j]=v.split(':').map(Number);s.unit=i;s.card=j||0;page('cards');break}
     case 'move':{const count=K.units[s.unit].words.length;s.card=(s.card+n+count)%count;memory.flip=false;again();break}
     case 'flip':memory.flip=!memory.flip;again();break;
     case 'read':s.read=n;page('reader');break;
     case 'story':start('story',K.stories[n].qs.map((_,j)=>`${lang}:story:${n}:${j}`),'story'+n);break;
     case 'station':{const task=Analytics.tasks(s.progress[lang],day()).find(x=>x.id===v);start('station',[v],task&&v.includes(':w:')?v+'-l'+task.level:v,task?.level||1);break}
     case 'game':start('game',[lang+'-'+v],v);break;
     case 'hunt':hunt();break;
     case 'mix':start('lesson',C.family(lang),'mix');break;
     case 'placement':start('placement',K.PLACEMENT[lang].ids,'place');break;
     case 'exam':start('exam',A.shuffle(C.stage(stage()).flatMap(u=>wordIds(u.i)),lang+stage()+'x'+s.serial).slice(0,15),'exam'+stage(),2);break;
     case 'daily':case 'drill':{
       const task=k==='daily'?Study.week()[0]:Study.task(v);
       const {id,level}=task;const existing=Object.values(s.attempts).find(x=>x.lang===lang&&x.track===s.track&&x.kind==='station'&&x.phase!=='result'&&x.ids[0]===id&&x.level===level);
       if(existing)resume(existing);else start('station',[id],id+'-l'+level,level);break;
     }
     case 'review':review();break;
     case 'recover':review(a.history.filter(x=>!x.independent).map(x=>x.id));break;
     case 'pick':if(a.phase!=='ask')return;if(L.question(a).turns)a.r.dialogueSelections[a.turn]=v;else a.r.selectedOptionId=v;again();break;
     case 'token':a.r.orderedTokens.push(v);focus=L.ready(a)?'[data-act="check"]':'[data-act="token"]:not(:disabled)';break;
     case 'undo':a.r.orderedTokens.pop();again();break;
     case 'hint':case 'text':L.support(a,k);again();break;
     case 'check':if(day()<s.progress[lang].lastDay){inform('clock31');return}if(!L.check(a,s.progress[lang],day(),(p,x)=>Analytics.record(p,x)))return;focus=a.phase==='ask'?'[data-act="pick"]':'#feedback';break;
     case 'retry':L.retry(a);focus='input,select,[data-act="pick"],[data-act="token"]';break;
     case 'next':L.next(s,a);break;
     case 'letter':s.letter=n;again();break;
     case 'tones':start('game',A.shuffle(K.TONES.map((x,i)=>'zh:tone:'+i+':0'),'t'+s.serial),'tones');break;
     case 'strokeReset':s.strokes=[];memory.strokeNote='';again();break;
     case 'stroke':{const st=K.STROKES['水'],r=A.strokeOrderCheck(st,s.strokes,v);if(r.correct)s.strokes.push(v);memory.strokeNote=r.completed?t('excellent'):r.correct?'✓ '+loc(st[s.strokes.length-1].name):loc(st[s.strokes.length].tip);focus='[data-act="stroke"]:not(:disabled)';break}
     case 'resetPad':{const canvas=root.querySelector('canvas');canvas.getContext('2d').clearRect(0,0,canvas.width,canvas.height);return}
     case 'fav':{const fav=s.favorite[s.lang];if(fav.includes(v))s.favorite[s.lang]=fav.filter(x=>x!==v);else fav.push(v);again();break}
     case 'favs':memory.favs=!memory.favs;again();break;
     case 'more':memory.limit+=30;focus='';break;
     default:return
   }
   commit(focus);
   if(k==='check')root.querySelector('#feedback')?.scrollIntoView({block:'nearest'});
 }
 root.addEventListener('click',e=>{const b=e.target.closest('button[data-act]');if(b&&!b.disabled&&b.isConnected)act(b)});
 root.addEventListener('input',e=>{const x=e.target;if(x.id==='search'){memory.query=x.value;memory.limit=30;root.querySelector('#terms').innerHTML=R.terms();return}
 if(x.id==='answer'||x.dataset.left){const a=opened();if(x.id==='answer')a.r.writing=x.value;else a.r.matching[x.dataset.left]=x.value;root.querySelector('[data-act="check"]').disabled=!L.ready(a);save()}});
 root.addEventListener('change',async e=>{const x=e.target;if(x.id==='unitSelect'){s.unit=+x.value;s.card=0;memory.flip=false;commit('#unitSelect')}
 if(x.id==='import'&&x.files[0]){const file=x.files[0];try{if(file.size>4000000||!box.restore(await file.text()))throw Error();render('page')}catch{inform('badFile')}}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&s.profile.age&&s.view!=='home'){e.preventDefault();Access.stop();const was=s.view;backTo();commit(was==='settings'?'[data-act="view"][data-v="settings"]':'page')}
 if(e.key==='Enter'&&!e.isComposing&&e.target.id==='answer'){e.preventDefault();root.querySelector('[data-act="check"]')?.click()}
 if(s.view==='cards'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();root.querySelector(`[data-act="move"][data-v="${e.key==='ArrowRight'?1:-1}"]`)?.click()}});
 window.addEventListener('pagehide',Access.stop);render();
})();