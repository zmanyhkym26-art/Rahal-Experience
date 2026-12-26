from driver import *
from browser import write
checks=[]
def ok(condition,name):
    assert condition,name
    print('PASS',name);checks.append(name)
with browser() as b:
    ev=b.ev;act=b.action;view=lambda x:act('view',x)
    b.goto(ROOT/'index.html');act('age','teen');b.size(1340,930)
    ok(ev('document.querySelectorAll("[data-study-day]").length===7'),'teen seven-day schedule')
    act('daily');ok(ev('R.L.question(R.opened()).domain==="recall"'),'daily plan launches recall')
    write(b,'watr');act('check');act('retry');write(b,'watr');act('check');act('retry');write(b,'water');act('check');act('next')
    view('progress');ok(ev('document.querySelectorAll("[data-domain]").length===12'),'12 labeled domains')
    ok(ev('document.querySelector("[data-diagnosis]")?.textContent.length>15'),'recurring problem has intervention')
    ok(ev('R.sum().repeat.length===1 && R.sum().xp===0'),'retries do not create evidence')
    b.shot('intervention');act('daily');ok(ev('!!document.querySelector("#answer")'),'same mode after assisted repair')
    write(b,'water');act('check');act('next');view('home');b.shot('teen-plan')
    ok(ev('R.L.week(R.s,"en",R.day())[0].skill==="transfer"'),'follow-up uses new context')
    act('daily');ok(ev('document.querySelector("blockquote").textContent.includes("campsite")'),'unseen context presented without the word');b.shot('transfer')
    write(b,'water');act('check');act('next');view('progress');ok(ev('Analytics.profile(R.s.progress.en,R.day()).transfer.secure===0'),'one answer not proof of understanding')
    act('drill','speaking');act('pick','again');act('check');ok(ev('!document.querySelector("#feedback").textContent.includes("[object Object]")'),'localized listener feedback')
    act('retry');act('pick','observed');act('check');act('next');view('progress');ok(ev('Analytics.profile(R.s.progress.en,R.day()).speaking.first===0'),'listener-assisted retry no mastery')
    view('settings');act('age','adult');view('home');b.shot('adult-plan');view('progress');b.shot('adult-report');act('lang','zh');act('drill','spelling');write(b,'ping2guo3');act('check');ok(ev('R.opened().phase==="checked"'),'numeric pinyin accepted in spelling');act('next');b.reload();ok(ev('R.s.view==="results" && !R.box.blocked'),'restore after lab')
    for lang in ('en','zh'):
        for ui in ('ar','en','zh'):
            view('progress');act('lang',lang);act('ui',ui)
            for key in ('recognition','recall','listening','speaking','writing','spelling','reading','grammar','comprehension','application','transfer','retention'):
                act('drill',key);ok(ev('R.s.view==="learn" && !R.box.blocked && !failures.length && !/undefined|NaN|\\[object Object\\]/.test(document.body.innerText)'),lang+' '+ui+' '+key);view('progress')
    ok(ev('!failures.length&&!R.box.blocked'),'no uncaught errors or blocked writes')
print('TOTAL',len(checks))
