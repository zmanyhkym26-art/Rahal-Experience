// Local proofing tool: node tests/world.browser.cjs 0 760
// DevTools pipe, not a server. All temporary browser state is confined to TMPDIR.
'use strict';
const {spawn} = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const scratch = path.resolve(process.env.TMPDIR);
assert.match(scratch.replaceAll('\\','/'), /\/hermes-agent\/data\/cache\/scratch$/i);
const chrome = process.env.RAHAL_BROWSER || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const evidence = path.resolve(__dirname, '../evidence');
const blocks = process.argv[2] || '01234m';
const width = Number(process.argv[3] || 760);
assert.match(blocks, /^[0-4m]+$/);
const file = pathToFileURL(path.resolve(__dirname,'world.html'));
file.searchParams.set('blocks',blocks);
file.searchParams.set('index', '2');
if (fs.existsSync(path.resolve(__dirname,'../world.css'))) file.searchParams.set('css','1');
const profile = fs.mkdtempSync(path.join(scratch,'world-'));
const child = spawn(chrome, ['--headless=new', '--remote-debugging-pipe', `--user-data-dir=${profile}`, '--disable-extensions','--no-first-run','--no-default-browser-check','--disable-background-networking','--disable-sync','--disable-component-update','--disable-default-apps','--disable-crash-reporter','--disable-breakpad','--no-pings','--host-resolver-rules=MAP * ~NOTFOUND', '--disable-gpu','--hide-scrollbars','about:blank'], {stdio:['ignore','ignore','pipe','pipe','pipe'],env:{...process.env,TEMP:scratch,TMP:scratch,TMPDIR:scratch}});
child.stderr.on('data', x=>console.error(String(x).trim()));
let id = 0, sessionId, buf = '';
const pending = new Map(), errors=[];
const timeout = setTimeout(()=>{console.error('Browser timed out');child.kill();process.exitCode=1;},18000);
child.on('exit',code=>{clearTimeout(timeout); if (pending.size) {console.error('Browser exited during test',code);process.exitCode=1;}});
child.stdio[4].setEncoding('utf8').on('data',chunk=>{
  const parts = (buf+chunk).split('\0'); buf = parts.pop();
  for(const s of parts){
    const msg=JSON.parse(s);
    if (msg.method==='Runtime.exceptionThrown' || (msg.method==='Log.entryAdded' && msg.params.entry.level==='error')) errors.push(msg.params);
    if (!msg.id) continue;
    const {resolve,reject}=pending.get(msg.id); pending.delete(msg.id);
    if (msg.error) reject(msg.error); else resolve(msg.result);
  }
});
function send(method,params={}) {
  return new Promise((resolve,reject)=>{
    pending.set(++id,{resolve,reject}); child.stdio[3].write(JSON.stringify({id,method,params,sessionId})+'\0');
  });
}
async function ev(expression) {
  const res=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
  if(res.exceptionDetails) throw new Error(res.exceptionDetails.exception.description);
  return res.result.value;
}
async function proof(){
  const {targetId}=await send('Target.createTarget',{url:'about:blank'});
  sessionId=(await send('Target.attachToTarget',{targetId,flatten:true})).sessionId;
  await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable');
  await send('Network.enable'); await send('Network.setBlockedURLs',{urls:['http://*','https://*','ws://*','wss://*']});
  await send('Emulation.setDeviceMetricsOverride',{width,height:500,deviceScaleFactor:1,mobile:false});
  await send('Page.navigate',{url:file.href});
  for(let i=0;i<60;i++) {
    if(await ev(`location.protocol==='file:' && document.readyState==='complete'`)) break;
    await new Promise(done=>setTimeout(done,50));
  }
  assert.deepEqual(errors,[]);
  const sizes=await ev(`Array.from(document.querySelectorAll('svg'),v=>[v.clientWidth,v.clientHeight,v.querySelectorAll('*').length])`);
  console.log('SVG [width,height,nodes]',sizes); assert.equal(sizes.length,blocks.length);
  for (const [i,[w,h]] of sizes.entries()) {
    const map=blocks[i]==='m';assert.equal(w,Math.min(map?1000:760,width));assert.ok(Math.abs(h-w*(map?.49:440/760))<=1);
  }
  assert.ok(await ev('document.body.scrollWidth <= innerWidth'));
  const count=()=>ev('document.getAnimations().length');
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
  const normal=await count();
  assert.ok(normal>0,'no animation is running');
  if (blocks.includes('m')) {
    const frame=()=>ev(`(()=>{const v=document.querySelector('.rw-voyage');return [getComputedStyle(v).offsetDistance,getComputedStyle(document.querySelector('.rw-dash')).strokeDashoffset,v.getBoundingClientRect().left]})()`);
    const start=await frame();await new Promise(resolve=>setTimeout(resolve,410));const end=await frame();
    console.log('Voyage and dash motion:',start,end);
    assert.ok(start.every((x,i)=>x!==end[i]),'boat or dashes frozen');
  }
  await ev('document.body.dataset.motion="off"'); assert.equal(await count(),0);
  await ev('delete document.body.dataset.motion'); assert.ok(await count()>0);
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  assert.equal(await count(),0);
  console.log('Active animations:',normal,'ancestor off: 0, media reduced: 0');
  if(blocks.includes('m')) {
    const checks=await ev(`(()=>{
      const map=document.querySelector('.rw-map');const box=map.getBoundingClientRect();
      const tops=[...map.querySelectorAll('[data-stop] use[href$="datePalm"]')].map(e=>(e.getBoundingClientRect().top-box.top)*1000/box.width);
      const trunk=map.querySelector('[id$="datePalm"] > path');
      const scars=[...trunk.parentNode.querySelectorAll('path[stroke="#4a372a"]')];
      const loose=scars.filter(e=>!trunk.isPointInFill(e.getPointAtLength(e.getTotalLength()*.5)));
      const centers=[...map.querySelectorAll('[data-stop]')].map(e=>{const m=e.getScreenCTM();return [Math.round(100*(m.e-box.left)/box.width),Math.round(100*(m.f-box.top)/box.height)]});
      return {loose:loose.length,margin:Math.min(...tops),centers};
    })()`);
    console.log('Map registration:',checks);
    assert.ok(checks.margin>=4,'cropped palm canopy');
    assert.equal(checks.loose,0,'floating bark');
    assert.deepEqual(checks.centers,[[13,72],[30,32],[50,70],[69,32],[87,69]]);
  }
  const height=await ev('Math.ceil(document.querySelector("main").getBoundingClientRect().height)');
  const {data}=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width,height,scale:1}});
  const name=`world-${blocks}-${width}.png`;
  fs.writeFileSync(path.join(evidence,name),Buffer.from(data,'base64'));
  if (width===1000 && blocks==='m') {
    const names='book pencil apple water bread milk rice banana sun rain snow wind ship home lamp city library market shop tree flower island tea orange grapes lemon watermelon'.split(' ');
    const n=await ev(`(()=>{const m=document.querySelector('main');m.style='display:grid;grid-template-columns:repeat(9,100px)';m.innerHTML=${JSON.stringify(names)}.map(World.word).join('');return m.querySelectorAll('svg.wordpic').length})()`);
    assert.equal(n,names.length);
    const sheet=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width:900,height:300,scale:1}});
    fs.writeFileSync(path.join(evidence,'world-words.png'),Buffer.from(sheet.data,'base64'));
    console.log('Word illustrations:',n);
  }
  assert.deepEqual(errors,[]);console.log('File render OK:',name,'no errors');
}
proof().catch(e=>{console.error(e);process.exitCode=1;}).finally(async()=>{sessionId=undefined;await send('Browser.close');});
