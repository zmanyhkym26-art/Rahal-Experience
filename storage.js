/* Never replace a nonempty profile. Parse and validate a detached copy before committing. */
(()=>{
 const key='rahal.v31.local.1', limit=4000000;
 function parse(text){
   if(typeof text!=='string'||text.length>limit||new TextEncoder().encode(text).length>limit)throw Error('size');
   // JSON.parse alone silently keeps the last occurrence of a duplicate property.
   const scopes=[];
   for(const token of text.matchAll(/"(?:[^"\\]|\\.)*"\s*:?|[{}\[\]]/g)){
     const part=token[0];
     if(part==='{'||part==='['){if(scopes.length>=24)throw Error('depth');scopes.push(new Set())}
     else if(part==='}'||part===']')scopes.pop();
     else if(part.endsWith(':')){
       const k=JSON.parse(part.slice(0,-1)),keys=scopes.at(-1);
       if(!keys||keys.has(k)||['constructor','prototype','__proto__'].includes(k))throw Error('key');keys.add(k);
     }
   }
   return JSON.parse(text);
 }
 const format=s=>s.schema===31?'rahal.local/3.1':'rahal.local/3';
 function open(io,fresh,valid,slot=1){
   if(![1,2,3,4].includes(slot))throw Error('slot');
   const storageKey=slot===1?key:key+'.'+slot;
   let raw=null,state=fresh(),why='';
   const prepare=data=>{
     if(state.schema===31&&data.schema===3)data=Learning.migrate(data);
     if(!valid(data))throw Error('invalid');return data;
   };
   try{raw=io().getItem(storageKey);if(raw!==null)state=prepare(parse(raw))}catch{why='read'}
   const serialize=s=>{
     if(!valid(s))throw Error('state');const text=JSON.stringify(s);const check=parse(text);
     if(!valid(check)||new TextEncoder().encode(text).length>limit-100)throw Error('roundtrip');return text;
   };
   function commit(next,old){
     const store=io();if(store.getItem(storageKey)!==old){why='conflict';return false}
     if(next!==old)store.setItem(storageKey,next);
     if(store.getItem(storageKey)!==next){why='conflict';return false}
     raw=next;return true;
   }
   return {state,slot,storageKey,pack(){return JSON.stringify({format:format(state),state})},
     restore(text){
       if(why||raw!==null)return false;
       try{
         const e=parse(text);if(!e||Object.keys(e).length!==2||!e.state||e.format!==format(e.state))return false;
         const candidate=prepare(e.state);const serialized=serialize(candidate);
         if(!commit(serialized,null))return false;
         Object.assign(state,candidate);return true;
       }catch{return false}
     },get blocked(){return !!why},get reason(){return why},save(){
       if(why)return false;
       try{return commit(serialize(state),raw)}catch{why='write';return false}
     }}
 }
 globalThis.StorageV3={open,key};
})();