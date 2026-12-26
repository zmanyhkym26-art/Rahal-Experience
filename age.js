(() => {
 const bands=['kid','junior','teen','adult'];
 const modes={kid:{minutes:5,round:3,goal:3,entry:'play'},junior:{minutes:10,round:5,goal:5,entry:'journey'},teen:{minutes:15,round:8,goal:8,entry:'skills'},adult:{minutes:20,round:10,goal:10,entry:'plan'}};
 const defaults=()=>({age:null,look:'auto',guide:true,rewards:true,motion:true,contrast:false,variant:'star',goal:0});
 const valid=p=>p&&(p.age===null||bands.includes(p.age))&&['auto',...bands].includes(p.look)&&['star','fox','foal'].includes(p.variant)&&['motion','guide','rewards','contrast'].every(k=>typeof p[k]==='boolean')&&[0,3,5,8,10,15].includes(p.goal);
 function resolve(p){const age=bands.includes(p.age)?p.age:'junior'; const look=bands.includes(p.look)?p.look:age;
   return {...modes[age],goal:p.goal||modes[age].goal,age,look,minor:age!=='adult',remote:false,microphone:false,guide:p.guide!==false,rewards:p.rewards!==false};}
 function change(s,patch){const p={...defaults(),...s.profile};for(const k of Object.keys(defaults())) if(Object.hasOwn(patch,k)) p[k]=patch[k]; if(!valid(p))return false;s.profile=p;return true}
 globalThis.Age={defaults,resolve,valid,bands,change};
})();
