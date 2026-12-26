/* Context prompts are local lesson data. No media capture or remote scoring. */
(()=>{
 const tr=(ar,en,zh)=>({ar,en,zh});
 const names=[tr('استدعاء','Recall','回忆'),tr('تهجئة','Spelling','拼写'),tr('سياق جديد','New situation','新情境'),tr('تحدّث مع مرافق','Speak with a listener','与同伴练习口语')];
 const terms=[['ماء','water','水','shuǐ','shui3'],['تفاحة','apple','苹果','píngguǒ','ping2guo3'],['شاي','tea','茶','chá','cha2']];
 const contexts=[
 ['At the campsite, the ice melted. Now the cup is full of ___.','露营时冰融化了，杯子里都是___。'],
 ['For the pie, pick one red ___ from the orchard. It starts with A.','做派需要一种红色水果，拼音以 p 开头。请摘一个红___。'],
 ['Leave the leaves in the pot for three minutes, then pour the green ___.','让叶子在壶里泡三分钟，再倒一杯绿___。'],
 ['To help the seed grow, give it sunlight and a little ___ from the tap.','为了让种子发芽，请给它阳光，再浇一点___。'],
 ['The school lunch has a crunchy fruit with a core. It is an ___, not a pear.','午餐有一种脆脆的水果，有果核，不是梨。它叫___，拼音以 píng 开头。'],
 ['At the station café I asked for a cup of black ___ with a slice of lemon, not coffee.','在车站的小店里，我点了一杯加柠檬的红___，不是咖啡。']
 ];
 const prompts=[tr('استدعِ الكلمة من الذاكرة بلغة الدرس.','Recall the term in the target language.','用目标语言写出对应的词。'),
 tr('أكمل التهجئة بكتابة الكلمة كاملة.','Complete the spelling. Type the whole word.','补全拼写，写出整个单词。'),
 tr('اكتب الكلمة الناقصة من سياق الموقف.','Supply the missing word for this situation.','根据情境填入缺少的词。'),
 tr('قل العبارة بصوتك لمرافق. دعه يقيّم وضوح الكلمات والمعنى دون تلقين. لا تسجيل ولا تصحيح آلي.','Say the phrase to a listener. Ask them to rate clarity and meaning without prompting. No recording or automated grading.','请向同伴朗读，让对方评价表达是否清楚、意思是否准确。无录音、无自动评分。')];
 const oral=[['A glass of water, please.','请给我一杯水。'],['I would like an apple.','我想要一个苹果。'],['Do you like tea?','你喜欢喝茶吗？']];
 function get(lang,i,j){
   if(!['en','zh'].includes(lang)||!Number.isInteger(i)||!Number.isInteger(j)||i<0||i>3||j<0||j>=(i===2?6:3))return;
   const zh=lang==='zh',n=i===1?[1,0,2][j]:j%3,[ar,en,han,py,digits]=terms[n],word=zh?han:en;
   const key=`${lang}:lab:${i}:${j}`,skill=['recall','spelling','transfer','speaking'][i];
   const q={id:key,lang,title:names[i],skill,domain:skill,type:'writing',prompt:prompts[i],acceptedAnswers:[word],hint:word[0]+'…',explain:ar+' · '+en+' · '+han+' '+py};
   if(i===0)q.passage=ar;
   if(i===1){
     q.passage=zh?han:['a _ _ l e','w _ t _ r','t _ a'][j];
     if(zh){q.acceptedAnswers=[py,digits,py.replace('gg','g g'),digits.replace('2g','2 g')];q.prompt=tr('اكتب Pinyin بالنغمات أو بالأرقام.','Enter Pinyin with tone marks or numbers.','请用声调符号或数字写出拼音。');q.hint=digits[0]+'…'}
   }
   if(i===2){q.passage=contexts[j][Number(zh)];q.hint=ar}
   if(i===3){q.passage=oral[j][Number(zh)];q.type='choice';q.correctOptionId='observed';q.options=[{id:'observed',text:tr('المرافق: واضح بلا مساعدة','Listener: clear without help','同伴：独立表达清楚')},{id:'again',text:tr('المرافق: نعيد التدريب','Listener: try again','同伴：再练一次')}];q.hint=tr('قسّم العبارة إلى جزأين وقلها ببطء.','Split the phrase in two and speak slowly.','分成两部分，慢慢说。');q.explain=q.hint}
   return q;
 }
 globalThis.Lab={get};
})();
