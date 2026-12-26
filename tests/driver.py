"""Rahal desktop/mobile runner. Private temporary browser profile, no server, no personal browser history."""
import argparse,base64,json,os,shutil,subprocess,time,tempfile,sys
from pathlib import Path
from contextlib import contextmanager
from websockets.sync.client import connect
ROOT=Path(__file__).resolve().parents[1]
BROWSER=os.getenv('RAHAL_BROWSER') or next((str(p) for p in ['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',shutil.which('chromium'),shutil.which('google-chrome')] if p and Path(p).exists()),None)
class CDP:
    def __init__(self, ws): self.ws = ws; self.n = 0
    def call(self, method, **params):
        self.n += 1; self.ws.send(json.dumps({'id': self.n, 'method': method, 'params': params}))
        while True:
            r = json.loads(self.ws.recv(timeout=30))
            if r.get('id') == self.n:
                if 'error' in r: raise RuntimeError(r['error'].get('message'))
                return r['result']
    def ev(self, expr):
        r = self.call('Runtime.evaluate', expression=expr, returnByValue=True, awaitPromise=True)
        if 'exceptionDetails' in r: raise RuntimeError(r['exceptionDetails'].get('exception', {}).get('description', 'JS error'))
        return r['result'].get('value')
    def boot(self):
        for _ in range(120):
            try:
                if self.ev("document.readyState==='complete' && (document.querySelector('.v2-app, [data-ready], #studio, main')!==null)"):return
            except Exception:pass
            time.sleep(.05)
        raise RuntimeError('boot timeout')
    def shot(self,name):
        d=ROOT/'screenshots';d.mkdir(exist_ok=True);time.sleep(.25); self.ev('document.fonts.ready.then(()=>true)'); img=self.call('Page.captureScreenshot',format='png');(d/(name+'.png')).write_bytes(base64.b64decode(img['data']))
    def goto(self,file):
        self.call('Page.navigate',url=file.resolve().as_uri());time.sleep(.14);self.boot()
    def click(self,sel):
        if not self.ev('(()=>{let el=document.querySelector('+json.dumps(sel)+'); if(!el||el.disabled)return false;el.click();return true})()'):raise AssertionError('unavailable '+sel)
    def action(self,act,v=None):self.click('[data-act="%s"]'%act+('' if v==None else '[data-v="%s"]'%v))
    def key(self,key,num):
        for ty in ['keyDown','keyUp']:
            event={'type':ty,'code':key,'key':key,'windowsVirtualKeyCode':num}
            if key=='Enter' and ty=='keyDown':event.update(text='\r',unmodifiedText='\r')
            self.call('Input.dispatchKeyEvent',**event)
    def size(self,w,h):self.call('Emulation.setDeviceMetricsOverride',width=w,height=h,deviceScaleFactor=1,mobile=w<950)
    def reload(self):self.call('Page.reload',ignoreCache=True);time.sleep(.2);self.boot()
@contextmanager
def browser():
    url='about:blank'
    scratch = os.environ.get('TMPDIR') or tempfile.gettempdir(); profile = tempfile.mkdtemp(prefix='rahal-probe-', dir=scratch)
    proc = subprocess.Popen([BROWSER, '--headless=new', '--no-first-run', '--no-default-browser-check', '--disable-background-networking', '--disable-sync',
        '--disable-extensions', '--remote-debugging-port=0', '--user-data-dir=' + profile, '--window-size=1280,900', url], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        deadline = time.monotonic() + 20
        while time.monotonic() < deadline:
            try:
                debug = int((Path(profile) / 'DevToolsActivePort').read_text().splitlines()[0])
                from urllib.request import urlopen
                with urlopen('http://127.0.0.1:%d/json/list' % debug, timeout=1) as resp:
                    tabs = [t for t in json.load(resp) if t.get('type') == 'page']
                if tabs: break
            except Exception: pass
            time.sleep(0.1)
        with connect(tabs[0]['webSocketDebuggerUrl'], open_timeout=6, close_timeout=2, max_size=48*1024*1024) as ws:
            b=CDP(ws);b.call('Page.enable');b.call('Page.addScriptToEvaluateOnNewDocument',source="window.failures=[];addEventListener('error',e=>failures.push(e.message));addEventListener('unhandledrejection',e=>failures.push(String(e.reason)))");yield b
    finally:
        if proc.poll() is None:
            proc.terminate()
            try:proc.wait(timeout=6)
            except subprocess.TimeoutExpired:proc.kill()
