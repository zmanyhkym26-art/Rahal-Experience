(()=>{
 const L=Learning,A=Assessment,C=Curriculum,K=Course;
 const safe=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[x]);
 const day=()=>A.localDateKey(new Date());
 const valid=L.valid;
 const slot=Number(new URLSearchParams(location.search).get('learner'));
 const box=StorageV3.open(()=>localStorage,()=>L.create(Analytics.fresh),valid,[1,2,3,4].includes(slot)?slot:1),s=box.state;
 const loc=x=>x&&typeof x==='object'?x[s.ui]??x.ar??x.en??'':x;
 const t=k=>loc(Labels[k])||k,esc=safe,I=Art.icon;
 const mode=()=>Age.resolve(s.profile),sum=(l=s.lang)=>Analytics.summary(s.progress[l],day()), plan=()=>L.plan(sum(),s.lang,s.placement[s.lang],s.stage[s.lang]);
 const stage=()=>s.stage[s.lang],title=i=>loc(K.units[i].title),skill=k=>loc(K.SKILLS[k])||t(k);
 const btn=(act,v,body,cls='',opts='')=>`<button type="button" data-act="${act}" data-v="${esc(v)}" class="${cls}" ${opts}>${body}</button>`;
 const link=(key,icon,cls='')=>btn('view',key,I(icon)+t(key),cls);
 const row=(...items)=>`<div class="row">${items.join('')}</div>`;
 const pic=(i)=>`<div class="scene" aria-hidden="true">${World.scene(i)}</div>`;
 const guide=(m='welcome')=>mode().guide?`<div class="guide" aria-hidden="true" data-mood="${m}">${Suhail.render(m,s.profile.variant)}</div>`:'';
 const speech=(v,lang=s.lang,label='listen',cls='')=>btn('say',v,I('volume')+t(label),cls,`data-l="${lang}" data-slow="${label==='slow'}"`);
 const bandLabels=['5–8','9–12','13–17','18+'];
 function options(act,arr,value,names=arr.map(t)){return `<div class="switch">${arr.map((val,i)=>btn(act,val,names[i],value===val?'on':'',`aria-pressed="${value===val}"`)).join('')}</div>`}
 const languages=()=>`<div class="lang" role="group" aria-label="${t('ui')}">${options('ui',['ar','en','zh'],s.ui,['ع','EN','中'])}</div>`;
 const target=()=>options('lang',['en','zh'],s.lang,[t('en'),t('zh')]);
 const heading=(k,icon,actions='')=>`<div class="sectionhead"><h1>${I(icon)} ${esc(t(k))}</h1>${actions}</div>`;
 const back=()=>btn('back','',I('back')+t('back'),'quiet');
 const learners=()=>`<div class="learner-switch"><strong>${t('learner')}</strong>${options('learner',[1,2,3,4],box.slot,[1,2,3,4])}</div>`;
 function choose(){return `<section class="welcome"><div class="intro-art">${pic(0)}${guide()}</div><div class="intro"><small>${t('brand')} · ${t('home')}</small><h1>${t('choose')}</h1><p>${t('chooseSub')}</p><div class="choices">${Age.bands.map((b,i)=>btn('age',b,`<bdi dir="ltr">${bandLabels[i]}</bdi><span>${t(b)}</span>`,'band '+b)).join('')}</div><p class="muted">${t('privacy')}</p>${learners()}<label class="import">${I('layers')}${t('restore')}<input type="file" id="import" accept=".json,application/json"></label></div></section>`}
 const opened=()=>s.attempts[s.current];
 const memory={flip:false,query:'',limit:30,favs:false,last:null,notice:'',strokeNote:'',strokeOk:false};
 const panels={};
 function head(){return `<a class="skip" href="#main">${t('skip')}</a><header><div class="top"><div class="brand">${I('compass')}<b>${t('brand')}</b></div>${!s.profile.age?'':`<nav>${['home','map','tools','progress'].map((k,i)=>btn('view',k,I(['home','map','layers','award'][i])+`<span>${t(k)}</span>`,s.view===k?'active':'',s.view===k?'aria-current="page"':'')).join('')}</nav>`}<div class="actions">${languages()}${s.profile.age?btn('view','settings',I('settings'),'icon',`title="${t('settings')}" aria-label="${t('settings')}"`):''}</div></div></header>`}
 function render(focus=''){
   const doc=document.documentElement, m=mode();doc.lang=s.ui;doc.dir=s.ui==='ar'?'rtl':'ltr';doc.dataset.look=m.look;doc.dataset.motion=s.profile.motion&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'on':'off';doc.dataset.contrast=s.profile.contrast?'high':'normal';doc.dataset.minor=String(m.minor);doc.dataset.age=m.age;doc.dataset.guide=String(m.guide);doc.dataset.view=s.view;
   const prev=document.querySelector('.guide .suhail');const oldMood=prev?.closest('.guide')?.dataset.mood,variant=prev?.closest('.guide')?.dataset.variant;
   const main=s.profile.age?panels[s.view]():choose();
   const root=document.getElementById('root');root.innerHTML=head()+`<div class="warning" role="alert" ${box.blocked?'':'hidden'}>${t('blocked')}</div><main id="main" tabindex="-1">${main}</main>`;
   const g=root.querySelector('.guide');if(g){g.dataset.variant=s.profile.variant;if(prev&&variant===s.profile.variant&&typeof Suhail.set==='function'){g.replaceChildren(prev);if(oldMood!==g.dataset.mood)Suhail.set(prev,g.dataset.mood)}}
   Access.pad(document.querySelector('canvas'));root.dataset.ready='';
   if(focus==='page'){window.scrollTo(0,0);root.querySelector('main').focus({preventScroll:true})}else if(focus){const el=root.querySelector(focus);if(el)el.focus({preventScroll:true})}
 }
 globalThis.R={learners,s,L,A,C,K,box,day,loc,t,esc,I,mode,sum,plan,stage,title,skill,btn,link,row,pic,guide,speech,options,target,heading,back,opened,memory,panels,render,bandLabels};
})();