from driver import *
with browser() as b:
    b.goto(ROOT/'index.html' if (ROOT/'index.html').exists() else ROOT.parent/'experience-v2.1'/'index.html')
    assert b.ev("document.querySelectorAll('[data-act=age]').length===4"),'four age bands on first run'
    b.action('age','junior');b.action('start');assert b.ev("!!document.querySelector('[data-question]')")
    b.action('back');b.action('view','map');assert b.ev("document.querySelectorAll('.pin').length===5")
    b.action('view','tools');b.action('view','dictionary');assert b.ev("document.querySelectorAll('.term').length>4")
    print('PASS onboarding, start, navigation, five islands, dictionary')
