"""Browser checks for artwork, layout, motion and studio; no external requests."""
import base64
import io
import sys
import time
import unittest
from contextlib import redirect_stdout
from companion31 import boot
from driver import ROOT, browser

EVIDENCE = ROOT/'evidence'


def shot(b, name, selector=None):
    b.ev('document.fonts.ready.then(()=>true)')
    opts = {}
    if selector:
        opts['clip'] = b.ev(f'''(()=>{{const r=document.querySelector('{selector}').getBoundingClientRect();
          return {{x:r.left+scrollX,y:r.top+scrollY,width:r.width,height:r.height,scale:1}}}})()''')
    image = b.call('Page.captureScreenshot', format='png', captureBeyondViewport=True, **opts)
    (EVIDENCE/f'companion31-{name}.png').write_bytes(base64.b64decode(image['data']))


class Artwork(unittest.TestCase):
    def setUp(self):
        self.b = self.enterContext(browser())
        boot(self.b)

    def tearDown(self):
        self.assertEqual(self.b.ev('failures'), [])
        self.assertTrue(self.b.ev('''performance.getEntriesByType('resource').every(r=>!/^https?:/.test(r.name))'''))

    def test_previews(self):
        b = self.b
        self.assertEqual(b.ev('''[...document.querySelectorAll('[data-act=variant] svg.suhail')]
            .map(svg=>svg.dataset.variant)'''), ['star','fox','foal'], 'missing original Suhail previews')
        self.assertTrue(b.ev('''(() => {
            const ids=[...document.querySelectorAll('[id]')].map(n=>n.id);
            return !document.querySelector('.prefs .guide') && new Set(ids).size===ids.length &&
              [...document.querySelectorAll('[data-act=variant]')].every(el=>{
                const rig=el.querySelector('.suhail');
                return rig.closest('[aria-hidden=true]') && rig.dataset.variant===el.dataset.v &&
                  rig.querySelector('[data-part=compass]') && rig.getAnimations({subtree:true}).length>0 &&
                  rig.getAnimations({subtree:true}).every(a=>Number.isFinite(a.effect.getTiming().iterations));
              })
        })()'''), 'each original puppet should animate without looping or leaking its Arabic label')
        sizes = [(320,720), (390,844), (880,1000), (881,850), (1280,940)]
        widths = []
        for look in ('junior','kid','adult','teen'):
            b.action('look',look)
            for lang in ('ar','en','zh'):
                b.action('ui',lang)
                for w,h in sizes:
                    b.size(w,h)
                    row = b.ev('''(async()=>{
                        await document.fonts.ready;
                        return [...document.querySelectorAll('[data-act=variant]')].map(el=>{
                          const box=el.getBoundingClientRect(), rig=el.querySelector('.suhail').getBoundingClientRect();
                          return [box.width,box.height,box.y,rig.width,el.scrollWidth-el.clientWidth,
                            box.left>=0&&box.right<=innerWidth && rig.top>=box.top&&rig.bottom<=box.bottom]
                        });
                    })()''')
                    self.assertTrue(all(x>=44 and 44<=y<=150 and top==row[0][2] and 44<=art<=110 and spill<=1 and fits
                                        for x,y,top,art,spill,fits in row), (look,lang,w,row))
                    widths.append(min(btn[0] for btn in row))
                    if (look, lang, w) in [('junior','ar',1280),('adult','en',320),('teen','zh',390)]:
                        shot(b, f'{look}-{lang}-{w}', '.prefs aside .panel')
        print('Preview layouts:',len(widths), 'minimum button width:',min(widths))

    def test_hidden(self):
        b = self.b
        b.size(320,720)
        b.action('look','adult')
        b.action('ui','en')
        b.action('toggle','guide')
        self.assertEqual(b.ev("document.querySelectorAll('.suhail').length"),0,'hidden guide must not mount artwork')
        self.assertTrue(b.ev('''[...document.querySelectorAll('[data-act=variant]')].every(el=>
            el.offsetWidth>=44 && el.offsetHeight>=44 && el.offsetHeight<=60 && el.innerText.trim())'''))
        b.call('Emulation.setTouchEmulationEnabled', enabled=True, maxTouchPoints=5)
        x,y = b.ev('''(()=>{const el=document.querySelector('[data-act=variant][data-v=fox]');
            el.scrollIntoView({block:'center'});const r=el.getBoundingClientRect();
            return [r.x+r.width/2,r.y+r.height/2]})()''')
        b.call('Input.dispatchTouchEvent',type='touchStart',touchPoints=[dict(x=x,y=y,id=1)])
        b.call('Input.dispatchTouchEvent',type='touchEnd',touchPoints=[])
        time.sleep(.2)
        self.assertTrue(b.ev("!R.mode().guide && !document.querySelector('.suhail') && R.s.profile.variant==='fox'"))
        shot(b,'hidden','.prefs aside .panel')
        b.action('toggle','guide')
        self.assertTrue(b.ev("!!document.querySelector('.companion-picker .on .suhail[data-variant=fox][data-mood=welcome]')"))
        b.action('view','home')
        self.assertEqual(b.ev("[...document.querySelectorAll('.suhail')].map(n=>n.dataset.variant)"),['fox'])

    def test_greeting(self):
        b = self.b
        for key in ('fox','foal','star'):
            b.action('variant',key)
            self.assertTrue(b.ev('''document.querySelector('.companion-picker .on .suhail')
                .getAnimations({subtree:true}).some(a=>a.animationName==='suhail-wave' &&
                a.effect.getTiming().iterations===1 && a.effect.getTiming().delay===0)'''),
                f'{key}: selected preview should play one full wave, not start halfway through it')
        b.action('view','home')
        self.assertTrue(b.ev('''document.querySelector('.landscape .suhail').getAnimations().some(
            a=>a.effect.getTiming().iterations===1 && a.effect.getTiming().duration<=600)'''), 'brief greeting')
        b.call('Emulation.setEmulatedMedia',features=[dict(name='prefers-reduced-motion',value='reduce')])
        self.assertFalse(b.ev("document.querySelector('.guide').getAnimations({subtree:true}).length"))

    def test_writing_attention(self):
        b = self.b
        b.action('view','tools')
        b.action('station','en-write')
        b.ev('''window.rig=document.querySelector('.guide .suhail[data-mood=write]');
            window.joint=rig.querySelector('[data-part=head]');
            window.field=document.querySelector('#answer');window.before=R.box.pack();
            window.neutral=getComputedStyle(joint).translate;field.focus()''')
        self.assertTrue(b.ev('''joint.getAnimations().some(a=>a.transitionProperty==='translate' &&
            a.effect.getTiming().duration<=400)'''), 'focus should gently lower the head')
        b.ev('Promise.all(joint.getAnimations().map(a=>a.finished)).then(()=>true)')
        self.assertTrue(b.ev("getComputedStyle(joint).translate!==neutral && before===R.box.pack()"))
        b.call('Input.insertText', text='wat')
        self.assertTrue(b.ev('''field===document.activeElement && rig.isConnected &&
           R.opened().r.writing==='wat' && !joint.getAnimations().length'''))
        b.ev("field.blur();Promise.all(joint.getAnimations().map(a=>a.finished)).then(()=>true)")
        self.assertEqual(b.ev('getComputedStyle(joint).translate'),b.ev('neutral'))
        b.call('Emulation.setEmulatedMedia',features=[dict(name='prefers-reduced-motion',value='reduce')])
        self.assertTrue(b.ev('''field.focus();getComputedStyle(joint).translate===neutral &&
            !rig.getAnimations({subtree:true}).length && R.opened().r.writing==='wat' '''))

    def test_feedback(self):
        b = self.b
        b.action('variant','foal')
        b.action('view','tools')
        b.action('station','en-write')
        b.ev('''window.rig=document.querySelector('.guide .suhail');
            window.joint=rig.querySelector('[data-part=head]');
            document.querySelector('#answer').focus()''')
        for answer, mood in [('wat','gentle'), (b.ev('Learning.question(R.opened()).acceptedAnswers[0]'),'encourage')]:
            b.call('Input.insertText', text=answer)
            b.action('check')
            self.assertEqual(b.ev("[rig.isConnected,rig.dataset.variant,rig.dataset.mood,document.activeElement.id]"),
                             [True,'foal',mood,'feedback'])
            self.assertTrue(b.ev('''joint.getAnimations().some(a=>a.animationName &&
                a.effect.getTiming().iterations===1 && a.effect.getTiming().duration<=600)'''),
                f'one head gesture on {mood} feedback')
            if mood=='gentle': b.action('retry')
        self.assertTrue(b.ev('''R.opened().history.length===1 && !R.opened().history[0].independent &&
                                 R.opened().history[0].correct && R.opened().miss===1'''))
        b.action('view','settings')
        b.action('toggle','motion')
        b.key('Escape',27)
        self.assertFalse(b.ev("document.querySelector('.guide').getAnimations({subtree:true}).length"))

    def test_studio(self):
        b = self.b
        b.goto(ROOT/'studio.html')
        for width,height in [(1280,920),(320,740)]:
            b.size(width,height)
            for i, status in enumerate(('المعتمد','اختياري','اختياري')):
                caption, accessible = b.ev(f'''(()=>{{const p=document.querySelectorAll('#cast button')[{i}];
                    return [p.innerText,p.ariaLabel]}})()''')
                self.assertIn(status,caption)
                self.assertIn(status,accessible)
            self.assertFalse(b.ev("document.body.innerText.includes('تصوّرات')"))
            shot(b,f'studio-{width}','.sky')
            summary = b.ev((ROOT/'tests/character-studio.js').read_text(encoding='utf-8'))
            self.assertFalse(summary['failures'])
            print(summary)

    def test_motion_opt_out(self):
        b = self.b
        for who in ('profile','browser'):
            if who=='profile':
                b.action('toggle','motion')
            else:
                b.call('Emulation.setEmulatedMedia', features=[dict(name='prefers-reduced-motion',value='reduce')])
            b.action('variant','foal')
            self.assertTrue(b.ev('''document.querySelectorAll('.companion-picker .suhail').length===3 &&
                !document.querySelector('.companion-picker').getAnimations({subtree:true}).length'''),who)
            if who=='profile': b.action('toggle','motion')
        shot(b,'reduced','.prefs aside .panel')


if __name__ == '__main__':
    output = io.StringIO()
    with redirect_stdout(output):
        run = unittest.main(exit=False, testRunner=unittest.TextTestRunner(stream=output,verbosity=2))
    text = output.getvalue()
    print(text)
    ok = run.result.wasSuccessful()
    suffix = 'green' if ok else 'red'
    with (EVIDENCE/f'companion31-art-{suffix}.log').open('a',encoding='utf-8') as log:
        log.write(f'python -B tests/companion31_art.py {" ".join(sys.argv[1:])}\n{text}\n')
    sys.exit(0 if ok else 1)
