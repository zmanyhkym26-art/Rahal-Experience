/* Verify that every file that existed before the V3.1 build still has its exact hash.
   Usage: RAHAL_ROOT=<home>/Downloads node tests/preserve-check.cjs */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const before=JSON.parse(fs.readFileSync(path.join(__dirname,'preservation-before.json'),'utf8'));
const base=process.env.RAHAL_ROOT||path.resolve(__dirname,'../../../..');
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
let missing=0,changed=0,same=0;
for(const [rel,expected] of Object.entries(before)){
  const file=path.join(base,rel);
  if(!fs.existsSync(file)){missing++;console.log('MISSING',rel);continue}
  if(hash(file)!==expected){changed++;console.log('CHANGED',rel)}
  else same++;
}
console.log({same,changed,missing,total:Object.keys(before).length});
process.exit(changed||missing?1:0);