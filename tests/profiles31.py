from driver import *
from browser import write
with browser() as b:
    b.goto(ROOT/'index.html');ev=b.ev;act=b.action;view=lambda k:act('view',k)
    assert ev('document.querySelectorAll("[data-act=learner]").length===4'),'profile selector not visible'
    act('age','teen');view('tools');act('station','en-write');write(b,'wat');view('settings');act('variant','foal');a=ev('JSON.stringify(R.s.progress)');act('learner',2);time.sleep(.5);b.boot();assert ev('!R.s.profile.age&&R.s.serial===0&&R.s.profile.variant==="star"');act('age','junior');act('lang','zh');view('tools');act('station','zh-write-char');write(b,'水');view('settings');act('learner',1);time.sleep(.5);b.boot();assert ev('R.s.profile.variant==="foal"&&R.s.lang==="en"&&R.opened().r.writing==="wat"');assert a==ev('JSON.stringify(R.s.progress)');act('learner',2);time.sleep(.5);b.boot();assert ev('R.s.lang==="zh"&&R.opened().r.writing==="水"');print('PASS independent learner profiles, cross-language drafts and preferences');
