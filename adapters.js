/* Accessibility: local voices only. No microphone, remote fallback or child audio. */
(()=>{
 let counter=0,timer;
 function stop(){counter++;clearTimeout(timer);try{speechSynthesis.cancel()}catch{}}
 function say(text,lang,slow,done,error){stop();const i=counter;let settled=false;
   const finish=ok=>{if(settled||i!==counter)return;settled=true;clearTimeout(timer);ok?done():error()};
   try{const voices=speechSynthesis.getVoices();const v=voices.find(v=>v.localService===true&&v.lang.split(/[-_]/)[0].toLowerCase()===lang);
     if(!v)return finish(false);
     const u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;u.rate=slow?.62:.9;
     u.onend=()=>finish(true);u.onerror=()=>finish(false);timer=setTimeout(()=>finish(false),Math.max(7000,text.length*500));speechSynthesis.speak(u);
   }catch{finish(false)}
 }
 function pad(canvas){if(!canvas)return;let pointer=null;const c=canvas.getContext('2d');c.lineWidth=9;c.lineCap=c.lineJoin='round';c.strokeStyle='#106961';
   const point=e=>{const b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*canvas.width/b.width,(e.clientY-b.top)*canvas.height/b.height]};
   canvas.onpointerdown=e=>{if(pointer!==null)return;pointer=e.pointerId;canvas.setPointerCapture(pointer);c.beginPath();c.moveTo(...point(e))};canvas.onpointermove=e=>{if(e.pointerId===pointer){c.lineTo(...point(e));c.stroke()}};canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(e.pointerId===pointer)pointer=null};
 }
 globalThis.Access={stop,say,pad};
 // A local feedback policy. The input omits identity, audio, drafts and profile history.
 globalThis.TutorGateway=Object.freeze({external:false,explain({band,reason,tip}){return {key:({kid:'gentle',junior:'compare',teen:'reason',adult:'analysis'})[band],body:band==='kid'?tip||reason:reason||tip}}});
 // Extension point only. Entitlements never write or read academic state.
 globalThis.Extensions=Object.freeze({subjects:['en','zh'],remoteSync:null,monetization:null});
})();