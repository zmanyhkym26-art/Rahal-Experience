"""Exercise V3 using a newly allocated local browser profile. Run from the model directory."""
from driver import *

def check(name,ok,value=''):
    results.append({'test':name,'ok':bool(ok),'detail':value});print('PASS' if ok else 'FAIL',name,value)
    assert ok,name

def solve(b,aid=False):
    info=b.ev('(()=>{let a=R.opened(), q=Learning.question(a);return {q,turn:a.turn,phase:a.phase}})()')
    q=info['q'];act=b.action
    if aid:act('hint');act('hint')
    if q['type']=='matching':
        for p in q['pairs']:
            b.ev('(()=>{let e=[...document.querySelectorAll("[data-left]")].find(el=>el.dataset.left==='+json.dumps(p['left'])+');e.value='+json.dumps(p['right'])+';e.dispatchEvent(new Event("input",{bubbles:true}))})()')
    elif q['type']=='writing':write(b,q['acceptedAnswers'][0])
    elif q['type']=='order':
        for x in q['correctOrder']:act('token',x)
    elif q['type']=='dialogue':
        for tr in q['turns'][info['turn']:]:act('pick',tr['correctOptionId']);act('check')
        return
    else:
        if q['type']=='listening':act('text');act('text')
        act('pick',q['correctOptionId'])
    act('check')

def write(b,text):
    b.ev('(()=>{const el=document.querySelector("#answer");el.value='+json.dumps(text)+';el.dispatchEvent(new Event("input",{bubbles:true}))})()')

def runround(b):
    n=b.ev('R.opened().ids.length');assert n and n<=20
    for _ in range(n):
        solve(b);assert b.ev('R.opened().phase')=='checked';b.action('next')
    assert b.ev('R.s.view')=='results'

def exercise(b):
    act=b.action;ev=b.ev;view=lambda v:act('view',v)
    b.size(1440,1000);b.goto(ROOT/'index.html');check('No write on startup',ev('localStorage.getItem(StorageV3.key)===null'))
    act('age','junior');check('Zero streak and XP on empty profile',ev('R.sum().streak===0 && R.sum().xp===0'))
    view('tools');act('station','en-write');write(b,'wat');act('hint');act('hint');b.reload()
    check('Draft, hint flag and seed survive reload',ev('R.opened().support&&!R.opened().shown&&document.querySelector("#answer").value==="wat"'))
    view('settings');act('age','kid');act('look','adult');act('toggle','motion');act('ui','zh');act('track','school');b.key('Escape',27)
    check('Age vs visual mode, no lost draft after preferences',ev('R.mode().minor && R.mode().look==="adult" && R.opened().r.writing==="wat" && R.s.view==="learn"'))
    check('Focus returned on Escape',ev('document.activeElement.dataset.v==="settings"'))
    act('back');act('lang','zh');view('tools');act('station','zh-write-pinyin');write(b,'shu');act('back');act('ui','ar');act('resume','en:solo:station:en-write')
    check('Independent attempts by language and track',ev('R.s.lang==="en" && R.s.track==="solo" && R.opened().r.writing==="wat" && Object.values(R.s.attempts).some(x=>x.r.writing==="shu")'))
    act('check');check('Helpful feedback after typo',ev('document.querySelector("#feedback").textContent.length>10'))
    act('retry');write(b,'water');act('check');check('No second check after answer',ev('!document.querySelector("[data-act=check]")'));act('next')
    check('Last station is not a full lesson',ev('document.querySelector("[data-complete]").dataset.complete==="false"'))
    b.reload();check('Results survive refresh',ev('R.s.view==="results"'));view('settings');act('age','junior');act('look','auto');view('family')
    counts=ev('[...document.querySelectorAll("[data-report=en] [data-stat]")].map(x=>+x.textContent)');check('Assisted answer not mastered in family view',counts[1]==0,counts)
    view('tools');act('station','en-write');solve(b);act('next');xp=ev('R.sum().xp');view('tools');act('station','en-write');solve(b,True);act('next');check('Weaker replay preserves independent mastery, no duplicate XP',ev('R.sum().xp===%s&&R.sum().mastered===1'%xp),xp)
    view('tools');act('station','en-listen');ev('window.speechSynthesis.getVoices=()=>[]');act('say');check('Missing audio offers text',ev('!!document.querySelector("#notice").innerText && !!document.querySelector("[data-act=text]")'));act('pick','a');check('No credit for a silent guess',ev('document.querySelector("[data-act=check]").disabled'));act('text');act('text');act('check');check('Transcript counts as support even after closing',ev('R.opened().history[0].mode==="transcript"&&!R.opened().history[0].independent'));act('next')
    for lang in ['en','zh']:
        view('tools');act('lang',lang);act('placement');before=ev('JSON.stringify(R.s.progress)');runround(b);check(lang+' placement cannot credit mastery or modify review',before==ev('JSON.stringify(R.s.progress)') and ev('R.s.placement[R.s.lang].total===4'))
        view('tools');act('mix');runround(b);check(lang+' multi-skill lesson with transcript and three-turn conversation',ev('document.querySelector("[data-complete=true]")!==null && R.opened().history.some(x=>x.mode==="dialogue")&&document.querySelectorAll(".earned").length===2'))
        view('tools');act('exam');runround(b);check(lang+' stage test has 15 items and recorded result',ev('R.opened().ids.length===15 && R.s.exam[R.s.lang][0]===15'))
        view('tools');view('stories');act('read',0);act('story',0);runround(b);check(lang+' story check',ev('R.opened().history.length===3'))
    view('tools');view('writing');act('stroke','s2');check('Reject incorrect first stroke',ev('R.s.strokes.length===0'))
    for i in range(1,5):act('stroke','s'+str(i))
    check('Correct stroke sequence',ev('R.s.strokes.length===4'))
    view('tools');view('tones');act('tones');runround(b);check('Four tones fallback',ev('R.opened().history.length===4'))
    view('tools');view('dictionary');ev('let q=document.querySelector("#search");q.value="你好";q.dispatchEvent(new Event("input",{bubbles:true}))');check('Dictionary search',ev('document.querySelectorAll(".term").length>0'));act('fav');act('favs');act('cards');act('flip');check('Card flip',ev('R.memory.flip'));act('unit');runround(b);check('Catalogue lesson complete',ev('Learning.outcome(R.opened()).complete'))
    view('home');view('settings');act('age','adult');act('toggle','guide');act('toggle','rewards');view('home');check('Adult hides guide and decorations, progress persists',ev('R.sum().mastered>0&&!document.querySelector(".suhail,.stars")'))
    view('tools');act('station','zh-write-char');write(b,'水');b.reload();check('Profile still writable',ev('!R.box.blocked && R.opened().r.writing==="水"'))
    backup=ev('R.box.pack()');before=ev('localStorage.getItem(StorageV3.key)');check('Existing profile rejects import',ev('R.box.restore(R.box.pack())===false'))
    with browser() as other:
        other.goto(ROOT/'index.html');check('Fresh device restores checkpoint',other.ev('R.box.restore('+json.dumps(backup)+')'));other.reload();check('Restored exact attempt, answer and serial',other.ev('R.box.pack()')==backup and other.ev('document.querySelector("#answer").value==="水"'))
    check('No uncaught runtime errors',not ev('failures'),ev('failures'));check('No external assets',ev('performance.getEntriesByType("resource").every(r=>!/^https?:/.test(r.name))'))
    for key in ['getItem','setItem']:
        token=b.call('Page.addScriptToEvaluateOnNewDocument',source='window.good=Storage.prototype.getItem;Storage.prototype.'+key+'=()=>{throw Error("simulated")}' )['identifier'];b.reload()
        if key=='getItem':act('age','kid')
        view('map');check(key+' error: session usable, storage locked',ev('R.box.blocked && !document.querySelector(".warning").hidden && R.s.view==="map"'));check('Intact stored bytes on '+key,ev('good.call(localStorage,StorageV3.key)')==before)
        b.call('Page.removeScriptToEvaluateOnNewDocument',identifier=token)
    b.reload();check('Recovery returns to saved attempt',ev('R.opened().r.writing==="水"'))
    ev('localStorage.setItem(StorageV3.key,"{unreadable")');b.reload();act('age','adult');check('Bad JSON not replaced',ev('localStorage.getItem(StorageV3.key)==="{unreadable"'))

if __name__=='__main__':
    results=[]
    with browser() as b:exercise(b)
    print('PASSED',len(results));(ROOT/'evidence'/'behavior.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf8')
