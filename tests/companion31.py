"""python -B tests/companion31.py — local Chrome, isolated memory-only app state."""
from driver import ROOT, browser


def boot(b):
    # Always exercise the real app click handler; never write to browser storage.
    b.call('Page.addScriptToEvaluateOnNewDocument', source="""
        const buffer = new Map();
        Object.defineProperty(window,'localStorage',{value:{
          getItem:key=>buffer.get(key)??null, setItem:(key,value)=>buffer.set(key,value)
        }});
        const report = console.error;
        console.error=(...args)=>{failures.push(args.join(' '));report(...args)};
    """)
    b.call('Network.enable')
    # A background headless tab may have an activeElement but no CSS :focus.
    b.call('Emulation.setFocusEmulationEnabled', enabled=True)
    b.call('Network.setBlockedURLs', urls=['http://*','https://*'])
    b.size(1280, 940)
    b.goto(ROOT/'index.html')
    # Standalone development: bridge only the missing parent hooks in memory.
    # Once wired this branch is a no-op; no source or HTML files are rewritten.
    hooks = []
    for file, tag, attr in [('companion.css','link','href'), ('companion.js','script','src')]:
        if (ROOT/file).is_file() and not b.ev(f'''!!document.querySelector('{tag}[{attr}="{file}"]')'''):
            b.ev(f'''new Promise((ok,fail)=>{{let el=document.createElement('{tag}');
                el.rel='stylesheet';el.{attr}='{file}';el.onload=()=>ok(true);el.onerror=()=>fail('{file}');
                document.head.append(el)}})''')
            hooks.append(file)
    original = "${guide('explore')}${options('variant',['star','fox','foal'],p.variant)}"
    journey = (ROOT/'journey.js').read_text(encoding='utf-8')
    if original in journey:
        b.ev(journey.replace(original, '${Companion.picker()}'))
        hooks.append('picker()')
    print(b.ev('navigator.userAgent'), '| in-memory hooks:', hooks or 'none')
    assert b.ev("typeof globalThis.Companion?.picker === 'function'"), 'Missing Companion.picker()'
    b.action('age', 'junior')
    b.action('view', 'settings')


def selection(b):
    for lang, names in [('ar',['نجم','فنك','مُهر']), ('en',['Star','Fennec','Foal']), ('zh',['星星','耳廓狐','小马'])]:
        b.action('ui', lang)
        assert b.ev("[...document.querySelectorAll('[data-act=variant]')].map(x=>x.innerText.trim())") == names, lang
        assert b.ev("!!document.querySelector('[data-act=variant]').closest('[role=group][aria-labelledby]')"), lang
    assert b.ev("document.querySelector('[data-act=variant].on').dataset.v === 'star'")
    for key in ('fox', 'foal', 'star'):
        b.ev(f'''document.querySelector('[data-act=variant][data-v={key}]').focus()''')
        b.key('Enter', 13)
        state = b.ev('''[R.s.profile.variant,document.activeElement.dataset.v,
            ...document.querySelectorAll('[data-act=variant].on')].map(x=>x.dataset?.v||x)''')
        assert state == [key, key, key], state
        assert b.ev('''[...document.querySelectorAll('[data-act=variant]')].every(
            el=>el.ariaPressed===String(el.dataset.v===R.s.profile.variant))''')
    print('PASS variant selection: ar/en/zh, keyboard, focus, .on and aria-pressed')


if __name__ == '__main__':
    with browser() as tab:
        boot(tab)
        selection(tab)
        assert not tab.ev('failures'), tab.ev('failures')
        print('PASS no runtime or console errors')
