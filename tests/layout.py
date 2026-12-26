"""Responsive evidence, touch, keyboard and simple timings. No analytics sent."""
from driver import *
from browser import runround
SIZES=[(360,800),(844,390),(820,1180),(1180,820),(1440,960),(960,1440)]
AGES=['kid','junior','teen','adult']
LANGS=['ar','en','zh']
PAGES=['home','map','tools','dictionary','progress','settings','learn','results','writing','stories','reader','pronounce','tones','family','cards','stages']
measure=r'''(async()=>{
 const tests=[],orig=R.s.view;const start=performance.now();
 for(const view of VIEWS){
   R.s.view=view;const a=R.opened();if(view==='learn'||view==='results'){a.phase=view==='learn'?'ask':'result'}
   let t=performance.now();R.render();const main=document.querySelector('main');const overflow=document.documentElement.scrollWidth-document.documentElement.clientWidth;
   const buttons=Array.from(document.querySelectorAll('button,input,select,a[href]')).filter(el=>el.getClientRects().length);
   const short=buttons.filter(b=>b.tagName==='BUTTON'&&(b.offsetWidth<44||b.offsetHeight<44)).map(x=>x.dataset.act+':'+x.offsetWidth+'x'+x.offsetHeight);
   const inaccessible=buttons.filter(b=>!(b.textContent.trim()||b.getAttribute('aria-label')||b.labels?.length||b.classList.contains('skip'))).map(b=>b.outerHTML.slice(0,100));
   const issue=/\b(?:undefined|NaN|\[object Object\])\b/.test(main.innerText);const dt=performance.now()-t;
   tests.push({view,overflow,short:[...new Set(short)],inaccessible,issue,renderAndLayoutMs:+dt.toFixed(2)})
 }
 R.s.view=orig;R.opened().phase='result';R.render();return {tests,ms:performance.now()-start,errors:failures.slice(),lang:document.documentElement.lang,dir:document.dir,look:document.documentElement.dataset.look}
})()'''

def touch(b,selector):
    x,y=b.ev('(()=>{const el=document.querySelector('+json.dumps(selector)+');el.scrollIntoView({block:"center"});let r=el.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()')
    b.call('Input.dispatchTouchEvent',type='touchStart',touchPoints=[{'x':x,'y':y,'id':1}]);b.call('Input.dispatchTouchEvent',type='touchEnd',touchPoints=[]);time.sleep(.18)

def main(b):
    rows=[];b.size(390,844);b.goto(ROOT/'index.html');ev=b.ev;act=b.action
    b.call('Emulation.setTouchEmulationEnabled',enabled=True,maxTouchPoints=5);touch(b,'[data-act=age][data-v=junior]');assert ev('R.s.profile.age')=='junior';touch(b,'[data-act=view][data-v=map]');touch(b,'button.pin[data-v="2"]');assert ev('R.stage()')==2
    print('TOUCH profile, map and island OK');b.call('Emulation.setTouchEmulationEnabled',enabled=False)
    b.size(1440,960);act('view','home');b.key('Tab',9);assert ev('document.activeElement!==document.body');ev('document.querySelector("nav [data-v=tools]").focus()');b.key('Enter',13);assert ev('R.s.view')=='tools';print('KEYBOARD Tab/Enter OK')
    act('lang','zh');act('station','zh-convo');runround(b);b.ev('document.fonts.ready.then(()=>true)')
    for age in AGES:
        if ev('R.s.view')!='settings':act('view','settings')
        act('age',age)
        for ui in LANGS:
            act('ui',ui)
            for width,height in SIZES:
                b.size(width,height);row=ev(measure.replace('VIEWS',json.dumps(PAGES)));row.update(age=age,size=[width,height]);rows.append(row)
                assert row['look']==age and row['lang']==ui and row['dir']==('rtl' if ui=='ar' else 'ltr')
    timing=sorted(t['renderAndLayoutMs'] for row in rows for t in row['tests']);metrics={'renders':len(timing),'p50_ms':timing[len(timing)//2],'p95_ms':timing[int(.95*len(timing))],'max_ms':max(timing),'pilot':'headless browser, JS render and forced layout, no network or paint timing','ua':ev('navigator.userAgent')}
    fail=[(r['age'],r['size'],r['lang'],t) for r in rows for t in r['tests'] if r['errors'] or t['overflow'] or t['issue'] or t['inaccessible'] or t['short']]
    print(metrics,'ROWS',len(rows),'FAILED',len(fail));print('sample',fail[:4]);print('targets',sorted({str(t['short']) for a,b,c,t in fail})[:16])
    (ROOT/'evidence'/'layout.json').write_text(json.dumps({'touch':'passed','keyboard':'passed','metrics':metrics,'rows':rows},ensure_ascii=False,indent=1),encoding='utf8');assert not fail

def shots(b):
    act=b.action;view=lambda name:act('view',name);ev=b.ev
    b.size(1440,960);b.goto(ROOT/'index.html');b.shot('welcome');act('age','junior')
    for age in AGES:
        view('settings');act('age',age);view('home')
        for screen,w,h in [('desktop',1440,1000),('phone',390,844),('tablet',820,1180)]:
            b.size(w,h);b.shot(age+'-'+screen)
    b.size(1440,1020);view('settings');act('age','junior');view('map');b.shot('map');act('stage',3);view('home');b.shot('lanterns');act('stage',0);view('tools');b.shot('activities');act('station','en-convo');b.shot('dialogue');act('pick','b');act('check');b.shot('gentle');act('retry');runround(b);view('tools');act('mix');runround(b);b.shot('results');view('progress');b.shot('progress');view('tools');act('lang','zh');view('writing');act('stroke','s1');b.shot('strokes');view('tools');view('tones');b.shot('tones');act('ui','zh');view('home');b.shot('home-zh');act('ui','en');view('stories');b.shot('stories-en');view('tools');view('dictionary');b.shot('dictionary');b.click('article.term [data-act="cards"]');b.shot('cards');view('progress');view('family');b.shot('family');assert not ev('failures'),ev('failures')

if __name__=='__main__':
    with browser() as b:
        if '--shots' in sys.argv:shots(b)
        else:main(b)
