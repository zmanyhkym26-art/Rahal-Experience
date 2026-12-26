from driver import *
with browser() as b:
    b.goto((ROOT.parent/'experience-v3.0' if '--old' in sys.argv else ROOT)/'index.html')
    print('version',b.ev('document.querySelector("meta[name=version]").content'))
    print('UI guard (missing recent) accepted?',b.ev('(()=>{let e=JSON.parse(R.box.pack()); e.state.profile.age="teen"; delete e.state.progress.en.recent;return R.box.restore(JSON.stringify(e))})()'))
    if not b.ev('R.s.profile.age'):b.action('age','teen')
    print('writing and recognition',b.ev("""(()=>{const s=R.s,p=s.progress.en,id='en:w:0:0',L=Learning;const a=L.start(s,'lesson',[id],3,'probe');a.r.writing='Helo';L.check(a,p,R.day(),Analytics.record);const first=R.sum().queue;const c=L.start(s,'review',[id],1,'easy');c.r.selectedOptionId='w0';L.check(c,p,R.day(),Analytics.record);L.next(s,c);R.box.save();R.render();return {first,after:R.sum().queue,weak:R.sum().weak,xp:p.xp}})()"""))
    b.action('view','progress');b.action('review');print('real review',b.ev('[Learning.question(R.opened()).type,!!document.querySelector("#answer"),R.box.blocked]'))
    assert b.ev('R.sum().queue.includes("en:w:0:0") && !!document.querySelector("#answer") && !R.box.blocked'), 'recognition success lost writing task or lowered review mode'
