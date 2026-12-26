(() => {
 if(typeof module==='object'&&module.exports)require('./lab.js');
 const {units,QUESTIONS,stories}=Course;
 const tr=(ar,en,zh)=>({ar,en,zh});
 const stage=i=>units.slice(12*i,12*i+12);
 const target=l=>l==='zh'?2:1;
 const word=(lang,i,j,level=1)=>{
   const u=units[i], row=u.words[j], ix=target(lang), text=row[ix], shorthand=row[0],id=`${lang}:w:${i}:${j}`;
   const options=[{id:'w'+j,text:shorthand}];
   for(let k=1;k<u.words.length&&options.length<(level===1?2:4);k++){
     const n=(j+k)%u.words.length;if(u.words[n][ix]!==text&&!options.some(x=>x.text===u.words[n][0]))options.push({id:'w'+n,text:u.words[n][0]});
   }
   const write=level===3;
   return {id,lang,unit:i,index:j,skill:write?'writing':'vocab',type:write?'writing':'choice',title:u.title,
      prompt:write?tr('اكتب الكلمة بلغة الدرس','Write the term in the target language','用目标语言写出这个词'):tr('أيّ معنى يناسب الكلمة؟','Choose the Arabic meaning','选择对应的阿拉伯语意思'),
      face:write?shorthand:text, say:text, pinyin:lang==='zh'?row[3]:'', options, correctOptionId:'w'+j, acceptedAnswers:[text],
      hint:write?text[0]+'…':row[lang==='en'?2:1]+' · '+shorthand[0]+'…',explain:text+' = '+shorthand,
      mistakes:Object.fromEntries(options.filter(o=>o.id!=='w'+j).map(o=>[o.id,o.text+' = '+u.words[+o.id.slice(1)][ix]+' · '+text+' = '+shorthand]))};
 };
 function byId(id,level=1){
    if(typeof id!=='string')return;
    const known=QUESTIONS.find(q=>q.id===id);if(known)return known;
    const [l,k,a,b]=id.split(':'),i=Number(a),j=Number(b);if(!['en','zh'].includes(l)||!Number.isInteger(i)||!Number.isInteger(j)||i<0||j<0)return;
    if(k==='lab')return Lab.get(l,i,j);
    if(k==='w'&&units[i]?.words[j])return word(l,i,j,level);
    if(k==='story'&&stories[i]?.qs[j]){const [prompt,...answers]=stories[i].qs[j];return {id,lang:l,title:stories[i].title,type:'comprehension',skill:'reading',story:i,passage:stories[i].lines.map(x=>x[target(l)]).join(' '),prompt,options:answers.map((text,n)=>({id:'s'+n,text})),correctOptionId:'s0',hint:stories[i].lines.map(x=>x[target(l)]).join(' '),explain:answers[0]}}
    if(k==='tone'&&l==='zh'&&Course.TONES[i]){let tone=Course.TONES[i];return {id,lang:l,title:tr('ميّز النغمة','Identify a tone','辨认声调'),type:'listening',skill:'pinyin',prompt:tr('أيّ منحنى سمعت؟','Which contour did you hear?','你听到了哪个声调？'),audioText:tone.char,transcript:tone.example,options:['ā  →','á  ↗','ǎ  ↘↗','à  ↘'].map((text,n)=>({id:'t'+n,text})),correctOptionId:'t'+i,hint:tone.example,explain:tone.example+' · '+tone.tone}}
 }
 const family=l=>QUESTIONS.filter(q=>q.lang===l).map(q=>q.id);
 globalThis.Curriculum={word,byId,stage,target,family};
})();