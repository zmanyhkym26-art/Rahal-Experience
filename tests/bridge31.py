"""Actual browser File -> change event -> parse -> write -> resume. No server, test profiles only."""
from driver import *
from browser import write

def case(ok,text):
    assert ok,text
    print('PASS',text)
def choose(b,data):
    return b.ev('''(async text=>{
    const input=document.querySelector('#import'), files=new DataTransfer();
    files.items.add(new File([text], 'sample.json',{type:'application/json'}));
    input.files=files.files;document.querySelector('#notice').textContent='';input.dispatchEvent(new Event('change',{bubbles:true}));
    for(let n=0;n<60;n++){if(!input.isConnected||document.querySelector('#notice').textContent)break;await new Promise(r=>setTimeout(r,20))}
    return {error:!!document.querySelector('#notice').textContent,loaded:!!R.s.profile.age,stored:localStorage.getItem(R.box.storageKey)!==null}
    })('''+json.dumps(data)+')')
with browser() as a,browser() as b:
    for page in (a,b):page.goto(ROOT/'index.html')
    a.action('age','adult');a.action('view','tools');a.action('station','en-write');write(a,'water');a.action('check');a.action('next');a.action('view','tools');a.action('station','en-listen');a.action('text');a.action('pick','a')
    pack=a.ev('R.box.pack()');state=json.loads(pack);data=state['state'];case(data['progress']['en']['xp']==20,'source has a real reward before device transfer')
    initial=b.ev('R.box.pack()');b.ev('window.writes=0;window.orig=Storage.prototype.setItem;Storage.prototype.setItem=function(...args){writes++;return orig.apply(this,args)}')
    for path in ('progress.en.recent','progress.zh.events','progress.en.records.en-write.skills','attempts.en:solo:station:en-listen.r','progress.en.records.en-write.skills.0.due'):
        bad=json.loads(pack);p=bad['state'];fields=path.split('.')
        for k in fields[:-1]:p=p[int(k)] if isinstance(p,list) else p[k]
        p.pop(fields[-1]);result=choose(b,json.dumps(bad));case(result=={'error':True,'stored':False,'loaded':False} and b.ev('R.box.pack()')==initial and b.ev('writes')==0,'no writes and identical state: '+path)
    case(choose(b,pack[:-8])['error'] and b.ev('writes')==0,'truncated file rejected')
    b.ev('Storage.prototype.setItem=function(){throw new DOMException("test","QuotaExceededError")}');case(choose(b,pack)['error'] and b.ev('R.box.pack()')==initial,'quota fault does not mutate the session');b.ev('Storage.prototype.setItem=orig')
    result=choose(b,pack);case(not result['error'] and result['stored'] and b.ev('R.box.pack()')==pack,'accepted on a different browser profile')
    b.reload();case(b.ev('R.opened().transcript&&R.opened().r.selectedOptionId==="a"&&R.sum().xp===20'),'restore and calculate progress after a cold start')
    b.action('check');b.action('next');case(b.ev('R.sum().xp===20 && !R.box.blocked && !failures.length'),'resume and grade without paying for a transcript')
    before=b.ev('localStorage.getItem(R.box.storageKey)');bad=json.loads(pack);bad['state']['progress']['en'].pop('recent');case(b.ev('!R.box.restore('+json.dumps(json.dumps(bad))+') && !R.box.restore('+json.dumps(pack)+')') and before==b.ev('localStorage.getItem(R.box.storageKey)'),'invalid and valid files both leave an occupied profile byte-identical')
    b.action('view','settings');b.action('learner',3);time.sleep(.5);b.boot();legacy=(ROOT/'tests'/'legacy30.json').read_text(encoding='utf8');case(choose(b,legacy)['stored'],'accept genuine V3.0 sample in an empty slot')
    b.reload();case(b.ev('R.s.schema===31 && R.s.lang==="zh" && R.opened().r.writing==="氵" && R.s.progress.en.xp===20 && R.box.slot===3 && !failures.length'),'V3.0 migration cold-start, both languages and writing draft')
    b.shot('legacy-restore')
